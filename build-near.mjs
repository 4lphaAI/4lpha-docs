// Builds the standalone NEAR docs page served at /NEAR; --base builds /BASE and --sol builds /SOL.
// Content lives in near-src/pages.js; near-src/template.html is the page shell (base-src/ and sol-src/ likewise).
// Styles, fonts and the wordmark are copied from index.html so both docs look the same.
// NEAR needs no packages: run `node build-near.mjs` (or `npm run build:near`). --base and --sol bundle React animations with esbuild (npm install).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const baseEdition = process.argv.includes('--base');
const solEdition = process.argv.includes('--sol');
const source = baseEdition ? 'base-src' : solEdition ? 'sol-src' : 'near-src';
const chain = baseEdition ? 'BASE' : solEdition ? 'SOL' : 'NEAR';
const root = path.dirname(fileURLToPath(import.meta.url));
const main = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const pick = (re, label) => {
  const m = main.match(re);
  if (!m) throw new Error(`index.html: ${label} not found`);
  return m[0];
};
const baseStyle = pick(/<style>[\s\S]*?<\/style>/, 'base <style>');
const readingStyle = pick(/<style id="docs-reading">[\s\S]*?<\/style>/, 'docs-reading <style>');
const logo = pick(/<a class="brand"[^>]*><img src="data:image\/png;base64,[A-Za-z0-9+/=]+"/, 'brand image').match(/data:image\/png;base64,[A-Za-z0-9+/=]+/)[0];

const {default: pages, edition, reviewed} = await import(pathToFileURL(path.join(root, source, 'pages.js')).href);

// Checks: unique ids, every #link resolves, no em dash (house style for NEAR content).
const ids = new Set();
const problems = [];
for (const p of pages) {
  for (const key of ['id', 'group', 'title', 'lead', 'body']) if (typeof p[key] !== 'string' || !p[key]) problems.push(`${p.id ?? '?'}: missing ${key}`);
  if (ids.has(p.id)) problems.push(`duplicate id ${p.id}`);
  ids.add(p.id);
}
for (const p of pages) {
  for (const [, target] of p.body.matchAll(/href="#([^"/]+)(?:\/\d+)?"/g)) if (!ids.has(target)) problems.push(`${p.id}: link to missing page #${target}`);
  for (const key of ['title', 'nav', 'lead', 'body']) if (typeof p[key] === 'string' && p[key].includes('—')) problems.push(`${p.id}: em dash in ${key}`);
}
if (problems.length) throw new Error(chain + ' docs content problems:\n- ' + problems.join('\n- '));

// JSON inside an inline <script>: escape "<" so no "</script" or "<!--" can end it early.
const data = JSON.stringify(pages.map(({id, group, title, nav, reviewed: own, lead, body}) => ({id, group, title, ...(nav ? {nav} : {}), ...(own ? {reviewed: own} : {}), lead, body}))).replace(/</g, '\\u003c');
const template = fs.readFileSync(path.join(root, source, 'template.html'), 'utf8');
const values = {BASE_STYLE: baseStyle, READING_STYLE: readingStyle, LOGO: logo, PAGES: data, EDITION: edition, REVIEWED: reviewed};
// Base and Solana bundle their React animations (base-src/player.jsx, sol-src/player.jsx) into the page.
if (baseEdition || solEdition) {
  const {build} = await import('esbuild');
  const result = await build({
    entryPoints: [path.join(root, source, 'player.jsx')], bundle: true, write: false,
    format: 'iife', minify: true, define: {'process.env.NODE_ENV': '"production"'},
    // The Solana guides come from a Next.js app and use the automatic JSX runtime.
    ...(solEdition ? {jsx: 'automatic'} : {})
  });
  values[chain + '_PLAYER'] = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
}
const html = template.replace(/\{\{([A-Z_]+)\}\}/g, (whole, key) => {
  if (!(key in values)) throw new Error(`template: unknown placeholder ${whole}`);
  return values[key];
});
const out = path.join(root, chain, 'index.html');
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, html);
console.log(`Built ${chain} docs: ${pages.length} pages, ${Buffer.byteLength(html)} bytes -> ${chain}/index.html`);

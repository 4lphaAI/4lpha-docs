// Builds the standalone NEAR docs page served at /NEAR.
// Content lives in near-src/pages.js; near-src/template.html is the page shell.
// Styles, fonts and the wordmark are copied from index.html so both docs look the same.
// No packages are needed: run `node build-near.mjs` (or `npm run build:near`).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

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

const {default: pages, edition, reviewed} = await import(pathToFileURL(path.join(root, 'near-src/pages.js')).href);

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
if (problems.length) throw new Error('NEAR docs content problems:\n- ' + problems.join('\n- '));

// JSON inside an inline <script>: escape "<" so no "</script" or "<!--" can end it early.
const data = JSON.stringify(pages.map(({id, group, title, nav, lead, body}) => ({id, group, title, ...(nav ? {nav} : {}), lead, body}))).replace(/</g, '\\u003c');
const template = fs.readFileSync(path.join(root, 'near-src/template.html'), 'utf8');
const values = {BASE_STYLE: baseStyle, READING_STYLE: readingStyle, LOGO: logo, PAGES: data, EDITION: edition, REVIEWED: reviewed};
const html = template.replace(/\{\{([A-Z_]+)\}\}/g, (whole, key) => {
  if (!(key in values)) throw new Error(`template: unknown placeholder ${whole}`);
  return values[key];
});
const out = path.join(root, 'NEAR', 'index.html');
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, html);
console.log(`Built NEAR docs: ${pages.length} pages, ${Buffer.byteLength(html)} bytes -> NEAR/index.html`);

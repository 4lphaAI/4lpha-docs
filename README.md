# 4lpha Documentation

Standalone documentation site for the 4lpha Agent Marketplace.

[Live site](https://docs.4lpha.tech) · [NEAR docs](https://docs.4lpha.tech/NEAR)

[Solana docs](SOL/index.html) cover the Phoenix perpetuals agents (Grid, Arbitrage, Futures DCA, Smart Switch), the delegated agent key, manual trading, the Sigma copilot, Sigma Lab and 4lphaSim (strategies in plain words, simulated on virtual USDC), Account and the 4LPHA Android app. Articles live in `sol-src/pages.js`; app screenshots and logos live in `sol-src/img/` and are inlined into the page at build time. The agent animations in `sol-src/guides/` are ported from the app's Quick guide and bundled with `sol-src/player.jsx`. Run `npm install`, rebuild with `npm run build:sol` and preview at `http://127.0.0.1:4318/SOL`.

[Base docs](BASE/index.html) cover strategy selection, Bankr wallet setup and owner controls. Articles live in `base-src/pages.js` and `base-src/guides.js`. The Base marketplace animations are bundled from `base-src/explainers/` with the player in `base-src/player.jsx`. To rebuild, run `npm run build:base` and preview at `http://127.0.0.1:4318/BASE`.

## Local development

The checked-in `index.html`  , `NEAR/index.html` and `BASE/index.html` are self-contained and can be opened directly.

```bash
npm install
npm run build
npm run preview
```

Preview: `http://127.0.0.1:4318` (BNB Chain docs) and `http://127.0.0.1:4318/NEAR` (NEAR docs)

- `explainer-src/` — source content and interactive explainers
- `build.mjs` — rebuilds `index.html`
- `near-src/` — NEAR docs content (`pages.js`) and page shell (`template.html`)
- `build-near.mjs` — rebuilds `NEAR/index.html` (`npm run build:near`, no packages needed); reuses the styles, fonts and wordmark of `index.html`
- `preview.mjs` — local preview server, also used for hosting; serves `NEAR/index.html` for `/NEAR` and `/NEAR/<page>`
- `THIRD-PARTY-NOTICES.txt` — third-party asset notices

The docs are English-only and independent from the marketplace and execution applications.

// Mounts the agent animations (sol-src/guides, ported from the app's Quick guide) into the Solana docs.
// A page asks for one with <div data-sol-guide="grid|dca|arbitrage|switch"></div>; the template fires
// "sol-article-rendered" after each page render, and every mounted animation is unmounted first.
import React from 'react';
import {createRoot} from 'react-dom/client';
import GridGuide from './guides/GridGuide';
import DcaGuide from './guides/DcaGuide';
import ArbitrageGuide from './guides/ArbitrageGuide';
import SwitchGuide from './guides/SwitchGuide';

const guides = {grid: GridGuide, dca: DcaGuide, arbitrage: ArbitrageGuide, switch: SwitchGuide};
let roots = [];
function mount() {
  for (const root of roots) root.unmount();
  roots = [];
  for (const host of document.querySelectorAll('[data-sol-guide]')) {
    const Guide = guides[host.dataset.solGuide];
    if (!Guide) continue;
    const root = createRoot(host);
    root.render(<Guide/>);
    roots.push(root);
  }
}
window.addEventListener('sol-article-rendered', mount);
mount();

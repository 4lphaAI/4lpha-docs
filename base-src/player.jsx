import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ScheduleExplainer} from './explainers/ScheduleExplainer';
import {DcaExplainer} from './explainers/DcaExplainer';
import {TradeExplainer} from './explainers/TradeExplainer';
import {SmartExplainer} from './explainers/SmartExplainer';
import {GridLadderExplainer} from './explainers/GridLadderExplainer';
import {RangeExplainer} from './explainers/RangeExplainer';
import {CompoundExplainer} from './explainers/CompoundExplainer';
import {LendingExplainer} from './explainers/LendingExplainer';

import {SwaplessExplainer} from './explainers/SwaplessExplainer';

const examples = {
  schedule: ['Schedule buy', ScheduleExplainer],
  dca: ['Auto DCA', DcaExplainer],
  ai: ['AI Trade', TradeExplainer],
  portfolio: ['Smart Portfolio', SmartExplainer],
  grid: ['Grid', GridLadderExplainer],
  lp: ['LP Agent · range', RangeExplainer],
  swapless: ['LP Agent · swapless', SwaplessExplainer],
  compound: ['LP Agent · compounding', CompoundExplainer],
  lending: ['Lending Health Guard', LendingExplainer],
};
function Player({kind}) {
  const choices = kind === 'gallery' ? Object.keys(examples) : kind === 'lp' ? ['lp','swapless','compound'] : [kind];
  const [selected, select] = useState(choices[0]);
  const [label, Animation] = examples[selected];
  return <><div className="agent-picker">{choices.length > 1 && choices.map(key =>
    <button type="button" key={key} aria-pressed={selected===key} onClick={()=>select(key)}>{examples[key][0]}</button>)}</div>
    {kind === 'gallery' && <p className="example-heading"><strong>{label}</strong><a href={'#'+(['compound','swapless'].includes(selected)?'lp':selected)}>Read the guide</a></p>}
    <div className="explainer-frame"><Animation key={selected} baseLending={true}/></div>
    <p className="example-note">Illustrative prices and balances. Use Pause or select a step to inspect the example.</p></>;
}
let root;
function mount() {
  root?.unmount();
  root = undefined;
  const host = document.querySelector('[data-base-player]');
  if (host) {
    root = createRoot(host);
    root.render(<Player kind={host.dataset.basePlayer}/>);
  }
}
window.addEventListener('base-article-rendered', mount);
mount();

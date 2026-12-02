import {addGuides} from './guides.js';
export const edition = 'December 2026';
export const reviewed = 'December 1, 2026';

// Evidence paths refer to the read-only 4lpha-BASE checkout. They are kept out of the published articles.
const pages = [];
function page(group, id, title, lead, body) {
  pages.push({group, id, title, lead, body});
}
const start = 'Getting started', trade = 'Stock strategies', defi = 'Liquidity and lending', account = 'Managing a hire';

// src/agentic/base.ts; web/components/screens/DeployAgentScreen.tsx
page(start, 'start', 'Start with 4lpha on Base', 'A Base hire connects a strategy to a dedicated Bankr wallet. Choose the strategy by the decision you want the agent to make.', `
<h2>Choose what the agent controls</h2><ul>
<li><a href="#schedule">Schedule buy</a> divides purchases over time. <a href="#dca">Auto DCA</a> makes additional entries conditional on a price drop.</li>
<li><a href="#ai">AI Trade</a> evaluates market signals. <a href="#portfolio">Smart Portfolio</a> works toward target weights across a basket.</li>
<li><a href="#grid">Grid</a> manages buy and sell ranges. <a href="#lp">LP Agent</a> manages a concentrated liquidity position.</li>
<li><a href="#lending">Lending Health Guard</a> uses a separate USDC reserve to help repay an existing loan.</li></ul>
<h2>Before hiring</h2><p>Open Deploy to see which strategies and markets your deployment offers. Review the <a href="#markets">Base assets</a> and follow the <a href="#wallet">Bankr checklist</a> for the selected strategy. For a complete example, follow <a href="#hire">your first scheduled buy</a>. After hiring, use the <a href="#owner">owner panel</a> for controls and the agent detail page to inspect activity.</p>`);

// src/agentic/base.ts; src/agentic/slipstream.ts
page(start,'markets','Network and supported assets','The execution network is Base mainnet, chain ID 8453. Stock prices and trading budgets use USDC.',`
<h2>Stock universe</h2><p>The Base configuration identifies each stock by its contract address. Use the contract link to check the asset on BaseScan before matching it to a wallet balance.</p><table><thead><tr><th>Symbol</th><th>Underlying company</th><th>Base contract</th></tr></thead><tbody><tr><td>NVDAc</td><td>NVIDIA Corporation</td><td><a href="https://basescan.org/token/0xb20000000000000000000078ee7ce2fE4908108C">0xb200…08108C</a></td></tr>
<tr><td>METAc</td><td>Meta Platforms Inc.</td><td><a href="https://basescan.org/token/0xb2000000000000000000008bC8786B856E61707C">0xb200…61707C</a></td></tr>
<tr><td>GOOGLc</td><td>Alphabet Inc.</td><td><a href="https://basescan.org/token/0xb2000000000000000000002D0BA3164cc74f58B7">0xb200…4f58B7</a></td></tr>
<tr><td>AAPLc</td><td>Apple Inc.</td><td><a href="https://basescan.org/token/0xb200000000000000000000C2e324d24d7eEcd1fb">0xb200…Ecd1fb</a></td></tr>
<tr><td>SPCXc</td><td>Space Exploration Technologies Corp.</td><td><a href="https://basescan.org/token/0xb2000000000000000000007b9fcbd005511aCBd5">0xb200…1aCBd5</a></td></tr>
<tr><td>MSFTc</td><td>Microsoft Corporation</td><td><a href="https://basescan.org/token/0xB200000000000000000000Ab99cFa739E253872B">0xB200…53872B</a></td></tr>
<tr><td>AMZNc</td><td>Amazon.com Inc.</td><td><a href="https://basescan.org/token/0xb200000000000000000000d9192b6B456483C2E8">0xb200…83C2E8</a></td></tr>
<tr><td>SNDKc</td><td>Sandisk Corporation</td><td><a href="https://basescan.org/token/0xb200000000000000000000397293Cb8cda9a10c5">0xb200…9a10c5</a></td></tr>
<tr><td>MSTRc</td><td>Strategy Inc.</td><td><a href="https://basescan.org/token/0xb2000000000000000000004884b426556b92883d">0xb200…92883d</a></td></tr>
<tr><td>TSLAc</td><td>Tesla Inc.</td><td><a href="https://basescan.org/token/0xb2000000000000000000001e800a7f5189430cD0">0xb200…430cD0</a></td></tr>
<tr><td>MUc</td><td>Micron Technology Inc.</td><td><a href="https://basescan.org/token/0xb200000000000000000000Fd2f87532B90095211">0xb200…095211</a></td></tr></tbody></table>
<h2>Eligibility varies by strategy</h2><p>AI Trade needs a matching signal feed for a stock. Grid and LP Agent need a supported pool. Choose the market inside the selected strategy's form. A symbol in the overall universe can be absent from that form.</p>
<h2>Funding the wallet</h2><p>Check the network and destination address before transferring USDC. For strategies that submit contract calls, keep ETH on Base in the execution wallet for gas. A wallet can hold enough USDC to fund a position and still lack the ETH needed to manage it.</p>`);

// web/components/agentic/BankrKeyConnect.tsx
page(start,'wallet','Connect a Bankr wallet','Use a dedicated Bankr account. Its permissions determine what a key holder can do with the funds you deposit.',`
<h2>For stock trading</h2><ol><li>Fund the dedicated wallet with Base USDC. Clear existing Bankr limit, stop, DCA and TWAP orders so they cannot trade the same balance during the hire.</li><li>Use a read-write key with Wallet API enabled. Turn off Agent API and Token launch. Set the recipient allowlist to your own withdrawal address.</li><li>Complete the Bankr location check within the preceding 30 days. In Bankr Security, set the daily and per-transaction spending limits shown by Deploy. These amounts depend on the strategy and budget.</li><li>Enter the key in the Bankr connection field. Review the checks for the wallet and configuration before confirming the hire.</li></ol>
<h2>For Grid</h2><p>The Grid checklist requires MFA, arbitrary contract calls enabled for the entire hire, and a key without Trusted Addresses. Its setup asks for about 0.0005 ETH for gas. Bankr counts raw contract calls as zero dollars toward its spending limits. A compromised key can therefore put the entire wallet balance at risk. Keep only the intended funds in this account.</p>`);

// src/trade/schedule.ts
page(trade,'schedule','Schedule buy','Use Schedule buy to accumulate a selected stock at recurring intervals with a defined USDC budget.',`
<h2>Choose an interval</h2><p>The scheduler supports intervals of 1, 4, 8, 12 and 24 hours. The schedule calculates purchase slots from its start time and interval. The hire term limits how many slots fit.</p><h2>Read the schedule</h2><p>Compare the amount per buy with the remaining budget, then check the next due time. For example, a four-hour interval spaces purchase opportunities four hours apart. The amount of stock received can vary with each fill. A due time alone does not establish that a swap settled.</p>`);

// web/components/screens/DeployAgentScreen.base-dca.test.tsx; src/agentic/dca.ts
page(trade,'dca','Auto DCA','Auto DCA uses a first entry, additional buy levels and a take-profit target to manage a round in one stock.',`
<h2>Configure the round</h2><p>Choose the initial order, the size and number of additional orders, the price-drop step and the take-profit percentage. Budget for the sequence of buys you authorize. A tighter step puts successive entry levels closer together.</p><h2>Follow a price move</h2><p>A falling price can reach another buy level, adding stock and changing the average entry. The take-profit setting governs the exit of the accumulated position. If the price continues to fall after the last funded level, the wallet still holds the stock exposure. Compare this with <a href="#schedule">Schedule buy</a> if you want entries spaced by time.</p>`);

// src/agentic/baseAi.ts; src/agentic/base.ts
page(trade,'ai','AI Trade','AI Trade combines stock-token signals, data on the underlying equity and the US equity market regime before deciding whether to act.',`
<h2>Where signals come from</h2><p>The strategy maps eligible Base tokens to a data feed for the same company using a configured token address and ticker. The resulting trade is executed on Base. AMZNc is in the Base universe but lacks this mapping, so an AI hire excludes it.</p>
<h2>Interpreting inactivity</h2><p>A model evaluation may produce a hold. Missing model access can also lead to a hold, and wallet or pending-swap checks can block a new entry. Check the latest decision and confirmed activity before interpreting a quiet period as a failed hire.</p>`);

// src/agentic/basePortfolio.ts
page(trade,'portfolio','Smart Portfolio','Select a basket and target weights. A rebalance evaluates the value of the holdings attributed to this hire.',`
<h2>How allocation is measured</h2><p>The worker reads stock and USDC balances at the same Base block. It reconciles the agent's confirmed orders with the stock still available in the wallet. Manually moving stock can create a shortfall and change the amount available for rebalancing.</p>
<h2>Read a rebalance</h2><p>A target weight is a share of basket value. For example, two equally weighted stocks can drift apart when only one rises. The strategy evaluates that difference against its configuration and available cash. The displayed valuation is the last complete snapshot. Use the order history to see which legs actually filled.</p>`);

// src/agentic/grid.ts; web/components/screens/DeployAgentScreen.base-grid.test.tsx
page(defi,'grid','Grid','Grid uses concentrated liquidity on Aerodrome Slipstream to exchange a stock and USDC across price ranges.',`
<h2>What the two sides hold</h2><p>The buy side starts with USDC and acquires stock as its range is crossed. The sell side starts with stock and converts it to USDC. Opening the grid includes a swap to fund the stock side. The agent can reposition ranges after a crossing, subject to its funding, price and gas checks.</p>
<h2>Capital and gas</h2><p>The implementation sets a 10 USDC capital floor. The selected preset and deployment percentage must also fund its ranges. Each shift can consume ETH, so repeated shifts on a small position may cost more than the position earns. Review the <a href="#wallet">Grid key requirements</a> before enabling contract calls.</p>
<h2>Closing the grid</h2><p>Remove starts a close sequence for the grid positions. Check the detail page for pending operations and wait for the final status before treating the capital as available.</p>`);

// src/agentic/lpMath.ts; web/components/agentic/LpPublicBody.tsx
page(defi,'lp','LP Agent','Manage a stock/USDC liquidity position within a chosen price range. The position detail links its active NFT to BaseScan.',`
<h2>Range and inventory</h2><p>Inside the range, the position holds a changing mix of stock and USDC and can earn swap fees. Beyond either boundary it can become single-sided. Repositioning can involve a swap or a swapless rotation. Price deviation, price impact and available gas can prevent a proposed action.</p>
<h2>Read the fee figures</h2><p><strong>Unclaimed fees</strong> is an estimate. <strong>Fees collected</strong> records verified collections, and <strong>Compounded</strong> tracks amounts put back into liquidity. Check residual assets in both tokens. Adding these figures together can count the same fees twice.</p>
<h2>Verify an action</h2><p>Use the run log to open the transaction on BaseScan. A step may have been observed while finality is pending. If fee attribution is incomplete, the totals include only amounts the agent could verify.</p>`);

// src/agentic/lendingMath.ts; web/components/agentic/LendingPublicBody.tsx
page(defi,'lending','Lending Health Guard','Set aside USDC to repay part of an existing Aave V4 Equities loan when its health factor falls below your trigger.',`
<h2>Borrower and reserve</h2><p>Wallet A owns the loan and enables Aave Giver. Wallet B holds the repayment reserve and needs ETH for its transactions. The reserve split allows 10% to 50% to stay liquid. The rest can be supplied to the vault. For example, a 20% liquid split on 100 USDC reserves 20 USDC as cash.</p>
<h2>How much is repaid</h2><p>The guard estimates the repayment needed to reach the target health factor, then limits it by the maximum repayment, remaining budget and available cash and vault assets. The exact call is simulated before dispatch. A falling collateral price or unavailable reserve can still leave the loan exposed to liquidation.</p>
<h2>Retiring the guard</h2><p>Use <strong>Retire guard</strong> in the owner panel. If the status says <strong>Partially retired</strong>, vault shares remain in wallet B. Check vault withdrawal capacity before continuing. The detail page shows actual repayments and outstanding approvals separately.</p>`);

// web/components/agentic/BankrOwnerPanel.tsx; LpPublicBody.tsx; LendingPublicBody.tsx
page(account,'owner','Pause, resume or end a hire','Connect the Bankr account that runs the agent to open its owner controls.',`
<h2>Owner session</h2><p>The panel uses the entered key once to read the wallet address. The owner connection lasts for this browser session, up to 24 hours. Pause is available during the session. Resume and Remove require a key entered within the past 30 minutes. Reconnect when those controls expire.</p>
<h2>Choose the action</h2><ul><li><strong>Pause</strong> suspends the agent. Existing positions can still change in value.</li><li><strong>Resume</strong> lets the strategy continue with its existing configuration.</li><li><strong>Remove</strong> initiates ending the hire. For Grid this includes closing positions. For a lending guard, use Retire guard and follow reserve withdrawal.</li></ul>
<h2>Check the result</h2><p>Follow the agent through Ending and inspect the final balances. For liquidity strategies, check both stock and USDC. For lending, inspect remaining vault shares and repayments. The owner connection itself cannot withdraw funds or change strategy settings.</p>`);

// src/agentic/base.ts; src/agentic/grid.ts; src/agentic/lpMath.ts
page(account,'costs','Costs and execution limits','Separate the strategy budget, swap execution costs and ETH used by contract calls when reviewing results.',`
<h2>Swaps</h2><p>The Base trade configuration sets the 4lpha trade fee to zero. A swap can still incur venue charges, price impact and a difference between the quoted and executed price. The executor caps slippage for both the quote and swap. If the permitted tolerance falls below the provider minimum, execution can be refused.</p>
<h2>Liquidity strategies</h2><p>Grid shifts and LP management consume gas. The Grid admission calculation determines whether a configuration can open. It does not forecast the gas that future shifts will consume. Compare final token balances, collected fees and ETH spent over the same period.</p>`);

addGuides(page);
const order = 'start hire architecture wallet markets schedule dca ai portfolio settings grid lp lp-settings lending health owner costs status faq'.split(' ');
pages.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
for (const article of pages) {
  if (['start','schedule','dca','ai','portfolio','grid','lp','lending'].includes(article.id)) {
    const kind = article.id === 'start' ? 'gallery' : article.id;
    article.body = '<h2>See the strategy in action</h2><div class="explainer-block" data-base-player="'+kind+'"></div>'+article.body;
  }
}
export default pages;

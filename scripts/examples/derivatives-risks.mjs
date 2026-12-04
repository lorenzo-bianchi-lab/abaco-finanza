// Numeric examples in the guide "What Are Derivatives and Why Are They Risky?"
// (src/content/guides/derivatives-risks.mdx). Hypothetical figures; no costs or taxes unless stated.

// Interest rate swap: fictional Beta Srl pays 2.5% fixed and receives Euribor on €1 million, annual payments.
const notional = 1000000;
const fixed = 0.025;
const swapNet = (euribor) => (euribor - fixed) * notional; // positive = company receives
const allInRate = (euribor) => (euribor - swapNet(euribor) / notional) * 100; // loan rate before margin

// €2,000 invested directly (A) or used as margin on €20,000 of notional (B).
const own = 2000;
const exposure = 20000;
const direct = (move) => own * move;
const levered = (move) => exposure * move;

export default [
  // Swap
  { id: 'swap-euribor-2', text: 'Euribor at 2%: company pays the 0.5-point difference, €5,000', compute: () => -swapNet(0.02), expected: 5000 },
  { id: 'swap-euribor-3.5', text: 'Euribor at 3.5%: company receives €10,000', compute: () => swapNet(0.035), expected: 10000 },
  { id: 'swap-fixed-low', text: 'Borrowing cost with Euribor at 2%: 2.5% plus the loan margin', compute: () => allInRate(0.02), expected: 2.5 },
  { id: 'swap-fixed-high', text: 'Borrowing cost with Euribor at 3.5%: 2.5% plus the loan margin', compute: () => allInRate(0.035), expected: 2.5 },
  // Leverage rule of thumb
  { id: 'lev-10-1pct', text: 'At 10:1, a 1% move becomes 10% on own money', compute: () => levered(0.01) / own * 100, expected: 10 },
  // Costs on notional
  { id: 'cost-per-trade', text: '0.1% on a €20,000 position = €20 per trade', compute: () => exposure * 0.001, expected: 20 },
  { id: 'cost-share-margin', text: '€20 = 1% of a €2,000 margin', compute: () => exposure * 0.001 / own * 100, expected: 1 },
  { id: 'cost-20-trades', text: 'Twenty trades = €400', compute: () => 20 * exposure * 0.001, expected: 400 },
  { id: 'cost-20-trades-pct', text: '€400 = 20% of the margin', compute: () => 20 * exposure * 0.001 / own * 100, expected: 20 },
  // Comparison table
  { id: 'leverage-ratio', text: '€20,000 / €2,000 = leverage of 10:1', compute: () => exposure / own, expected: 10 },
  { id: 'a-up5', text: 'A, +5%: +€100', compute: () => direct(0.05), expected: 100 },
  { id: 'b-up5', text: 'B, +5%: +€1,000', compute: () => levered(0.05), expected: 1000 },
  { id: 'b-up5-pct', text: 'B, +5%: +50% of the margin', compute: () => levered(0.05) / own * 100, expected: 50 },
  { id: 'a-down5', text: 'A, −5%: −€100', compute: () => direct(-0.05), expected: -100 },
  { id: 'b-down5', text: 'B, −5%: −€1,000 (−50%)', compute: () => levered(-0.05), expected: -1000 },
  { id: 'a-down10', text: 'A, −10%: −€200', compute: () => direct(-0.1), expected: -200 },
  { id: 'b-down10', text: 'B, −10%: −€2,000', compute: () => levered(-0.1), expected: -2000 },
  { id: 'b-down10-pct', text: 'B, −10%: −100% of the margin', compute: () => levered(-0.1) / own * 100, expected: -100 },
  { id: 'a-down12', text: 'A, −12%: −€240', compute: () => direct(-0.12), expected: -240 },
  { id: 'b-down12', text: 'B, −12%: −€2,400', compute: () => levered(-0.12), expected: -2400 },
  { id: 'b-down12-pct', text: 'B, −12%: −120% of the margin', compute: () => levered(-0.12) / own * 100, expected: -120 },
  { id: 'b-owed', text: 'B, −12%: €400 owed beyond the margin', compute: () => -levered(-0.12) - own, expected: 400 },
];

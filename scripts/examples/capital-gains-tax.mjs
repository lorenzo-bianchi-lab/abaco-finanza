// Numeric examples in the "Capital Gains Tax" term (src/content/terms/capital-gains-tax.mdx).
// Italian rules for tax year 2026: 26% on most financial income (Decree-Law 66/2014, art. 3);
// gains on Italian and "white list" government bonds counted at 48.08% of their amount (effective 12.5%).
// Fictional companies; no commissions, no stamp duty, no other costs unless stated.
const RATE = 0.26;
const GOV_SHARE = 0.4808;

// Example 1: shares of a fictional company, Alpha Corp.
const cost = 100 * 50;
const proceeds = 100 * 62;
const gain = proceeds - cost;

// Example 3: loss carried forward (fictional Beta Corp. shares), later gain of €3,000.
const loss = 2000;
const laterGain = 3000;

export default [
  // Effective rate on government bonds
  { id: 'gov-effective', text: '26% applied to 48.08% of the gain = effective rate of 12.5%', compute: () => RATE * GOV_SHARE * 100, expected: 12.5 },
  // Example 1: Alpha Corp.
  { id: 'alpha-cost', text: '100 shares at €50 = €5,000', compute: () => cost, expected: 5000 },
  { id: 'alpha-proceeds', text: '100 shares sold at €62 = €6,200', compute: () => proceeds, expected: 6200 },
  { id: 'alpha-gain', text: 'Realized gain: €1,200', compute: () => gain, expected: 1200 },
  { id: 'alpha-tax', text: 'Tax at 26%: €312', compute: () => gain * RATE, expected: 312 },
  { id: 'alpha-net', text: 'Gain after tax: €888', compute: () => gain * (1 - RATE), expected: 888 },
  // Unrealized gain
  { id: 'unrealized', text: 'Shares bought for €5,000 now worth €6,000: €1,000 unrealized gain, no tax yet', compute: () => 6000 - 5000, expected: 1000 },
  // Example 2: government bond
  { id: 'btp-taxable', text: '€1,000 gain on a government bond: taxable amount €480.80', compute: () => 1000 * GOV_SHARE, expected: 480.8 },
  { id: 'btp-tax', text: 'Tax: 26% × €480.80 = about €125', compute: () => 1000 * GOV_SHARE * RATE, expected: 125, tolerance: 0.5 },
  { id: 'btp-vs-stock', text: 'Same gain on shares: €260', compute: () => 1000 * RATE, expected: 260 },
  // Example 3: loss carry-forward
  { id: 'loss-last-year', text: 'Loss realized in 2026 usable until tax year 2030 (four following years)', compute: () => 2026 + 4, expected: 2030 },
  { id: 'offset-taxable', text: '€3,000 gain minus €2,000 loss = €1,000 taxable', compute: () => laterGain - loss, expected: 1000 },
  { id: 'offset-tax', text: 'Tax after offset: €260', compute: () => (laterGain - loss) * RATE, expected: 260 },
  { id: 'no-offset-tax', text: 'Tax without offset: €780', compute: () => laterGain * RATE, expected: 780 },
  { id: 'offset-saving', text: 'Saving from the loss: €520', compute: () => laterGain * RATE - (laterGain - loss) * RATE, expected: 520 },
];

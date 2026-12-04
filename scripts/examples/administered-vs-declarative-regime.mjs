// Numeric examples in the "Administered vs. Declarative Tax Regimes in Italy" guide
// (src/content/guides/administered-vs-declarative-regime.mdx).
// Rules for tax year 2026: 26% on gains classed as other income; losses usable in the same year
// and the following four. Hypothetical trades; no commissions or other costs unless stated.
const T = 0.26;

export default [
  // Order matters (administered regime)
  { id: 'order-gain-first', text: 'Gain of €2,000 in May, administered: €520 withheld', compute: () => 2000 * T, expected: 520 },
  { id: 'order-declarative', text: 'Declarative: €2,000 − €2,000 = €0 net gain, no tax', compute: () => Math.max(0, 2000 - 2000) * T, expected: 0 },
  { id: 'order-last-year', text: 'A loss realized in 2026 can be used until 2030', compute: () => 2026 + 4, expected: 2030 },
  // Moving brokers
  { id: 'move-expiry', text: 'A 2025 loss can be used until 2029', compute: () => 2025 + 4, expected: 2029 },
  { id: 'move-taxable', text: '€3,000 gain minus €1,800 certified loss = €1,200', compute: () => 3000 - 1800, expected: 1200 },
  { id: 'move-tax', text: 'Tax: 26% × €1,200 = €312', compute: () => (3000 - 1800) * T, expected: 312 },
  { id: 'move-no-loss', text: 'Without the loss: 26% × €3,000 = €780', compute: () => 3000 * T, expected: 780 },
  { id: 'move-saving', text: 'Saving: €468', compute: () => 3000 * T - (3000 - 1800) * T, expected: 468 },
  // Transfer to an account with different holders
  { id: 'transfer-gain', text: 'Shares worth €12,000 bought for €10,000: €2,000 deemed gain', compute: () => 12000 - 10000, expected: 2000 },
  { id: 'transfer-tax', text: 'Tax on the deemed gain: €520', compute: () => (12000 - 10000) * T, expected: 520 },
  // Declarative regime with a foreign broker
  { id: 'decl-net', text: '€5,000 gains − €2,000 losses = €3,000 net', compute: () => 5000 - 2000, expected: 3000 },
  { id: 'decl-tax', text: 'Tax: 26% × €3,000 = €780', compute: () => (5000 - 2000) * T, expected: 780 },
  { id: 'decl-ivafe', text: 'IVAFE: 0.2% × €40,000 = €80', compute: () => 40000 * 0.002, expected: 80 },
  { id: 'decl-total', text: 'Total due with the return: €860', compute: () => (5000 - 2000) * T + 40000 * 0.002, expected: 860 },
];

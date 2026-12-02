// Numerical checks for the term "Dividend" (src/content/terms/dividend.mdx).
// Fictional Epsilon Energy: price €20, EPS €1.60, dividend €1.00; investor with 300 shares.
// Fictional Zeta Stores: dividend €1.50, price from €30 to €15, EPS €1.20. Taxes and fees ignored.
const price = 20;
const eps = 1.6;
const dps = 1.0;
const shares = 300;

export default [
  { id: 'yield', text: 'Dividend yield: €1.00 ÷ €20 = 5%', compute: () => (dps / price) * 100, expected: 5 },
  { id: 'payout', text: 'Payout ratio: €1.00 ÷ €1.60 = 62.5%', compute: () => (dps / eps) * 100, expected: 62.5 },
  { id: 'cum-value', text: '300 shares × €20 = €6,000 the day before the ex-date', compute: () => shares * price, expected: 6000 },
  { id: 'ex-value', text: 'Ex-date: 300 × €19 = €5,700', compute: () => shares * (price - dps), expected: 5700 },
  { id: 'cash', text: 'Dividend owed: 300 × €1.00 = €300', compute: () => shares * dps, expected: 300 },
  { id: 'ex-total', text: 'Shares plus cash after the ex-date: still €6,000', compute: () => shares * (price - dps) + shares * dps, expected: 6000 },
  { id: 'stock-div-shares', text: 'One new share for every 20: 300 → 315 shares', compute: () => shares + shares / 20, expected: 315 },
  { id: 'stock-div-price', text: 'Adjusted price: €20 × 20 ÷ 21 ≈ €19.05', compute: () => (price * 20) / 21, expected: 19.05 },
  { id: 'stock-div-value', text: 'Stake after the stock dividend: about €6,000', compute: () => 315 * ((price * 20) / 21), expected: 6000 },
  { id: 'zeta-old-yield', text: 'Zeta: €1.50 ÷ €30 = 5%', compute: () => (1.5 / 30) * 100, expected: 5 },
  { id: 'zeta-trailing', text: 'Zeta: €1.50 ÷ €15 = 10% trailing yield', compute: () => (1.5 / 15) * 100, expected: 10 },
  { id: 'zeta-payout', text: 'Zeta: €1.50 ÷ €1.20 = 125% payout ratio', compute: () => (1.5 / 1.2) * 100, expected: 125 },
  { id: 'zeta-cut-yield', text: 'Zeta: dividend cut to €0.50 → about 3.3% at €15', compute: () => (0.5 / 15) * 100, expected: 3.3, tolerance: 0.05 },
  { id: 'zeta-price-loss', text: 'Zeta: price from €30 to €15 = half the value lost', compute: () => (1 - 15 / 30) * 100, expected: 50 },
];

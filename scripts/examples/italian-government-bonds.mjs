// Numeric examples in the guide "How Italian Government Bonds Work"
// (src/content/guides/italian-government-bonds.mdx).
// Hypothetical BTPs: €10,000 face value, 3% annual coupon paid twice a year, bought at par when
// the market yield is 3%. Yields are annual rates compounded twice a year and move instantly.
// No fees or stamp duty. Tax rates are those in force for tax year 2026 (12.5% and 26%).
const N = 10000;
const price = (T, y, c = 0.03) => {
  let p = 0;
  for (let k = 1; k <= 2 * T; k++) p += (N * c) / 2 / (1 + y / 2) ** k;
  return p + N / (1 + y / 2) ** (2 * T);
};
const pct = (p) => (p / N - 1) * 100;

export default [
  // Price table: yields up or down 1 percentage point from 3%
  { id: 'par', text: 'At a 3% yield the 3% bonds trade at par', compute: () => price(10, 0.03), expected: 10000 },
  { id: 'p2-up', text: '2-year, yield 4%: €9,809.61', compute: () => price(2, 0.04), expected: 9809.61 },
  { id: 'p2-up-pct', text: '2-year, yield 4%: −1.9%', compute: () => pct(price(2, 0.04)), expected: -1.9, tolerance: 0.05 },
  { id: 'p2-down', text: '2-year, yield 2%: €10,195.10', compute: () => price(2, 0.02), expected: 10195.1 },
  { id: 'p2-down-pct', text: '2-year, yield 2%: +2.0%', compute: () => pct(price(2, 0.02)), expected: 2.0, tolerance: 0.05 },
  { id: 'p10-up', text: '10-year, yield 4%: €9,182.43', compute: () => price(10, 0.04), expected: 9182.43 },
  { id: 'p10-up-pct', text: '10-year, yield 4%: −8.2%', compute: () => pct(price(10, 0.04)), expected: -8.2, tolerance: 0.05 },
  { id: 'p10-down', text: '10-year, yield 2%: €10,902.28', compute: () => price(10, 0.02), expected: 10902.28 },
  { id: 'p10-down-pct', text: '10-year, yield 2%: +9.0%', compute: () => pct(price(10, 0.02)), expected: 9.0, tolerance: 0.05 },
  { id: 'p30-up', text: '30-year, yield 4%: €8,261.96', compute: () => price(30, 0.04), expected: 8261.96 },
  { id: 'p30-up-pct', text: '30-year, yield 4%: −17.4%', compute: () => pct(price(30, 0.04)), expected: -17.4, tolerance: 0.05 },
  { id: 'p30-down', text: '30-year, yield 2%: €12,247.75', compute: () => price(30, 0.02), expected: 12247.75 },
  { id: 'p30-down-pct', text: '30-year, yield 2%: +22.5%', compute: () => pct(price(30, 0.02)), expected: 22.5, tolerance: 0.05 },
  // Selling early vs. holding (10-year bond, yields up to 4%)
  { id: 'sell-loss', text: 'Selling the 10-year bond at €9,182.43 realizes a loss of €817.57', compute: () => N - price(10, 0.04), expected: 817.57 },
  { id: 'hold-coupons', text: 'Held to maturity: 20 coupons of €150, €3,000 before tax', compute: () => 20 * ((N * 0.03) / 2), expected: 3000 },
  { id: 'coupon', text: 'Each coupon: €10,000 × 3% ÷ 2 = €150', compute: () => (N * 0.03) / 2, expected: 150 },
  // Taxes on €300 of yearly interest
  { id: 'gross', text: '€10,000 at 3%: €300 of interest a year', compute: () => N * 0.03, expected: 300 },
  { id: 'tax-btp', text: 'Tax at 12.5%: €37.50', compute: () => N * 0.03 * 0.125, expected: 37.5 },
  { id: 'net-btp', text: 'Net from a government bond: €262.50', compute: () => N * 0.03 * (1 - 0.125), expected: 262.5 },
  { id: 'net-corp', text: 'Net from a corporate bond taxed at 26%: €222', compute: () => N * 0.03 * (1 - 0.26), expected: 222 },
  { id: 'net-gap', text: 'Difference: €40.50 a year', compute: () => N * 0.03 * (0.26 - 0.125), expected: 40.5 },
  { id: 'equiv-yield', text: 'A corporate bond needs about 3.55% gross to match 3% taxed at 12.5%', compute: () => (3 * 0.875) / 0.74, expected: 3.55 },
  // Retail extra bonus (hypothetical 0.8%)
  { id: 'bonus-gross', text: 'Hypothetical 0.8% bonus on €10,000: €80', compute: () => N * 0.008, expected: 80 },
  { id: 'bonus-net', text: 'After 12.5% tax: €70', compute: () => N * 0.008 * (1 - 0.125), expected: 70 },
  // ISEE exclusion up to €50,000 per household
  { id: 'isee-counted', text: '€70,000 in government bonds: €50,000 excluded, €20,000 counted', compute: () => 70000 - Math.min(70000, 50000), expected: 20000 },
];

// Numeric examples in the "Interest Rate" term (src/content/terms/interest-rate.mdx).
// Hypothetical figures: €5,000 principal, constant rates, no taxes or fees. Alpha Corp. is fictional.
const P = 5000;
const fisher = (i, pi) => ((1 + i) / (1 + pi) - 1) * 100;

// Price of a bond with €1,000 face value and annual coupon c, discounted at yield y for n years.
function bondPrice(c, y, n) {
  let price = 0;
  for (let t = 1; t <= n; t++) price += c / (1 + y) ** t;
  return price + 1000 / (1 + y) ** n;
}
const pct = (price) => (price / 1000 - 1) * 100;

export default [
  { id: 'quarter-of-year', text: 'A three-month deposit at 2% a year earns about 0.5% over three months', compute: () => 2 / 4, expected: 0.5 },
  { id: 'basis-points', text: '25 basis points = 0.25 percentage points', compute: () => 25 * 0.01, expected: 0.25 },
  { id: 'faq-bp', text: 'From 2.50% to 2.75% = 25 basis points', compute: () => (2.75 - 2.5) * 100, expected: 25 },
  { id: 'simple-interest', text: 'Simple interest: €5,000 × 3% × 10 = €1,500', compute: () => P * 0.03 * 10, expected: 1500 },
  { id: 'simple-total', text: 'Simple interest total: €6,500', compute: () => P * (1 + 0.03 * 10), expected: 6500 },
  { id: 'compound-total', text: 'Compound: €5,000 × 1.03^10 = €6,719.58', compute: () => P * 1.03 ** 10, expected: 6719.58 },
  { id: 'compound-gap', text: 'Compound minus simple: €219.58', compute: () => P * 1.03 ** 10 - P * (1 + 0.03 * 10), expected: 219.58 },
  { id: 'fisher-exact', text: 'Real rate: 1.04 / 1.025 − 1 = 1.46%', compute: () => fisher(0.04, 0.025), expected: 1.46 },
  { id: 'fisher-approx', text: 'Approximation: 4% − 2.5% = 1.5%', compute: () => 4 - 2.5, expected: 1.5 },
  { id: 'coupon', text: '3% coupon on €1,000 = €30 a year', compute: () => 1000 * 0.03, expected: 30 },
  { id: 'bond-5y-4', text: '5-year bond, yield 4%: €955.48', compute: () => bondPrice(30, 0.04, 5), expected: 955.48 },
  { id: 'bond-5y-4-pct', text: '5-year bond, yield 4%: −4.5%', compute: () => pct(bondPrice(30, 0.04, 5)), expected: -4.5, tolerance: 0.05 },
  { id: 'bond-5y-2', text: '5-year bond, yield 2%: €1,047.13', compute: () => bondPrice(30, 0.02, 5), expected: 1047.13 },
  { id: 'bond-5y-2-pct', text: '5-year bond, yield 2%: +4.7%', compute: () => pct(bondPrice(30, 0.02, 5)), expected: 4.7, tolerance: 0.05 },
  { id: 'bond-10y-4', text: '10-year bond, yield 4%: €918.89', compute: () => bondPrice(30, 0.04, 10), expected: 918.89 },
  { id: 'bond-10y-4-pct', text: '10-year bond, yield 4%: −8.1%', compute: () => pct(bondPrice(30, 0.04, 10)), expected: -8.1, tolerance: 0.05 },
  { id: 'bond-10y-2', text: '10-year bond, yield 2%: €1,089.83', compute: () => bondPrice(30, 0.02, 10), expected: 1089.83 },
  { id: 'bond-10y-2-pct', text: '10-year bond, yield 2%: +9.0%', compute: () => pct(bondPrice(30, 0.02, 10)), expected: 9.0, tolerance: 0.05 },
  { id: 'nearly-twice-up', text: 'Ten-year reacts nearly twice as much (yield up): ratio about 1.8', compute: () => pct(bondPrice(30, 0.04, 10)) / pct(bondPrice(30, 0.04, 5)), expected: 1.8, tolerance: 0.05 },
  { id: 'nearly-twice-down', text: 'Ten-year reacts nearly twice as much (yield down): ratio about 1.9', compute: () => pct(bondPrice(30, 0.02, 10)) / pct(bondPrice(30, 0.02, 5)), expected: 1.9, tolerance: 0.05 },
  { id: 'estr-below-dfr', text: '€STR 2.444% is just below the 2.50% deposit facility rate (gap of 5.6 basis points)', compute: () => (2.5 - 2.444) * 100, expected: 5.6, tolerance: 0.01 },
];

// Numeric examples in the "Duration" term (src/content/terms/duration.mdx).
// Fictional Alpha Corp. bond: face value €1,000, annual coupon 4%, 5 (or 10) years to maturity,
// market yield 4% (so the price is €1,000). One payment a year; yields change instantly and equally
// for all maturities. Prices match those in the "Bond" term (scripts/examples/bond.mjs).
const N = 1000;
const c = 0.04;
const y0 = 0.04;
const flows = (T) => Array.from({ length: T }, (_, i) => N * c + (i === T - 1 ? N : 0));
const price = (T, y) => flows(T).reduce((s, cf, i) => s + cf / (1 + y) ** (i + 1), 0);
const pv = (T, t, y = y0) => flows(T)[t - 1] / (1 + y) ** t;
const macaulay = (T, y = y0) => flows(T).reduce((s, cf, i) => s + ((i + 1) * cf) / (1 + y) ** (i + 1), 0) / price(T, y);
const modified = (T, y = y0) => macaulay(T, y) / (1 + y);
const convexity = (T, y = y0) =>
  flows(T).reduce((s, cf, i) => s + ((i + 1) * (i + 2) * cf) / (1 + y) ** (i + 3), 0) / price(T, y);
// Semiannual coupon bond at par: 3% coupon, 3% yield compounded twice a year.
const modSA = (T, cpn = 0.03, y = 0.03) => {
  let p = 0;
  let w = 0;
  for (let k = 1; k <= 2 * T; k++) {
    const cf = (100 * cpn) / 2 + (k === 2 * T ? 100 : 0);
    const d = cf / (1 + y / 2) ** k;
    p += d;
    w += (k / 2) * d;
  }
  return w / p / (1 + y / 2);
};
const estimate = (T, dy, withConvexity = false) =>
  N * (1 - modified(T) * dy + (withConvexity ? 0.5 * convexity(T) * dy * dy : 0));

export default [
  // Cash-flow table, 5-year bond at a 4% yield
  { id: 'price-par', text: 'Price at a 4% yield: €1,000.00', compute: () => price(5, y0), expected: 1000 },
  { id: 'pv1', text: 'Year 1: €40 discounted = €38.46', compute: () => pv(5, 1), expected: 38.46 },
  { id: 'pv2', text: 'Year 2: €36.98', compute: () => pv(5, 2), expected: 36.98 },
  { id: 'pv3', text: 'Year 3: €35.56', compute: () => pv(5, 3), expected: 35.56 },
  { id: 'pv4', text: 'Year 4: €34.19', compute: () => pv(5, 4), expected: 34.19 },
  { id: 'pv5', text: 'Year 5: €1,040 discounted = €854.80', compute: () => pv(5, 5), expected: 854.8 },
  { id: 'w1', text: 'Weight of year 1: 3.85%', compute: () => (pv(5, 1) / 1000) * 100, expected: 3.85 },
  { id: 'w2', text: 'Weight of year 2: 3.70%', compute: () => (pv(5, 2) / 1000) * 100, expected: 3.7 },
  { id: 'w3', text: 'Weight of year 3: 3.56%', compute: () => (pv(5, 3) / 1000) * 100, expected: 3.56 },
  { id: 'w4', text: 'Weight of year 4: 3.42%', compute: () => (pv(5, 4) / 1000) * 100, expected: 3.42 },
  { id: 'w5', text: 'Weight of year 5: 85.48%', compute: () => (pv(5, 5) / 1000) * 100, expected: 85.48 },
  { id: 'tw1', text: 'Year × weight, year 1: 0.04', compute: () => (1 * pv(5, 1)) / 1000, expected: 0.04 },
  { id: 'tw2', text: 'Year × weight, year 2: 0.07', compute: () => (2 * pv(5, 2)) / 1000, expected: 0.07 },
  { id: 'tw3', text: 'Year × weight, year 3: 0.11', compute: () => (3 * pv(5, 3)) / 1000, expected: 0.11 },
  { id: 'tw4', text: 'Year × weight, year 4: 0.14', compute: () => (4 * pv(5, 4)) / 1000, expected: 0.14 },
  { id: 'tw5', text: 'Year × weight, year 5: 4.27', compute: () => (5 * pv(5, 5)) / 1000, expected: 4.27 },
  { id: 'mac5', text: 'Macaulay duration, 5-year bond: 4.63 years', compute: () => macaulay(5), expected: 4.63 },
  { id: 'mod5', text: 'Modified duration: 4.63 / 1.04 = 4.45', compute: () => modified(5), expected: 4.45 },
  // Rate rise and fall of 1 percentage point
  { id: 'est-up', text: '+1 point, duration estimate: −4.45%, about €955.48', compute: () => estimate(5, 0.01), expected: 955.48 },
  { id: 'act-up', text: '+1 point, actual price at 5%: €956.71', compute: () => price(5, 0.05), expected: 956.71 },
  { id: 'est-down', text: '−1 point, duration estimate: +4.45%, about €1,044.52', compute: () => estimate(5, -0.01), expected: 1044.52 },
  { id: 'act-down', text: '−1 point, actual price at 3%: €1,045.80', compute: () => price(5, 0.03), expected: 1045.8 },
  // Convexity
  { id: 'conv5', text: 'Convexity of the 5-year bond: about 25.0', compute: () => convexity(5), expected: 25, tolerance: 0.05 },
  { id: 'conv-up', text: '+1 point, estimate with convexity: about €956.73', compute: () => estimate(5, 0.01, true), expected: 956.73 },
  { id: 'conv-down', text: '−1 point, estimate with convexity: about €1,045.77', compute: () => estimate(5, -0.01, true), expected: 1045.77 },
  { id: 'est-up3', text: '+3 points, duration only: about €866.45', compute: () => estimate(5, 0.03), expected: 866.45 },
  { id: 'conv-up3', text: '+3 points, with convexity: about €877.70', compute: () => estimate(5, 0.03, true), expected: 877.7 },
  { id: 'act-up3', text: '+3 points, actual price at 7%: €876.99', compute: () => price(5, 0.07), expected: 876.99 },
  // Comparisons
  { id: 'zero5-mac', text: '5-year zero-coupon bond: Macaulay duration 5 years', compute: () => 5, expected: 5 },
  { id: 'zero5-mod', text: '5-year zero-coupon bond at 4%: modified duration 4.81', compute: () => 5 / 1.04, expected: 4.81 },
  { id: 'mac10', text: '10-year 4% bond: Macaulay duration 8.44 years', compute: () => macaulay(10), expected: 8.44 },
  { id: 'mod10', text: '10-year 4% bond: modified duration 8.11', compute: () => modified(10), expected: 8.11 },
  { id: 'est10-up', text: '10-year bond, +1 point, duration estimate: about €918.89', compute: () => estimate(10, 0.01), expected: 918.89 },
  { id: 'act10-up', text: '10-year bond, +1 point, actual: €922.78', compute: () => price(10, 0.05), expected: 922.78 },
  // Hypothetical BTPs with a 3% semiannual coupon at par (same bonds as in the Italian government bonds guide)
  { id: 'btp30-mod', text: '30-year BTP, 3% semiannual coupon at par: modified duration about 19.7', compute: () => modSA(30), expected: 19.7, tolerance: 0.05 },
  { id: 'btp2-mod', text: '2-year BTP, 3% semiannual coupon at par: modified duration about 1.9', compute: () => modSA(2), expected: 1.9, tolerance: 0.05 },
  // Rule of thumb
  { id: 'rule-7', text: 'Modified duration 7, rates +1 point: about −7%', compute: () => -7 * 1, expected: -7 },
  { id: 'portfolio', text: '€6,000 at duration 2 + €4,000 at duration 9 = portfolio duration 4.8', compute: () => (6000 * 2 + 4000 * 9) / 10000, expected: 4.8 },
];

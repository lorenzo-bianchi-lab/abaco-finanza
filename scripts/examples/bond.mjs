// Numerical checks for the term "Bond".
// Fictional Alpha Corp. bond: face value €1,000, annual coupon 4%, maturity 5 (or 10) years.
const price = (coupon, face, rate, years) => {
  let p = 0;
  for (let t = 1; t <= years; t++) p += coupon / (1 + rate) ** t;
  return p + face / (1 + rate) ** years;
};
// Yield to maturity by bisection.
const ytm = (p, coupon, face, years) => {
  let lo = 0, hi = 1;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (price(coupon, face, mid, years) > p) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
};
const pct = (p) => (p / 1000 - 1) * 100;

export default [
  { id: 'coupon', text: '4% annual coupon on €1,000 = €40 a year', compute: () => 1000 * 0.04, expected: 40 },
  { id: 'quote-98', text: 'A price of 98 means €980 for a €1,000 bond', compute: () => (98 / 100) * 1000, expected: 980 },
  { id: 'par', text: 'At a 4% market rate the 4% bond trades at €1,000.00', compute: () => price(40, 1000, 0.04, 5), expected: 1000 },
  { id: 'p5-3', text: '5-year bond at 3%: €1,045.80', compute: () => price(40, 1000, 0.03, 5), expected: 1045.8 },
  { id: 'p5-3-chg', text: '5-year bond at 3%: +4.58%', compute: () => pct(price(40, 1000, 0.03, 5)), expected: 4.58 },
  { id: 'p5-5', text: '5-year bond at 5%: €956.71', compute: () => price(40, 1000, 0.05, 5), expected: 956.71 },
  { id: 'p5-5-chg', text: '5-year bond at 5%: −4.33%', compute: () => pct(price(40, 1000, 0.05, 5)), expected: -4.33 },
  { id: 'p10-3', text: '10-year bond at 3%: €1,085.30', compute: () => price(40, 1000, 0.03, 10), expected: 1085.3 },
  { id: 'p10-3-chg', text: '10-year bond at 3%: +8.53%', compute: () => pct(price(40, 1000, 0.03, 10)), expected: 8.53 },
  { id: 'p10-5', text: '10-year bond at 5%: €922.78', compute: () => price(40, 1000, 0.05, 10), expected: 922.78 },
  { id: 'p10-5-chg', text: '10-year bond at 5%: −7.72%', compute: () => pct(price(40, 1000, 0.05, 10)), expected: -7.72 },
  { id: 'current-yield', text: 'Current yield: €40 ÷ €956.71 = 4.18%', compute: () => (40 / 956.71) * 100, expected: 4.18 },
  { id: 'pull-to-par', text: 'Gain at maturity: €1,000 − €956.71 = €43.29', compute: () => 1000 - 956.71, expected: 43.29 },
  { id: 'ytm', text: 'Yield to maturity when buying at €956.71: 5%', compute: () => ytm(956.71, 40, 1000, 5) * 100, expected: 5, tolerance: 0.01 },
  { id: 'zero-coupon', text: 'Zero-coupon bond bought at €950, repaid at €1,000 after one year: 5.26%', compute: () => (1000 / 950 - 1) * 100, expected: 5.26 },
  { id: 'real-coupon', text: '4% fixed coupon with 3% inflation: about 1% in real terms', compute: () => (1.04 / 1.03 - 1) * 100, expected: 1, tolerance: 0.05 },
];

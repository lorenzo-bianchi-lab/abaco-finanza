// Numerical checks for the term "Rate of Return" (src/content/terms/rate-of-return.mdx).
// Hypothetical figures; costs and taxes ignored.
const cagr = (v0, vn, n) => ((vn / v0) ** (1 / n) - 1) * 100;
const real = (r, i) => ((1 + r) / (1 + i) - 1) * 100;

// Money-weighted return: −10,000 at t0, −10,000 at t1, +19,800 at t2.
// With x = 1/(1+r): 19,800x² − 10,000x − 10,000 = 0.
const x = (10000 + Math.sqrt(10000 ** 2 + 4 * 19800 * 10000)) / (2 * 19800);
const mwr = (1 / x - 1) * 100;
const npvAt = (r) => -10000 - 10000 / (1 + r) + 19800 / (1 + r) ** 2;

export default [
  { id: 'intro-small', text: '€50 on €1,000 = 5%', compute: () => (50 / 1000) * 100, expected: 5 },
  { id: 'intro-large', text: '€5,000 on €100,000 = 5%', compute: () => (5000 / 100000) * 100, expected: 5 },
  { id: 'simple', text: '(€400 + €160) ÷ €8,000 = 7%', compute: () => ((8400 - 8000 + 160) / 8000) * 100, expected: 7 },
  { id: 'cumulative', text: '€10,000 → €14,000: cumulative gain of 40%', compute: () => (14000 / 10000 - 1) * 100, expected: 40 },
  { id: 'naive-average', text: '40% ÷ 5 years suggests 8% a year', compute: () => 40 / 5, expected: 8 },
  { id: 'cagr', text: 'CAGR €10,000 → €14,000 in 5 years: about 6.96%', compute: () => cagr(10000, 14000, 5), expected: 6.96 },
  { id: 'cagr-check', text: '€10,000 at 6.96% for 5 years ≈ €14,000', compute: () => 10000 * (1 + cagr(10000, 14000, 5) / 100) ** 5, expected: 14000, tolerance: 0.5 },
  { id: 'vol-year1', text: '€10,000 + 25% = €12,500', compute: () => 10000 * 1.25, expected: 12500 },
  { id: 'vol-year2', text: '€12,500 − 20% = €10,000', compute: () => 10000 * 1.25 * 0.8, expected: 10000 },
  { id: 'vol-average', text: 'Average of +25% and −20% = +2.5%', compute: () => (25 - 20) / 2, expected: 2.5 },
  { id: 'vol-cagr', text: 'CAGR over the two years = 0%', compute: () => cagr(10000, 10000 * 1.25 * 0.8, 2), expected: 0 },
  { id: 'real-1', text: '5% nominal, 2% inflation: real return about 2.94%', compute: () => real(0.05, 0.02), expected: 2.94 },
  { id: 'real-1-approx', text: 'Approximation: 5% − 2% = 3%', compute: () => 5 - 2, expected: 3 },
  { id: 'real-2', text: '4% nominal, 6% inflation: real return about −1.89%', compute: () => real(0.04, 0.06), expected: -1.89 },
  { id: 'twr-year1', text: '€10,000 + 20% = €12,000', compute: () => 10000 * 1.2, expected: 12000 },
  { id: 'twr-added', text: '€12,000 + €10,000 = €22,000', compute: () => 12000 + 10000, expected: 22000 },
  { id: 'twr-end', text: '€22,000 − 10% = €19,800', compute: () => 22000 * 0.9, expected: 19800 },
  { id: 'twr', text: 'TWR: 1.20 × 0.90 − 1 = 8% over two years', compute: () => (1.2 * 0.9 - 1) * 100, expected: 8 },
  { id: 'twr-annual', text: 'TWR annualized: about 3.92% a year', compute: () => (Math.sqrt(1.08) - 1) * 100, expected: 3.92 },
  { id: 'investor-loss', text: '€20,000 invested, €19,800 at the end: €200 loss', compute: () => 19800 - 20000, expected: -200 },
  { id: 'mwr', text: 'MWR: about −0.67% a year', compute: () => mwr, expected: -0.67 },
  { id: 'mwr-npv-zero', text: 'Cash flows discounted at the MWR sum to zero', compute: () => npvAt(mwr / 100), expected: 0, tolerance: 0.001 },
];

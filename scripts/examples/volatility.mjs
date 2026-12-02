// Numeric examples in the "Volatility" term (src/content/terms/volatility.mdx).
// Two fictional funds with 12 hypothetical monthly returns (in %), same average.
// Convention: sample standard deviation (divide by n − 1), annualized with √12.
const A = [1, 0, 2, 1, -1, 1, 2, 0, 1, 1, 0, 1];
const B = [5, -4, 6, -3, 2, -5, 7, 1, -2, 4, -3, 1];

const sum = (a) => a.reduce((s, x) => s + x, 0);
const mean = (a) => sum(a) / a.length;
const sumSq = (a) => {
  const m = mean(a);
  return a.reduce((s, x) => s + (x - m) ** 2, 0);
};
const variance = (a) => sumSq(a) / (a.length - 1);
const sd = (a) => Math.sqrt(variance(a));
const annualSd = (a) => sd(a) * Math.sqrt(12);
// Compounded 12-month return in %.
const compound = (a) => (a.reduce((p, x) => p * (1 + x / 100), 1) - 1) * 100;

export default [
  // Averages
  { id: 'mean-a', text: 'Fund A average monthly return: 9% / 12 = 0.75%', compute: () => mean(A), expected: 0.75 },
  { id: 'mean-b', text: 'Fund B average monthly return: 0.75%', compute: () => mean(B), expected: 0.75 },
  { id: 'annual-avg', text: 'Average monthly return × 12 = about 9% a year', compute: () => mean(A) * 12, expected: 9 },
  // Step by step for Fund A
  { id: 'sumsq-a', text: 'Fund A: sum of squared deviations = 8.25', compute: () => sumSq(A), expected: 8.25 },
  { id: 'var-a', text: 'Fund A: 8.25 / 11 = 0.75 (variance)', compute: () => variance(A), expected: 0.75 },
  { id: 'sd-a', text: 'Fund A: monthly standard deviation √0.75 = 0.87%', compute: () => sd(A), expected: 0.87 },
  { id: 'annual-sd-a', text: 'Fund A: annualized volatility 0.87% × √12 = 3.0%', compute: () => annualSd(A), expected: 3.0, tolerance: 0.05 },
  // Fund B
  { id: 'sumsq-b', text: 'Fund B: sum of squared deviations = 188.25', compute: () => sumSq(B), expected: 188.25 },
  { id: 'sd-b', text: 'Fund B: monthly standard deviation 4.14%', compute: () => sd(B), expected: 4.14 },
  { id: 'annual-sd-b', text: 'Fund B: annualized volatility 14.3%', compute: () => annualSd(B), expected: 14.3, tolerance: 0.05 },
  { id: 'ratio', text: 'Fund B is almost five times as volatile as Fund A', compute: () => annualSd(B) / annualSd(A), expected: 4.8, tolerance: 0.05 },
  // One-standard-deviation ranges around 9% (normal-distribution assumption)
  { id: 'range-a-low', text: 'Fund A range: 9% − 3.0% = 6.0%', compute: () => mean(A) * 12 - annualSd(A), expected: 6.0, tolerance: 0.05 },
  { id: 'range-a-high', text: 'Fund A range: 9% + 3.0% = 12.0%', compute: () => mean(A) * 12 + annualSd(A), expected: 12.0, tolerance: 0.05 },
  { id: 'range-b-low', text: 'Fund B range: 9% − 14.3% = −5.3%', compute: () => mean(B) * 12 - annualSd(B), expected: -5.3, tolerance: 0.05 },
  { id: 'range-b-high', text: 'Fund B range: 9% + 14.3% = 23.3%', compute: () => mean(B) * 12 + annualSd(B), expected: 23.3, tolerance: 0.05 },
  // Compounded results on €10,000
  { id: 'compound-a', text: 'Fund A, 12 months compounded: +9.34%', compute: () => compound(A), expected: 9.34 },
  { id: 'compound-b', text: 'Fund B, 12 months compounded: +8.37%', compute: () => compound(B), expected: 8.37 },
  { id: 'value-a', text: '€10,000 in Fund A grows to about €10,934', compute: () => 10000 * (1 + compound(A) / 100), expected: 10934, tolerance: 0.5 },
  { id: 'value-b', text: '€10,000 in Fund B grows to about €10,837', compute: () => 10000 * (1 + compound(B) / 100), expected: 10837, tolerance: 0.5 },
  // Steady loss: zero volatility, real loss
  { id: 'steady-sd', text: 'A fund losing exactly 1% every month has a standard deviation of 0', compute: () => sd(Array(12).fill(-1)), expected: 0 },
  { id: 'steady-loss', text: 'Losing 1% a month for 12 months: about −11.4%', compute: () => (0.99 ** 12 - 1) * 100, expected: -11.4, tolerance: 0.05 },
  // Daily convention
  { id: 'daily-factor', text: '1% daily volatility × √252 ≈ 15.9% a year', compute: () => 1 * Math.sqrt(252), expected: 15.9, tolerance: 0.05 },
];

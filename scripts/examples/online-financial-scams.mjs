// Numeric examples in the guide "Online Financial Scams: How to Spot Them"
// (src/content/guides/online-financial-scams.mdx). A "guaranteed 3% a week" promise, compounded weekly.
const C = 1000;
const w = 0.03;
const grow = (weeks) => C * (1 + w) ** weeks;

export default [
  { id: 'one-year-factor', text: '1.03 to the 52nd power ≈ 4.65', compute: () => (1 + w) ** 52, expected: 4.65 },
  { id: 'one-year-value', text: '€1,000 at 3% a week for 52 weeks ≈ €4,651', compute: () => grow(52), expected: 4651, tolerance: 0.5 },
  { id: 'one-year-return', text: 'Annual return ≈ 365%', compute: () => (grow(52) / C - 1) * 100, expected: 365, tolerance: 0.5 },
  { id: 'simple-weekly', text: 'Without compounding, 52 × 3% = 156%', compute: () => 52 * 3, expected: 156 },
  { id: 'doubling', text: 'Money doubles in about 23.4 weeks', compute: () => Math.log(2) / Math.log(1 + w), expected: 23.4, tolerance: 0.05 },
  { id: 'two-years', text: 'After two years (104 weeks): about €21,631', compute: () => grow(104), expected: 21631, tolerance: 0.5 },
  { id: 'three-years', text: 'After three years (156 weeks): about €100,600', compute: () => grow(156), expected: 100600, tolerance: 50 },
  { id: 'three-years-multiple', text: 'Three years multiply the stake about 100 times', compute: () => grow(156) / C, expected: 100, tolerance: 1 },
  // Comparison: a hypothetical 5% a year
  { id: 'five-percent-year', text: '€1,000 at 5% a year for one year = €1,050', compute: () => C * 1.05, expected: 1050 },
  // Weekly payout a scheme would owe on €1 million of deposits
  { id: 'weekly-payout', text: '3% a week on €1 million = €30,000 every week', compute: () => 1_000_000 * w, expected: 30000 },
  { id: 'yearly-payout', text: 'Simple payouts on €1 million over a year: €1.56 million', compute: () => 1_000_000 * w * 52, expected: 1560000 },
];

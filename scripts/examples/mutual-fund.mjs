// Numerical checks for the term "Mutual Fund" (src/content/terms/mutual-fund.mdx).
// Hypothetical fund and costs; constant 5% gross return, costs subtracted from the return, no taxes.
const nav = (120.6e6 - 0.6e6) / 10e6;
const entry = 6000 * 0.02;
const fundA = 10000 * (1 - 0.02) * (1 + 0.05 - 0.015) ** 10;
const fundB = 10000 * (1 + 0.05 - 0.005) ** 10;

export default [
  { id: 'nav', text: '(€120.6 million − €0.6 million) ÷ 10 million units = €12.00 NAV', compute: () => nav, expected: 12 },
  { id: 'entry-fee', text: '2% entry charge on €6,000 = €120', compute: () => entry, expected: 120 },
  { id: 'net-invested', text: '€6,000 − €120 = €5,880 invested', compute: () => 6000 - entry, expected: 5880 },
  { id: 'units', text: '€5,880 ÷ €12.00 = 490 units', compute: () => (6000 - entry) / nav, expected: 490 },
  { id: 'a-invested', text: 'Fund A: €10,000 minus 2% entry charge = €9,800 invested', compute: () => 10000 * 0.98, expected: 9800 },
  { id: 'a-net-rate', text: 'Fund A: 5% − 1.5% = 3.5% a year', compute: () => 5 - 1.5, expected: 3.5 },
  { id: 'a-final', text: 'Fund A after 10 years: about €13,824', compute: () => fundA, expected: 13824, tolerance: 0.5 },
  { id: 'b-net-rate', text: 'Fund B: 5% − 0.5% = 4.5% a year', compute: () => 5 - 0.5, expected: 4.5 },
  { id: 'b-final', text: 'Fund B after 10 years: about €15,530', compute: () => fundB, expected: 15530, tolerance: 0.5 },
  { id: 'gap', text: 'Gap due to costs: about €1,706', compute: () => fundB - fundA, expected: 1706, tolerance: 0.5 },
  { id: 'perf-fee', text: '20% of (8% − 5%) outperformance = 0.6 percentage points', compute: () => 0.2 * (8 - 5), expected: 0.6 },
];

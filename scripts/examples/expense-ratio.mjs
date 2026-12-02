// Numeric examples in the "Expense Ratio" term (src/content/terms/expense-ratio.mdx).
// Hypothetical figures: constant 5% gross return, costs subtracted from the return
// (net return = gross return − expense ratio), no taxes, no other charges.
const C = 10000;
const grow = (r, n) => C * (1 + r) ** n;
const none = (n) => grow(0.05, n);
const low = (n) => grow(0.048, n); // expense ratio 0.20%
const high = (n) => grow(0.035, n); // expense ratio 1.50%

export default [
  // Introduction and "How it is charged"
  { id: 'intro', text: '0.50% of every €1,000 = €5 a year', compute: () => 1000 * 0.005, expected: 5 },
  { id: 'net-return', text: '6% before costs − 0.50% expense ratio ≈ 5.5%', compute: () => 6 - 0.5, expected: 5.5 },
  { id: 'cost-gap-points', text: 'Key takeaway: 1.50% − 0.20% = 1.30 percentage points of extra annual cost', compute: () => 1.5 - 0.2, expected: 1.3 },
  // Formula example
  { id: 'er-calc', text: '€3.5 million of expenses / €500 million of average net assets = 0.70%', compute: () => (3.5 / 500) * 100, expected: 0.7 },
  { id: 'er-euros', text: '0.70% of €20,000 = about €140 a year', compute: () => 20000 * 0.007, expected: 140 },
  // One-off charges
  { id: 'entry', text: '2% entry charge on €10,000 = €200', compute: () => C * 0.02, expected: 200 },
  { id: 'exit', text: '1% exit charge on €15,000 = €150', compute: () => 15000 * 0.01, expected: 150 },
  // Table: 10, 20, 25 years
  { id: 'none-10', text: 'No costs, 10 years: €16,289', compute: () => none(10), expected: 16289, tolerance: 0.5 },
  { id: 'low-10', text: '0.20%, 10 years: €15,981', compute: () => low(10), expected: 15981, tolerance: 0.5 },
  { id: 'high-10', text: '1.50%, 10 years: €14,106', compute: () => high(10), expected: 14106, tolerance: 0.5 },
  { id: 'none-20', text: 'No costs, 20 years: €26,533', compute: () => none(20), expected: 26533, tolerance: 0.5 },
  { id: 'low-20', text: '0.20%, 20 years: €25,540', compute: () => low(20), expected: 25540, tolerance: 0.5 },
  { id: 'high-20', text: '1.50%, 20 years: €19,898', compute: () => high(20), expected: 19898, tolerance: 0.5 },
  { id: 'none-25', text: 'No costs, 25 years: €33,864', compute: () => none(25), expected: 33864, tolerance: 0.5 },
  { id: 'low-25', text: '0.20%, 25 years: €32,287', compute: () => low(25), expected: 32287, tolerance: 0.5 },
  { id: 'high-25', text: '1.50%, 25 years: €23,632', compute: () => high(25), expected: 23632, tolerance: 0.5 },
  { id: 'gap-25', text: 'Gap between 0.20% and 1.50% after 25 years: about €8,655', compute: () => low(25) - high(25), expected: 8655, tolerance: 0.5 },
  { id: 'gap-pct-25', text: 'The 1.50% fund ends with about 27% less than the 0.20% fund', compute: () => (1 - high(25) / low(25)) * 100, expected: 27, tolerance: 0.5 },
  { id: 'share-of-return', text: '1.50% is 30% of a 5% gross return', compute: () => (1.5 / 5) * 100, expected: 30 },
  { id: 'gain-none-25', text: 'Gain with no costs after 25 years: about €23,864', compute: () => none(25) - C, expected: 23864, tolerance: 0.5 },
  { id: 'lost-high-25', text: '1.50% costs absorb about 43% of that gain (about €10,231)', compute: () => ((none(25) - high(25)) / (none(25) - C)) * 100, expected: 43, tolerance: 0.5 },
  { id: 'lost-high-25-eur', text: 'Shortfall of the 1.50% fund vs. no costs after 25 years: about €10,231', compute: () => none(25) - high(25), expected: 10231, tolerance: 0.5 },
  { id: 'lost-low-25', text: '0.20% costs absorb about 7% of that gain', compute: () => ((none(25) - low(25)) / (none(25) - C)) * 100, expected: 7, tolerance: 0.5 },
];

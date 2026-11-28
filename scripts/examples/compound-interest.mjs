// Numeric examples in the "Compound Interest" term (src/content/terms/compound-interest.mdx).
// Hypothetical figures: €10,000, constant rates, no withdrawals unless stated.
const C = 10000;
const simple = (r, n) => C * (1 + r * n);
const compound = (r, n) => C * (1 + r) ** n;

// Monthly repayment of a revolving balance: returns [months, total paid, total interest].
function repay(balance, annualRate, payment) {
  const i = annualRate / 12;
  let b = balance;
  let months = 0;
  let paid = 0;
  while (b > 1e-6) {
    months++;
    const due = b * (1 + i);
    const p = Math.min(payment, due);
    b = due - p;
    paid += p;
  }
  return [months, paid, paid - balance];
}

export default [
  { id: 'year1-interest', text: 'Interest in year 1: €10,000 × 4% = €400', compute: () => C * 0.04, expected: 400 },
  { id: 'year2-interest', text: 'Interest in year 2 (compound): €10,400 × 4% = €416', compute: () => compound(0.04, 1) * 0.04, expected: 416 },
  // Table: simple vs. compound at 4%
  { id: 'simple-5', text: 'Simple, 5 years: €12,000', compute: () => simple(0.04, 5), expected: 12000 },
  { id: 'compound-5', text: 'Compound, 5 years: €12,166.53', compute: () => compound(0.04, 5), expected: 12166.53 },
  { id: 'diff-5', text: 'Difference, 5 years: €166.53', compute: () => compound(0.04, 5) - simple(0.04, 5), expected: 166.53 },
  { id: 'simple-10', text: 'Simple, 10 years: €14,000', compute: () => simple(0.04, 10), expected: 14000 },
  { id: 'compound-10', text: 'Compound, 10 years: €14,802.44', compute: () => compound(0.04, 10), expected: 14802.44 },
  { id: 'diff-10', text: 'Difference, 10 years: €802.44', compute: () => compound(0.04, 10) - simple(0.04, 10), expected: 802.44 },
  { id: 'simple-20', text: 'Simple, 20 years: €18,000', compute: () => simple(0.04, 20), expected: 18000 },
  { id: 'compound-20', text: 'Compound, 20 years: €21,911.23', compute: () => compound(0.04, 20), expected: 21911.23 },
  { id: 'diff-20', text: 'Difference, 20 years: €3,911.23', compute: () => compound(0.04, 20) - simple(0.04, 20), expected: 3911.23 },
  { id: 'simple-30', text: 'Simple, 30 years: €22,000', compute: () => simple(0.04, 30), expected: 22000 },
  { id: 'compound-30', text: 'Compound, 30 years: €32,433.98', compute: () => compound(0.04, 30), expected: 32433.98 },
  { id: 'diff-30', text: 'Difference, 30 years: €10,433.98', compute: () => compound(0.04, 30) - simple(0.04, 30), expected: 10433.98 },
  { id: 'interest-ratio-30', text: 'Compound interest after 30 years (€22,433.98) is about 1.9 times simple interest (€12,000)', compute: () => (compound(0.04, 30) - C) / (simple(0.04, 30) - C), expected: 1.9, tolerance: 0.05 },
  // Compounding frequency
  { id: 'quarterly-10', text: '4% compounded quarterly, 10 years: €14,888.64', compute: () => C * (1 + 0.04 / 4) ** 40, expected: 14888.64 },
  { id: 'monthly-10', text: '4% compounded monthly, 10 years: €14,908.33', compute: () => C * (1 + 0.04 / 12) ** 120, expected: 14908.33 },
  { id: 'effective-monthly-4', text: 'Effective annual rate of 4% compounded monthly: 4.07%', compute: () => ((1 + 0.04 / 12) ** 12 - 1) * 100, expected: 4.07 },
  // Rule of 72
  { id: 'r72-4', text: 'Rule of 72 at 4%: 72 / 4 = 18 years', compute: () => 72 / 4, expected: 18 },
  { id: 'exact-4', text: 'Exact doubling time at 4%: 17.7 years', compute: () => Math.log(2) / Math.log(1.04), expected: 17.7, tolerance: 0.05 },
  { id: 'r72-6', text: 'Rule of 72 at 6%: 12 years', compute: () => 72 / 6, expected: 12 },
  { id: 'exact-6', text: 'Exact doubling time at 6%: 11.9 years', compute: () => Math.log(2) / Math.log(1.06), expected: 11.9, tolerance: 0.05 },
  { id: 'r72-9', text: 'Rule of 72 at 9%: 8 years', compute: () => 72 / 9, expected: 8 },
  { id: 'exact-9', text: 'Exact doubling time at 9%: 8.04 years', compute: () => Math.log(2) / Math.log(1.09), expected: 8.04 },
  { id: 'exact-2', text: 'Exact doubling time at 2%: 35.0 years (rule: 36)', compute: () => Math.log(2) / Math.log(1.02), expected: 35, tolerance: 0.05 },
  // Costs
  { id: 'costs-low', text: '4% gross minus 0.5% costs, 30 years: €28,067.94', compute: () => C * 1.035 ** 30, expected: 28067.94 },
  { id: 'costs-high', text: '4% gross minus 1.5% costs, 30 years: €20,975.68', compute: () => C * 1.025 ** 30, expected: 20975.68 },
  { id: 'costs-gap', text: 'One extra point of costs leaves about 25% less capital', compute: () => (1 - 1.025 ** 30 / 1.035 ** 30) * 100, expected: 25, tolerance: 0.5 },
  // Taxes (hypothetical 26% rate)
  { id: 'tax-yearly', text: 'Tax of 26% paid every year (net 2.96%), 20 years: €17,921.35', compute: () => C * (1 + 0.04 * 0.74) ** 20, expected: 17921.35 },
  { id: 'tax-at-end', text: 'Tax of 26% paid once at the end, 20 years: €18,814.31', compute: () => C + (compound(0.04, 20) - C) * 0.74, expected: 18814.31 },
  { id: 'tax-gap', text: 'Deferral advantage: about €893', compute: () => C + (compound(0.04, 20) - C) * 0.74 - C * (1 + 0.04 * 0.74) ** 20, expected: 893, tolerance: 0.5 },
  // Inflation
  { id: 'real-30', text: '€32,433.98 deflated by 2% inflation for 30 years: about €17,906', compute: () => compound(0.04, 30) / 1.02 ** 30, expected: 17906, tolerance: 0.5 },
  { id: 'real-rate', text: 'Real rate: 1.04 / 1.02 − 1 = 1.96%', compute: () => (1.04 / 1.02 - 1) * 100, expected: 1.96 },
  // Debt
  { id: 'apr-15-monthly', text: '15% nominal annual rate charged monthly = 16.08% effective', compute: () => ((1 + 0.15 / 12) ** 12 - 1) * 100, expected: 16.08 },
  { id: 'revolving-50-months', text: '€2,000 at 15%, €50 a month: 56 payments', compute: () => repay(2000, 0.15, 50)[0], expected: 56 },
  { id: 'revolving-50-interest', text: '€2,000 at 15%, €50 a month: about €790 of interest', compute: () => repay(2000, 0.15, 50)[2], expected: 790, tolerance: 0.5 },
  { id: 'revolving-100-months', text: '€2,000 at 15%, €100 a month: 24 payments', compute: () => repay(2000, 0.15, 100)[0], expected: 24 },
  { id: 'revolving-100-interest', text: '€2,000 at 15%, €100 a month: about €316 of interest', compute: () => repay(2000, 0.15, 100)[2], expected: 316, tolerance: 0.5 },
  // Volatile returns
  { id: 'volatility-drag', text: '€10,000 up 20% then down 20% = €9,600', compute: () => C * 1.2 * 0.8, expected: 9600 },
];

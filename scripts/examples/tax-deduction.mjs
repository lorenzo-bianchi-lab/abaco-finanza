// Numeric examples in the "Tax Deduction" term (src/content/terms/tax-deduction.mdx).
// IRPEF brackets for tax year 2026 (Law 199/2025): 23% up to €28,000, 33% to €50,000, 43% above.
// Gross tax only: no regional or municipal surcharges. The 19% credit rate is the one that applies to many
// Italian detrazioni (e.g. medical expenses). Pension deduction cap: €5,300 from tax year 2026 (was €5,164.57).
const IRPEF_2026 = [[28000, 0.23], [50000, 0.33], [Infinity, 0.43]];
function tax(income) {
  let total = 0;
  let lower = 0;
  for (const [upper, rate] of IRPEF_2026) {
    if (income > lower) total += (Math.min(income, upper) - lower) * rate;
    lower = upper;
  }
  return total;
}
const saving = (income, deduction) => tax(income) - tax(income - deduction);

export default [
  // Same €1,000 deduction at three income levels
  { id: 'ded-25k', text: '€1,000 deduction at €25,000 (23%): saves €230', compute: () => saving(25000, 1000), expected: 230 },
  { id: 'ded-40k', text: '€1,000 deduction at €40,000 (33%): saves €330', compute: () => saving(40000, 1000), expected: 330 },
  { id: 'ded-70k', text: '€1,000 deduction at €70,000 (43%): saves €430', compute: () => saving(70000, 1000), expected: 430 },
  { id: 'credit-19', text: '19% credit on €1,000 of eligible expenses: €190 at any income', compute: () => 1000 * 0.19, expected: 190 },
  // Credit limited to gross tax
  { id: 'credit-capped', text: 'Gross tax of €150 and a €190 credit: €40 is lost', compute: () => 190 - Math.min(190, 150), expected: 40 },
  // Pension example inside one bracket
  { id: 'pension-2000', text: '€2,000 pension contribution at €40,000: saves €660', compute: () => saving(40000, 2000), expected: 660 },
  { id: 'tax-before', text: 'Gross IRPEF at €40,000: €10,400', compute: () => tax(40000), expected: 10400 },
  { id: 'tax-after', text: 'Gross IRPEF at €38,000: €9,740', compute: () => tax(38000), expected: 9740 },
  // Deduction that crosses the €28,000 threshold
  { id: 'cross-part1', text: '€3,000 of the deduction at 33%: €990', compute: () => 3000 * 0.33, expected: 990 },
  { id: 'cross-part2', text: '€2,000 of the deduction at 23%: €460', compute: () => 2000 * 0.23, expected: 460 },
  { id: 'cross-total', text: '€5,000 deduction at €31,000: saves €1,450', compute: () => saving(31000, 5000), expected: 1450 },
  { id: 'cross-naive', text: 'Applying 33% to all €5,000 would wrongly give €1,650', compute: () => 5000 * 0.33, expected: 1650 },
  // Pension cap
  { id: 'cap-43', text: 'Full €5,300 cap at 43%: saves €2,279', compute: () => 5300 * 0.43, expected: 2279 },
  { id: 'cap-increase', text: 'New cap is €135.43 above the old €5,164.57', compute: () => 5300 - 5164.57, expected: 135.43 },
];

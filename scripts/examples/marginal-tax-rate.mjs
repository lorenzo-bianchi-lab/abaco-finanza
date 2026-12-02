// Numeric examples in the "Marginal Tax Rate" term (src/content/terms/marginal-tax-rate.mdx).
// IRPEF brackets for tax year 2026 (Law 199/2025; Agenzia delle Entrate): 23% up to €28,000,
// 33% from €28,000 to €50,000, 43% above €50,000. Before 2026 the middle rate was 35%.
// Gross tax only: no tax credits (detrazioni), no regional or municipal surcharges, no social contributions.
const IRPEF_2026 = [[28000, 0.23], [50000, 0.33], [Infinity, 0.43]];
const IRPEF_2025 = [[28000, 0.23], [50000, 0.35], [Infinity, 0.43]];

function tax(income, brackets = IRPEF_2026) {
  let total = 0;
  let lower = 0;
  for (const [upper, rate] of brackets) {
    if (income > lower) total += (Math.min(income, upper) - lower) * rate;
    lower = upper;
  }
  return total;
}
const avg = (income) => (tax(income) / income) * 100;

// Employment-income credit, full year, total income between €28,000 and €50,000 (TUIR art. 13(1)(c)).
const employmentCredit = (income) => 1910 * (50000 - income) / 22000;

export default [
  // Bracket change
  { id: 'cut-50k', text: 'Middle rate cut from 35% to 33%: gross tax at €50,000 falls by €440', compute: () => tax(50000, IRPEF_2025) - tax(50000), expected: 440 },
  { id: 'tax-50k', text: 'Gross IRPEF at €50,000: €13,700', compute: () => tax(50000), expected: 13700 },
  // Table
  { id: 'tax-15k', text: '€15,000: gross IRPEF €3,450', compute: () => tax(15000), expected: 3450 },
  { id: 'avg-15k', text: '€15,000: average rate 23.0%', compute: () => avg(15000), expected: 23.0 },
  { id: 'tax-40k', text: '€40,000: gross IRPEF €10,400', compute: () => tax(40000), expected: 10400 },
  { id: 'avg-40k', text: '€40,000: average rate 26.0%', compute: () => avg(40000), expected: 26.0 },
  { id: 'tax-60k', text: '€60,000: gross IRPEF €18,000', compute: () => tax(60000), expected: 18000 },
  { id: 'avg-60k', text: '€60,000: average rate 30.0%', compute: () => avg(60000), expected: 30.0 },
  { id: 'tax-100k', text: '€100,000: gross IRPEF €35,200', compute: () => tax(100000), expected: 35200 },
  { id: 'avg-100k', text: '€100,000: average rate 35.2%', compute: () => avg(100000), expected: 35.2 },
  // Step-by-step calculation at €40,000
  { id: 'slice1', text: 'First slice: 23% × €28,000 = €6,440', compute: () => 28000 * 0.23, expected: 6440 },
  { id: 'slice2-40k', text: 'Second slice: 33% × €12,000 = €3,960', compute: () => 12000 * 0.33, expected: 3960 },
  { id: 'raise-1000', text: 'A €1,000 raise at €40,000 adds €330 of tax', compute: () => tax(41000) - tax(40000), expected: 330 },
  { id: 'keep-1000', text: 'and leaves €670 after tax', compute: () => 1000 - (tax(41000) - tax(40000)), expected: 670 },
  // Example: crossing the €28,000 threshold
  { id: 'marco-before', text: 'Marco at €27,000: 23% × €27,000 = €6,210', compute: () => tax(27000), expected: 6210 },
  { id: 'marco-part1', text: 'First €1,000 of the raise at 23%: €230', compute: () => 1000 * 0.23, expected: 230 },
  { id: 'marco-part2', text: 'Next €1,000 at 33%: €330', compute: () => 1000 * 0.33, expected: 330 },
  { id: 'marco-after', text: 'Marco at €29,000: €6,770', compute: () => tax(29000), expected: 6770 },
  { id: 'marco-extra', text: 'Extra tax on the €2,000 raise: €560', compute: () => tax(29000) - tax(27000), expected: 560 },
  { id: 'marco-keep', text: 'Marco keeps €1,440 of the raise', compute: () => 2000 - (tax(29000) - tax(27000)), expected: 1440 },
  { id: 'marco-share', text: 'Extra tax is 28% of the raise', compute: () => ((tax(29000) - tax(27000)) / 2000) * 100, expected: 28 },
  { id: 'marco-avg', text: 'Average rate at €29,000: about 23.3%', compute: () => avg(29000), expected: 23.3, tolerance: 0.05 },
  // Effective marginal rate from the shrinking employment credit
  { id: 'credit-28k', text: 'Employment credit at €28,000: €1,910', compute: () => employmentCredit(28000), expected: 1910 },
  { id: 'credit-50k', text: 'Employment credit at €50,000: zero', compute: () => employmentCredit(50000), expected: 0 },
  { id: 'credit-loss-100', text: 'Each extra €100 cuts the credit by about €8.68', compute: () => employmentCredit(45000) - employmentCredit(45100), expected: 8.68 },
  { id: 'effective-100', text: 'Tax on that €100 rises by about €41.68', compute: () => (tax(45100) - tax(45000)) + (employmentCredit(45000) - employmentCredit(45100)), expected: 41.68 },
  { id: 'extra-credit-taper', text: 'The €1,000 credit of Law 207/2024 tapers to zero between €32,000 and €40,000: about 12.5 points', compute: () => (1000 / (40000 - 32000)) * 100, expected: 12.5 },
  { id: 'effective-rate', text: 'Effective marginal rate of roughly 41.7%', compute: () => 33 + (1910 / 22000) * 100, expected: 41.7, tolerance: 0.05 },
];

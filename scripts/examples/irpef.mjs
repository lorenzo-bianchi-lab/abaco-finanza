// Numeric examples in the "IRPEF (Italian Personal Income Tax)" term (src/content/terms/irpef.mdx).
// IRPEF brackets for tax year 2026 (TUIR art. 11 as amended by Law 199/2025): 23% up to €28,000,
// 33% from €28,000 to €50,000, 43% above €50,000.
// Employment credit, full year (TUIR art. 13(1)): €1,955 up to €15,000; €1,910 + €1,190 × (28,000 − income) / 13,000
// up to €28,000; €1,910 × (50,000 − income) / 22,000 up to €50,000; +€65 for income above €25,000 and up to €35,000.
// Additional employee credit (Law 207/2024, art. 1(6)): €1,000 above €20,000 and up to €32,000,
// €1,000 × (40,000 − income) / 8,000 above €32,000 and up to €40,000.
// Fictional employee; surcharge rates hypothetical and applied as flat rates.
const BRACKETS = [[28000, 0.23], [50000, 0.33], [Infinity, 0.43]];

function grossTax(income) {
  let total = 0;
  let lower = 0;
  for (const [upper, rate] of BRACKETS) {
    if (income > lower) total += (Math.min(income, upper) - lower) * rate;
    lower = upper;
  }
  return total;
}

function employmentCredit(income) {
  if (income <= 15000) return 1955;
  if (income <= 28000) return 1910 + (1190 * (28000 - income)) / 13000;
  if (income <= 50000) return (1910 * (50000 - income)) / 22000;
  return 0;
}
const extra65 = (income) => (income > 25000 && income <= 35000 ? 65 : 0);
function additionalCredit(income) {
  if (income > 20000 && income <= 32000) return 1000;
  if (income > 32000 && income <= 40000) return (1000 * (40000 - income)) / 8000;
  return 0;
}

// Example: Giulia, €30,000
const Y = 30000;
const gross = grossTax(Y);
const credits = employmentCredit(Y) + extra65(Y) + additionalCredit(Y);
const net = gross - credits;
const regional = Y * 0.0173;
const municipal = Y * 0.008;
const total = net + regional + municipal;

export default [
  // Zero tax on very low wages
  { id: 'zero-tax-8500', text: 'At €8,500 of income, gross tax 23% × €8,500 = €1,955, equal to the credit', compute: () => grossTax(8500), expected: 1955 },
  { id: 'zero-net-8500', text: 'Net IRPEF at €8,500 is zero', compute: () => grossTax(8500) - employmentCredit(8500), expected: 0 },
  // Example
  { id: 'gross-30k', text: 'Gross IRPEF: 23% × €28,000 + 33% × €2,000 = €7,100.00', compute: () => gross, expected: 7100 },
  { id: 'slice1', text: 'First slice: 23% × €28,000 = €6,440', compute: () => 28000 * 0.23, expected: 6440 },
  { id: 'slice2', text: 'Second slice: 33% × €2,000 = €660', compute: () => 2000 * 0.33, expected: 660 },
  { id: 'emp-credit-30k', text: 'Employment credit: €1,910 × 20,000 / 22,000 = €1,736.36', compute: () => employmentCredit(Y), expected: 1736.36 },
  { id: 'extra-65', text: 'Extra credit for income between €25,000 and €35,000: €65', compute: () => extra65(Y), expected: 65 },
  { id: 'additional-30k', text: 'Additional employee credit at €30,000: €1,000', compute: () => additionalCredit(Y), expected: 1000 },
  { id: 'credits-total', text: 'Credits remove €2,801.36', compute: () => credits, expected: 2801.36 },
  { id: 'credits-share', text: 'about 39% of gross tax', compute: () => (credits / gross) * 100, expected: 39, tolerance: 0.5 },
  { id: 'net-30k', text: 'Net IRPEF: €4,298.64', compute: () => net, expected: 4298.64 },
  { id: 'regional', text: 'Regional surcharge at 1.73%: €519.00', compute: () => regional, expected: 519 },
  { id: 'municipal', text: 'Municipal surcharge at 0.8%: €240.00', compute: () => municipal, expected: 240 },
  { id: 'total', text: 'Total: €5,057.64', compute: () => total, expected: 5057.64 },
  { id: 'net-avg', text: 'Net IRPEF equals 14.3% of taxable income', compute: () => (net / Y) * 100, expected: 14.3, tolerance: 0.05 },
  { id: 'total-avg', text: '16.9% including surcharges', compute: () => (total / Y) * 100, expected: 16.9, tolerance: 0.05 },

];

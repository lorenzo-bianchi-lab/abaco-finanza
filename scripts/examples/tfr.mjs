// Numeric examples in the "TFR (Italian Severance Pay)" term (src/content/terms/tfr.mdx).
// Rules (Civil Code art. 2120; Agenzia delle Entrate; INPS Circular 1/2018):
// - yearly accrual = annual pay / 13.5
// - on December 31, the balance excluding the year's accrual is revalued by 1.5% + 75% of the
//   increase in the ISTAT FOI consumer price index over the previous December
// - 17% substitute tax on the revaluation
// Hypothetical: constant gross pay of €30,000; FOI inflation of 2% every year.

const PAY = 30000;
const accrual = PAY / 13.5;
const rate = (infl) => 0.015 + 0.75 * infl;
const TAX = 0.17;

// Year-by-year balance, net of the substitute tax.
function run(years, infl) {
  const rows = [];
  let bal = 0;
  for (let y = 1; y <= years; y++) {
    const gross = bal * rate(infl);
    const tax = gross * TAX;
    bal = bal + gross - tax + accrual;
    rows.push({ y, gross, tax, net: gross - tax, bal });
  }
  return rows;
}
const t = run(3, 0.02);

export default [
  { id: 'accrual', text: 'Yearly accrual: €30,000 / 13.5 = €2,222.22', compute: () => accrual, expected: 2222.22 },
  { id: 'accrual-pct', text: 'Accrual ≈ 7.41% of pay', compute: () => (1 / 13.5) * 100, expected: 7.41 },
  { id: 'rate-2', text: 'Revaluation rate with 2% inflation: 1.5% + 1.5% = 3.0%', compute: () => rate(0.02) * 100, expected: 3 },
  { id: 'net-rate-2', text: 'Net of 17% tax: 3.0% × 0.83 = 2.49%', compute: () => rate(0.02) * (1 - TAX) * 100, expected: 2.49 },
  { id: 'y1-bal', text: 'End of year 1: €2,222.22 (no revaluation on the year’s own accrual)', compute: () => t[0].bal, expected: 2222.22 },
  { id: 'y2-gross', text: 'Year 2 revaluation: €2,222.22 × 3% = €66.67', compute: () => t[1].gross, expected: 66.67 },
  { id: 'y2-tax', text: 'Year 2 substitute tax: 17% of €66.67 = €11.33', compute: () => t[1].tax, expected: 11.33 },
  { id: 'y2-net', text: 'Year 2 net revaluation: €55.33', compute: () => t[1].net, expected: 55.33 },
  { id: 'y2-bal', text: 'End of year 2: €4,499.78', compute: () => t[1].bal, expected: 4499.78 },
  { id: 'y3-gross', text: 'Year 3 revaluation: €4,499.78 × 3% = €134.99', compute: () => t[2].gross, expected: 134.99 },
  { id: 'y3-tax', text: 'Year 3 substitute tax: €22.95', compute: () => t[2].tax, expected: 22.95 },
  { id: 'y3-net', text: 'Year 3 net revaluation: €112.04', compute: () => t[2].net, expected: 112.04 },
  { id: 'y3-bal', text: 'End of year 3: €6,834.04', compute: () => t[2].bal, expected: 6834.04 },
  // High inflation
  { id: 'rate-8', text: 'With 8% inflation: 1.5% + 6% = 7.5% gross', compute: () => rate(0.08) * 100, expected: 7.5 },
  { id: 'net-rate-8', text: 'With 8% inflation: about 6.2% net of tax, below inflation', compute: () => rate(0.08) * (1 - TAX) * 100, expected: 6.2, tolerance: 0.05 },
  { id: 'rate-0', text: 'With zero inflation: 1.5% (the fixed component)', compute: () => rate(0) * 100, expected: 1.5 },
  // Advance
  { id: 'advance', text: 'Advance of up to 70% on €20,000 of TFR: €14,000', compute: () => 20000 * 0.7, expected: 14000 },
];

// Numeric examples in the "Annual Percentage Rate (APR)" term (src/content/terms/apr.mdx).
// Hypothetical consumer loans in euros; fees and rates are illustrative. No taxes or insurance.

// Monthly internal rate of return m of a loan: amount actually received vs. equal monthly payments.
function monthlyIrr(received, payment, months) {
  let lo = 0;
  let hi = 0.1;
  for (let k = 0; k < 200; k++) {
    const m = (lo + hi) / 2;
    const pv = (payment * (1 - (1 + m) ** -months)) / m;
    if (pv > received) lo = m; else hi = m;
  }
  return (lo + hi) / 2;
}
const euAprc = (m) => ((1 + m) ** 12 - 1) * 100; // EU APRC: effective annual rate
const usApr = (m) => m * 12 * 100; // U.S. APR: unit-period rate × periods per year

// Example 1: €10,000 repaid in one payment after one year at 6% nominal; €200 fee paid at signing.
const ex1 = (10600 / (10000 - 200) - 1) * 100;

// Example 2: €10,000 over 36 months at 6% nominal (TAN); €300 arrangement fee, €2 per installment.
const P = 10000;
const i = 0.06 / 12;
const n = 36;
const A = (P * i) / (1 - (1 + i) ** -n);
const mNoFee = monthlyIrr(P, A, n);
const mFee = monthlyIrr(P - 300, A + 2, n);

export default [
  { id: 'ex1-repay', text: 'Repayment after one year: €10,000 × 1.06 = €10,600', compute: () => 10000 * 1.06, expected: 10600 },
  { id: 'ex1-net', text: 'Money actually available: €10,000 − €200 = €9,800', compute: () => 10000 - 200, expected: 9800 },
  { id: 'ex1-cost', text: 'Total cost of credit: €600 interest + €200 fee = €800', compute: () => 600 + 200, expected: 800 },
  { id: 'ex1-aprc', text: 'APRC: 10,600 / 9,800 − 1 = 8.16%', compute: () => ex1, expected: 8.16 },
  { id: 'ex2-installment', text: '€10,000, 36 months, 6% nominal: installment €304.22', compute: () => A, expected: 304.22 },
  { id: 'ex2-total', text: 'Total of installments: about €10,951.90', compute: () => A * n, expected: 10951.9 },
  { id: 'ex2-interest', text: 'Interest: about €951.90', compute: () => A * n - P, expected: 951.9 },
  { id: 'ex2-fees', text: 'Fees: €300 + 36 × €2 = €372', compute: () => 300 + 36 * 2, expected: 372 },
  { id: 'ex2-cost', text: 'Total cost of credit: about €1,323.90', compute: () => A * n - P + 372, expected: 1323.9 },
  { id: 'ex2-eff-nofee', text: 'Without fees, APRC = effective rate of 6% charged monthly: 6.17%', compute: () => euAprc(mNoFee), expected: 6.17 },
  { id: 'ex2-us-nofee', text: 'Without fees, U.S.-style APR: 6.00%', compute: () => usApr(mNoFee), expected: 6 },
  { id: 'ex2-aprc', text: 'With fees, EU APRC: about 8.84%', compute: () => euAprc(mFee), expected: 8.84 },
  { id: 'ex2-us', text: 'With fees, U.S.-style APR: about 8.50%', compute: () => usApr(mFee), expected: 8.5 },
  { id: 'ex2-monthly', text: 'Monthly rate implied by the cash flows: about 0.709%', compute: () => mFee * 100, expected: 0.709, tolerance: 0.0005 },
  { id: 'card-effective', text: '12% nominal annual rate charged monthly = 12.68% effective', compute: () => ((1 + 0.12 / 12) ** 12 - 1) * 100, expected: 12.68 },
  { id: 'deposit-apy', text: '3% nominal paid monthly on a deposit = 3.04% effective (APY)', compute: () => ((1 + 0.03 / 12) ** 12 - 1) * 100, expected: 3.04 },
];

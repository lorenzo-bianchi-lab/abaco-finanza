// Numeric examples in the "Mortgage" term (src/content/terms/mortgage.mdx).
// Hypothetical loan: €200,000 on a €250,000 home, fixed 3% nominal annual rate, 25 years,
// 300 monthly installments (French amortization, constant installment). No taxes or insurance.

const P = 200000;
const PRICE = 250000;
const r = 0.03;
const n = 300;
const i = r / 12;
const A = (P * i) / (1 - (1 + i) ** -n);
const balanceAfter = (k) => P * (1 + i) ** k - (A * ((1 + i) ** k - 1)) / i;

// APRC: monthly internal rate of return of the cash flows, annualized as (1 + m)^12 − 1 (EU convention).
function aprc(received, payment, months) {
  let lo = 0;
  let hi = 0.1;
  for (let k = 0; k < 200; k++) {
    const m = (lo + hi) / 2;
    const pv = payment * (1 - (1 + m) ** -months) / m;
    if (pv > received) lo = m; else hi = m;
  }
  const m = (lo + hi) / 2;
  return ((1 + m) ** 12 - 1) * 100;
}

export default [
  { id: 'ltv', text: 'Loan-to-value: €200,000 / €250,000 = 80%', compute: () => (P / PRICE) * 100, expected: 80 },
  { id: 'down', text: 'Down payment: €50,000', compute: () => PRICE - P, expected: 50000 },
  // Leverage: a 10% fall in the home's value vs. the €50,000 down payment (before any repayment).
  { id: 'leverage', text: 'A 10% fall in value (€25,000) wipes out half of the €50,000 equity', compute: () => (PRICE * 0.1) / (PRICE - P), expected: 0.5 },
  { id: 'monthly-rate', text: 'Monthly rate: 3% / 12 = 0.25%', compute: () => i * 100, expected: 0.25 },
  { id: 'installment', text: 'Constant monthly installment: €948.42', compute: () => A, expected: 948.42 },
  { id: 'first-interest', text: 'First installment, interest: €200,000 × 0.25% = €500.00', compute: () => P * i, expected: 500 },
  { id: 'first-principal', text: 'First installment, principal: €448.42', compute: () => A - P * i, expected: 448.42 },
  { id: 'last-interest', text: 'Last installment, interest: about €2.37', compute: () => balanceAfter(n - 1) * i, expected: 2.37 },
  { id: 'last-principal', text: 'Last installment, principal: about €946.06', compute: () => A - balanceAfter(n - 1) * i, expected: 946.06 },
  { id: 'paid-10y', text: 'Paid in the first 10 years: about €113,811', compute: () => A * 120, expected: 113811, tolerance: 0.5 },
  { id: 'balance-10y', text: 'Debt left after 10 years (120 installments): about €137,337', compute: () => balanceAfter(120), expected: 137337, tolerance: 0.5 },
  { id: 'principal-10y', text: 'Principal repaid in the first 10 years: about €62,663', compute: () => P - balanceAfter(120), expected: 62663, tolerance: 0.5 },
  { id: 'interest-10y', text: 'Interest paid in the first 10 years: about €51,148', compute: () => A * 120 - (P - balanceAfter(120)), expected: 51148, tolerance: 0.5 },
  { id: 'interest-share-10y', text: 'Interest is about 45% of what is paid in the first 10 years', compute: () => ((A * 120 - (P - balanceAfter(120))) / (A * 120)) * 100, expected: 45, tolerance: 0.5 },
  { id: 'total-paid', text: 'Total of 300 installments: about €284,527', compute: () => A * n, expected: 284527, tolerance: 0.5 },
  { id: 'total-interest', text: 'Total interest: about €84,527', compute: () => A * n - P, expected: 84527, tolerance: 0.5 },
  { id: 'balance-zero', text: 'Debt fully repaid after 300 installments', compute: () => Math.abs(balanceAfter(n)), expected: 0, tolerance: 0.01 },
  { id: 'aprc-nofee', text: 'APRC with no fees: 3.04% (monthly compounding of a 3% nominal rate)', compute: () => aprc(P, A, n), expected: 3.04 },
  { id: 'aprc-fees', text: 'APRC with €3,000 of upfront fees and €3 per installment: about 3.21%', compute: () => aprc(P - 3000, A + 3, n), expected: 3.21 },
];

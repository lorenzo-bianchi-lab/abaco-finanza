// Numeric examples in the "Amortization Schedule" term (src/content/terms/amortization-schedule.mdx).
// Hypothetical figures, fixed rates, no fees, taxes or insurance.
// (1) A €10,000 loan at 5% a year repaid in five annual installments, French vs. Italian method.
// (2) The €200,000, 3%, 25-year monthly mortgage used in the "Mortgage" term and the mortgage calculator.
const pay = (P, i, n) => (P * i) / (1 - (1 + i) ** -n);

// (1) Short loan
const P = 10000;
const R = 0.05;
const N = 5;
const A = pay(P, R, N);
const french = [];
{
  let b = P;
  for (let k = 1; k <= N; k++) {
    const interest = b * R;
    const principal = A - interest;
    b -= principal;
    french.push({ interest, principal, balance: b });
  }
}
const italian = [];
{
  let b = P;
  for (let k = 1; k <= N; k++) {
    const interest = b * R;
    const principal = P / N;
    b -= principal;
    italian.push({ installment: principal + interest, interest, balance: b });
  }
}
const sum = (arr, key) => arr.reduce((s, x) => s + x[key], 0);

// (2) Mortgage
const L = 200000;
const i = 0.03 / 12;
const M = pay(L, i, 300);
const balanceAfter = (k) => L * (1 + i) ** k - M * (((1 + i) ** k - 1) / i);
const B60 = balanceAfter(60);
const remainingInterest = M * 240 - B60;
const B2 = B60 - 20000;
const M2 = pay(B2, i, 240);
const optionB = (() => {
  let b = B2;
  let months = 0;
  let paid = 0;
  while (b > 1e-6) {
    months++;
    const due = b * (1 + i);
    const p = Math.min(M, due);
    b = due - p;
    paid += p;
  }
  return { months, interest: paid - B2 };
})();
const year1Interest = (() => {
  let b = L;
  let s = 0;
  for (let k = 0; k < 12; k++) {
    const int = b * i;
    s += int;
    b -= M - int;
  }
  return s;
})();
const itPrincipal = L / 300;
const itInterestTotal = i * itPrincipal * ((300 * 301) / 2);

export default [
  // French table
  { id: 'fr-installment', text: 'French installment: €2,309.75', compute: () => A, expected: 2309.75 },
  { id: 'fr-y1-int', text: 'Year 1 interest: €500.00', compute: () => french[0].interest, expected: 500 },
  { id: 'fr-y1-pr', text: 'Year 1 principal: €1,809.75', compute: () => french[0].principal, expected: 1809.75 },
  { id: 'fr-y1-bal', text: 'Balance after year 1: €8,190.25', compute: () => french[0].balance, expected: 8190.25 },
  { id: 'fr-y2-int', text: 'Year 2 interest: €409.51', compute: () => french[1].interest, expected: 409.51 },
  { id: 'fr-y2-pr', text: 'Year 2 principal: €1,900.24', compute: () => french[1].principal, expected: 1900.24 },
  { id: 'fr-y2-bal', text: 'Balance after year 2: €6,290.02', compute: () => french[1].balance, expected: 6290.02 },
  { id: 'fr-y3-int', text: 'Year 3 interest: €314.50', compute: () => french[2].interest, expected: 314.5 },
  { id: 'fr-y3-pr', text: 'Year 3 principal: €1,995.25', compute: () => french[2].principal, expected: 1995.25 },
  { id: 'fr-y3-bal', text: 'Balance after year 3: €4,294.77', compute: () => french[2].balance, expected: 4294.77 },
  { id: 'fr-y4-int', text: 'Year 4 interest: €214.74', compute: () => french[3].interest, expected: 214.74 },
  { id: 'fr-y4-pr', text: 'Year 4 principal: €2,095.01', compute: () => french[3].principal, expected: 2095.01 },
  { id: 'fr-y4-bal', text: 'Balance after year 4: €2,199.76', compute: () => french[3].balance, expected: 2199.76 },
  { id: 'fr-y5-int', text: 'Year 5 interest: €109.99', compute: () => french[4].interest, expected: 109.99 },
  { id: 'fr-y5-pr', text: 'Year 5 principal: €2,199.76', compute: () => french[4].principal, expected: 2199.76 },
  { id: 'fr-y5-bal', text: 'Balance after year 5: €0.00', compute: () => french[4].balance, expected: 0 },
  { id: 'fr-total-int', text: 'French total interest: €1,548.74', compute: () => sum(french, 'interest'), expected: 1548.74 },
  { id: 'fr-total-paid', text: 'French total paid: €11,548.74', compute: () => A * N, expected: 11548.74 },
  // Italian table
  { id: 'it-principal', text: 'Italian principal per installment: €10,000 / 5 = €2,000', compute: () => P / N, expected: 2000 },
  { id: 'it-y1', text: 'Italian year 1: €2,000 + €500 = €2,500', compute: () => italian[0].installment, expected: 2500 },
  { id: 'it-y2', text: 'Italian year 2: €2,000 + €400 = €2,400', compute: () => italian[1].installment, expected: 2400 },
  { id: 'it-y3', text: 'Italian year 3: €2,000 + €300 = €2,300', compute: () => italian[2].installment, expected: 2300 },
  { id: 'it-y4', text: 'Italian year 4: €2,000 + €200 = €2,200', compute: () => italian[3].installment, expected: 2200 },
  { id: 'it-y5', text: 'Italian year 5: €2,000 + €100 = €2,100', compute: () => italian[4].installment, expected: 2100 },
  { id: 'it-y3-bal', text: 'Italian balance after year 3: €4,000', compute: () => italian[2].balance, expected: 4000 },
  { id: 'it-total-int', text: 'Italian total interest: €1,500.00', compute: () => sum(italian, 'interest'), expected: 1500 },
  { id: 'it-saving', text: 'Italian method saves €48.74 of interest', compute: () => sum(french, 'interest') - sum(italian, 'interest'), expected: 48.74 },
  { id: 'it-first-gap', text: 'First Italian installment is €190.25 higher', compute: () => italian[0].installment - A, expected: 190.25 },
  // Mortgage, French vs. Italian
  { id: 'm-installment', text: '€200,000 at 3% over 25 years: €948.42 a month', compute: () => M, expected: 948.42 },
  { id: 'm-first-int', text: 'First installment: €500.00 interest', compute: () => L * i, expected: 500 },
  { id: 'm-first-pr', text: 'First installment: €448.42 principal', compute: () => M - L * i, expected: 448.42 },
  { id: 'm-total-int', text: 'Total interest, French: €84,526.79', compute: () => M * 300 - L, expected: 84526.79 },
  { id: 'm-year1-int', text: 'Interest paid in year 1: €5,925.39', compute: () => year1Interest, expected: 5925.39 },
  { id: 'm-year1-share', text: 'Interest is about 52% of year 1 payments', compute: () => (year1Interest / (12 * M)) * 100, expected: 52, tolerance: 0.5 },
  { id: 'm-it-principal', text: 'Italian principal per month: €666.67', compute: () => itPrincipal, expected: 666.67 },
  { id: 'm-it-first', text: 'Italian first installment: €1,166.67', compute: () => itPrincipal + L * i, expected: 1166.67 },
  { id: 'm-it-last', text: 'Italian last installment: €668.33', compute: () => itPrincipal + itPrincipal * i, expected: 668.33 },
  { id: 'm-it-total-int', text: 'Italian total interest: €75,250.00', compute: () => itInterestTotal, expected: 75250 },
  { id: 'm-it-saving', text: 'Italian method: €9,276.79 less interest', compute: () => M * 300 - L - itInterestTotal, expected: 9276.79 },
  { id: 'm-it-first-gap', text: 'Italian first installment about €218 higher', compute: () => itPrincipal + L * i - M, expected: 218, tolerance: 0.5 },
  // Prepayment
  { id: 'pp-balance-60', text: 'Balance after 60 installments: €171,010.95', compute: () => B60, expected: 171010.95 },
  { id: 'pp-remaining-int', text: 'Interest still due without prepayment: €56,610.48', compute: () => remainingInterest, expected: 56610.48 },
  { id: 'pp-new-balance', text: 'Balance after a €20,000 prepayment: €151,010.95', compute: () => B2, expected: 151010.95 },
  { id: 'pp-a-installment', text: 'Same term: new installment €837.50', compute: () => M2, expected: 837.5 },
  { id: 'pp-a-cut', text: 'Same term: installment €110.92 lower', compute: () => M - M2, expected: 110.92 },
  { id: 'pp-a-saved', text: 'Same term: about €6,621 of interest saved', compute: () => remainingInterest - (M2 * 240 - B2), expected: 6621, tolerance: 0.5 },
  { id: 'pp-b-months', text: 'Same installment: 204 installments instead of 240', compute: () => optionB.months, expected: 204 },
  { id: 'pp-b-shorter', text: 'Same installment: 36 installments (three years) fewer', compute: () => 240 - optionB.months, expected: 36 },
  { id: 'pp-b-saved', text: 'Same installment: about €14,815 of interest saved', compute: () => remainingInterest - optionB.interest, expected: 14815, tolerance: 0.5 },
];

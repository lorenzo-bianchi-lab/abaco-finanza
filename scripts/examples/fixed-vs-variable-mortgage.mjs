// Numeric examples in the guide "Fixed-Rate vs. Variable-Rate Mortgages"
// (src/content/guides/fixed-vs-variable-mortgage.mdx).
// Hypothetical loan: €200,000, 25 years, 300 monthly installments, French amortization.
// Hypothetical rates (not market quotes): variable = Euribor 2.00% + spread 1.00%;
// fixed = swap rate 2.50% + spread 1.20%. Simplification: the variable rate changes once,
// after 5 years (60 installments), and then stays at the new level. No fees, taxes or insurance.

const P = 200000;
const n = 300;
const pmt = (bal, rate, months) => {
  const i = rate / 12;
  return (bal * i) / (1 - (1 + i) ** -months);
};
const balanceAfter = (bal, rate, months, k) => {
  const i = rate / 12;
  const A = pmt(bal, rate, months);
  return bal * (1 + i) ** k - (A * ((1 + i) ** k - 1)) / i;
};

const varStart = 0.02 + 0.01;
const fixedRate = 0.025 + 0.012;
const Av = pmt(P, varStart, n);
const Af = pmt(P, fixedRate, n);
const b60 = balanceAfter(P, varStart, n, 60);
const after = (euribor, cap = Infinity) => pmt(b60, Math.min(euribor + 0.01, cap), 240);
const totalInterest = (newPayment) => 60 * Av + 240 * newPayment - P;
// Differences in the text are taken between installments as displayed (rounded to the cent).
const r2 = (x) => Math.round(x * 100) / 100;

export default [
  { id: 'var-rate', text: 'Variable rate: 2.00% + 1.00% = 3.00%', compute: () => varStart * 100, expected: 3 },
  { id: 'fixed-rate', text: 'Fixed rate: 2.50% + 1.20% = 3.70%', compute: () => fixedRate * 100, expected: 3.7 },
  { id: 'var-pay', text: 'Initial variable installment: €948.42', compute: () => Av, expected: 948.42 },
  { id: 'fixed-pay', text: 'Fixed installment for 25 years: €1,022.83', compute: () => Af, expected: 1022.83 },
  { id: 'gap', text: 'Initial gap: €74.41 a month', compute: () => r2(Af) - r2(Av), expected: 74.41 },
  { id: 'gap-60', text: 'Gap over the first 5 years: about €4,465', compute: () => (r2(Af) - r2(Av)) * 60, expected: 4465, tolerance: 0.5 },
  { id: 'balance-5y', text: 'Variable loan, debt left after 5 years: about €171,011', compute: () => b60, expected: 171011, tolerance: 0.5 },
  { id: 'up', text: 'Euribor to 4.00% (rate 5.00%): €1,128.60', compute: () => after(0.04), expected: 1128.6 },
  { id: 'up-diff', text: '... that is €180.18 more than before', compute: () => r2(after(0.04)) - r2(Av), expected: 180.18 },
  { id: 'up-pct', text: '... an increase of 19.0%', compute: () => ((after(0.04) - Av) / Av) * 100, expected: 19, tolerance: 0.05 },
  { id: 'same', text: 'Euribor unchanged at 2.00%: €948.42', compute: () => after(0.02), expected: 948.42 },
  { id: 'down', text: 'Euribor to 0.50% (rate 1.50%): €825.21', compute: () => after(0.005), expected: 825.21 },
  { id: 'down-diff', text: '... that is €123.21 less than before', compute: () => r2(Av) - r2(after(0.005)), expected: 123.21 },
  { id: 'cap', text: 'With a 4.50% cap and Euribor at 4.00%: €1,081.90', compute: () => after(0.04, 0.045), expected: 1081.9 },
  // Total interest over 25 years
  { id: 'ti-fixed', text: 'Total interest, fixed: about €106,848', compute: () => Af * n - P, expected: 106848, tolerance: 0.5 },
  { id: 'ti-up', text: 'Total interest, Euribor up: about €127,769', compute: () => totalInterest(after(0.04)), expected: 127769, tolerance: 0.5 },
  { id: 'ti-same', text: 'Total interest, Euribor unchanged: about €84,527', compute: () => totalInterest(after(0.02)), expected: 84527, tolerance: 0.5 },
  { id: 'ti-down', text: 'Total interest, Euribor down: about €54,955', compute: () => totalInterest(after(0.005)), expected: 54955, tolerance: 0.5 },
  { id: 'ti-cap', text: 'Total interest, Euribor up with 4.50% cap: about €116,561', compute: () => totalInterest(after(0.04, 0.045)), expected: 116561, tolerance: 0.5 },
];

// Numeric examples in the guide "TFR: Keep It With Your Employer or Move It to a Pension Fund?"
// (src/content/guides/tfr-employer-or-pension-fund.mdx).
// Rules (as of December 2026; see the article's sources and fact-check notes):
// - TFR accrual = annual pay / 13.5 (Civil Code art. 2120)
// - revaluation on December 31 of the balance excluding the year's accrual: 1.5% + 75% of FOI inflation,
//   minus a 17% substitute tax
// - separate taxation at payout (TUIR art. 19): reference income = TFR net of taxed revaluations,
//   divided by years and multiplied by 12; 2026 first IRPEF bracket 23% up to €28,000
// - pension fund benefits: 15% minus 0.30 points per year of membership beyond the 15th (max 6 points),
//   on the part not already taxed (returns are taxed inside the fund)
// Hypothetical: constant pay of €30,000, inflation 2%, 25 years, end-of-year payments, constant net fund returns.

const PAY = 30000;
const YEARS = 25;
const ACCRUAL = PAY / 13.5;
const INFLATION = 0.02;
const REVAL = 0.015 + 0.75 * INFLATION;
const REVAL_NET = REVAL * (1 - 0.17);

// Employer route
let employerBalance = 0;
for (let y = 1; y <= YEARS; y++) employerBalance = employerBalance * (1 + REVAL_NET) + ACCRUAL;
const accruals = ACCRUAL * YEARS;
const referenceIncome = (accruals / YEARS) * 12;
const firstBracketRate = referenceIncome <= 28000 ? 0.23 : NaN;
const employerTax = accruals * firstBracketRate;
const employerNet = employerBalance - employerTax;

// Fund route
const fv = (payment, r, n) => (r === 0 ? payment * n : payment * (((1 + r) ** n - 1) / r));
const payoutRate = (15 - 0.3 * Math.min(Math.max(YEARS - 15, 0), 20)) / 100;
const fundTax = accruals * payoutRate;
const fundNet = (r) => fv(ACCRUAL, r, YEARS) - fundTax;

// Break-even net return
let lo = 0;
let hi = 0.1;
for (let i = 0; i < 200; i++) {
  const mid = (lo + hi) / 2;
  if (fundNet(mid) > employerNet) hi = mid;
  else lo = mid;
}

// Employer contribution variant at 2.5%
const employerContribution = fv(450, 0.025, YEARS);
const ownContribution = fv(300, 0.025, YEARS);

export default [
  { id: 'accrual', text: 'Accrual: €30,000 / 13.5 = €2,222.22 a year', compute: () => ACCRUAL, expected: 2222.22 },
  { id: 'accruals-total', text: '25 years of accruals: €55,555.56', compute: () => accruals, expected: 55555.56 },
  { id: 'reval', text: 'Revaluation rate: 1.5% + 0.75 × 2% = 3.0%', compute: () => REVAL * 100, expected: 3 },
  { id: 'reval-net', text: 'After the 17% tax: 2.49%', compute: () => REVAL_NET * 100, expected: 2.49 },
  { id: 'ref-income', text: 'Notional yearly income for the separate tax: €26,666.67', compute: () => referenceIncome, expected: 26666.67 },
  { id: 'emp-balance', text: 'Employer route, balance before payout tax: €75,807.90', compute: () => employerBalance, expected: 75807.9 },
  { id: 'emp-tax', text: 'Separate tax at 23% on €55,555.56: €12,777.78', compute: () => employerTax, expected: 12777.78 },
  { id: 'emp-net', text: 'Employer route, net amount: €63,030.13', compute: () => employerNet, expected: 63030.13 },
  { id: 'payout-rate', text: 'Fund payout rate after 25 years: 15 − 0.30 × 10 = 12%', compute: () => payoutRate * 100, expected: 12 },
  { id: 'fund-tax', text: 'Fund payout tax: 12% of €55,555.56 = €6,666.67', compute: () => fundTax, expected: 6666.67 },
  { id: 'fund-1-bal', text: 'Fund at 1%: balance €62,762.67', compute: () => fv(ACCRUAL, 0.01, YEARS), expected: 62762.67 },
  { id: 'fund-25-bal', text: 'Fund at 2.5%: balance €75,906.14', compute: () => fv(ACCRUAL, 0.025, YEARS), expected: 75906.14 },
  { id: 'fund-4-bal', text: 'Fund at 4%: balance €92,546.46', compute: () => fv(ACCRUAL, 0.04, YEARS), expected: 92546.46 },
  { id: 'fund-1-net', text: 'Fund at 1%: net €56,096.00', compute: () => fundNet(0.01), expected: 56096.0 },
  { id: 'fund-25-net', text: 'Fund at 2.5%: net €69,239.48', compute: () => fundNet(0.025), expected: 69239.48 },
  { id: 'fund-4-net', text: 'Fund at 4%: net €85,879.80', compute: () => fundNet(0.04), expected: 85879.8 },
  { id: 'diff-1', text: 'Fund at 1% vs employer: −€6,934.13', compute: () => fundNet(0.01) - employerNet, expected: -6934.13 },
  { id: 'diff-25', text: 'Fund at 2.5% vs employer: +€6,209.35', compute: () => fundNet(0.025) - employerNet, expected: 6209.35 },
  { id: 'diff-4', text: 'Fund at 4% vs employer: +€22,849.67', compute: () => fundNet(0.04) - employerNet, expected: 22849.67 },
  { id: 'break-even', text: 'Break-even net fund return: about 1.8% a year', compute: () => lo * 100, expected: 1.8, tolerance: 0.05 },
  { id: 'tax-gap', text: 'Lower payout tax worth €6,111.11', compute: () => employerTax - fundTax, expected: 6111.11 },
  // Employer contribution variant
  { id: 'emp-contrib-paid', text: 'Employer contributions: €450 × 25 = €11,250', compute: () => 450 * YEARS, expected: 11250 },
  { id: 'emp-contrib-fv', text: '... grow to about €15,371 at 2.5%', compute: () => employerContribution, expected: 15371, tolerance: 0.5 },
  { id: 'emp-contrib-net', text: '... about €13,526 after the 12% payout tax', compute: () => employerContribution * (1 - payoutRate), expected: 13526, tolerance: 0.5 },
  { id: 'own-contrib-paid', text: 'Own contributions: €300 × 25 = €7,500', compute: () => 300 * YEARS, expected: 7500 },
  { id: 'own-contrib-fv', text: '... grow to about €10,247 at 2.5%', compute: () => ownContribution, expected: 10247, tolerance: 0.5 },
  { id: 'own-contrib-net', text: '... about €9,018 after tax', compute: () => ownContribution * (1 - payoutRate), expected: 9018, tolerance: 0.5 },
  { id: 'deduction-saving', text: 'Deducting €300 at 23% saves €69 a year', compute: () => 300 * 0.23, expected: 69 },
  { id: 'own-net-cost', text: '... so it costs €231 of take-home pay', compute: () => 300 * (1 - 0.23), expected: 231 },
];

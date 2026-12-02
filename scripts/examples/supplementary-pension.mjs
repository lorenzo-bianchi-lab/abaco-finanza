// Numeric examples in the "Supplementary Pension" term (src/content/terms/supplementary-pension.mdx).
// Paolo is fictional; the 1% employee and 1.5% employer contribution rates are hypothetical.
// Legal values (as of December 2, 2026): TFR accrual = pay / 13.5 (Civil Code art. 2120);
// deduction cap €5,300 from tax year 2026 (Legislative Decree 252/2005, art. 8(4)); benefit
// withholding 15% minus 0.30 points per year beyond the 15th, at most 6 points (COVIP);
// lump sum up to 50% (art. 11(3)). Marginal IRPEF rate assumed at 33%.
const PAY = 36000;
const tfr = PAY / 13.5;
const own = PAY * 0.01;
const employer = PAY * 0.015;
const yearly = tfr + own + employer;
const CAP = 5300;
const benefitRate = (years) => 15 - 0.3 * Math.min(Math.max(years - 15, 0), 20);

// Contributions paid at the end of each year, constant 3% net return.
const fvEnd = (payment, rate, years) => payment * ((1 + rate) ** years - 1) / rate;
const balance30 = fvEnd(yearly, 0.03, 30);

export default [
  { id: 'rate-25', text: 'Withholding after 25 years: 15 − 0.30 × 10 = 12%', compute: () => benefitRate(25), expected: 12 },
  { id: 'rate-35', text: 'Withholding after 35 years: 9% (minimum)', compute: () => benefitRate(35), expected: 9 },
  { id: 'rate-40', text: 'Withholding after 40 years still 9% (at most 20 extra years counted)', compute: () => benefitRate(40), expected: 9 },
  { id: 'rate-30', text: 'Withholding after 30 years of membership: 10.5%', compute: () => benefitRate(30), expected: 10.5 },
  { id: 'tfr', text: 'TFR: €36,000 / 13.5 = €2,666.67', compute: () => tfr, expected: 2666.67 },
  { id: 'own', text: 'Paolo’s contribution: 1% of €36,000 = €360.00', compute: () => own, expected: 360 },
  { id: 'employer', text: 'Employer’s contribution: 1.5% of €36,000 = €540.00', compute: () => employer, expected: 540 },
  { id: 'yearly', text: 'Total paid into the account: €3,566.67', compute: () => yearly, expected: 3566.67 },
  { id: 'deductible', text: 'Deductible contributions: €360 + €540 = €900', compute: () => own + employer, expected: 900 },
  { id: 'room', text: 'Room left under the €5,300 cap: €4,400', compute: () => CAP - (own + employer), expected: 4400 },
  { id: 'saving', text: 'IRPEF saved on €360 at 33%: €118.80', compute: () => own * 0.33, expected: 118.8 },
  { id: 'net-cost', text: 'Net cost of Paolo’s contribution: €241.20', compute: () => own * (1 - 0.33), expected: 241.2 },
  { id: 'paid-30', text: '30 years of €3,566.67: €107,000 in total', compute: () => yearly * 30, expected: 107000 },
  { id: 'balance-30', text: 'Balance after 30 years at 3%, end-of-year payments: about €169,700', compute: () => balance30, expected: 169700, tolerance: 50 },
  { id: 'lump-sum', text: 'Maximum lump sum (50%): about €84,800', compute: () => balance30 * 0.5, expected: 84800, tolerance: 50 },
];

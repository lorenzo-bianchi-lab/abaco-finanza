// Numeric checks for the guide "How Pension Funds Work in Italy".
// Legal values (verified on Normattiva, November 28, 2026):
// - deduction cap €5,300 from tax year 2026 (Legislative Decree 252/2005, art. 8(4), as amended by Law 199/2025)
// - IRPEF brackets from 2026: 23% up to €28,000; 33% €28,000–50,000; 43% above €50,000 (TUIR art. 11)
// - benefit withholding: 15% minus 0.30 points per year beyond the 15th, max 6 points (art. 11(6))
// - installment payouts: 20% minus 0.25 points per year beyond the 15th, max 5 points (art. 11(6-ter))
// - TFR yearly accrual = annual pay / 13.5 (Civil Code art. 2120)

const cap = 5300;
const saving = (amount, rate) => amount * rate;

// Saving when a €5,300 deduction straddles the 33%/23% bracket threshold (taxable income €30,000).
const straddle = (income, deduction) => {
  const above = Math.min(deduction, Math.max(0, income - 28000));
  const below = deduction - above;
  return above * 0.33 + below * 0.23;
};

const benefitRate = (years) => 15 - 0.3 * Math.min(Math.max(0, years - 15), 20);
const installmentRate = (years) => 20 - 0.25 * Math.min(Math.max(0, years - 15), 20);

// Cost example: €2,000 paid at the start of each year for 30 years.
const fv = (payment, rate, years) => payment * ((Math.pow(1 + rate, years) - 1) / rate) * (1 + rate);
const low = fv(2000, 0.03, 30);
const high = fv(2000, 0.02, 30);

export default [
  { id: 'tfr-accrual', text: 'TFR accrual on €30,000 of pay: 30,000 / 13.5 = €2,222.22', compute: () => 30000 / 13.5, expected: 2222.22 },
  { id: 'tfr-pct', text: 'TFR accrual ≈ 7.4% of pay (1 / 13.5)', compute: () => (1 / 13.5) * 100, expected: 7.4, tolerance: 0.05 },
  { id: 'cap-increase', text: 'Cap raised from €5,164.57 to €5,300 (+€135.43)', compute: () => cap - 5164.57, expected: 135.43 },
  { id: 's-2000-23', text: '€2,000 at 23% = €460', compute: () => saving(2000, 0.23), expected: 460 },
  { id: 's-2000-33', text: '€2,000 at 33% = €660', compute: () => saving(2000, 0.33), expected: 660 },
  { id: 's-2000-43', text: '€2,000 at 43% = €860', compute: () => saving(2000, 0.43), expected: 860 },
  { id: 's-5300-23', text: '€5,300 at 23% = €1,219', compute: () => saving(cap, 0.23), expected: 1219 },
  { id: 's-5300-33', text: '€5,300 at 33% = €1,749', compute: () => saving(cap, 0.33), expected: 1749 },
  { id: 's-5300-43', text: '€5,300 at 43% = €2,279', compute: () => saving(cap, 0.43), expected: 2279 },
  { id: 'straddle-above', text: 'Income €30,000: €2,000 of the deduction falls in the 33% bracket', compute: () => 30000 - 28000, expected: 2000 },
  { id: 'straddle-below', text: '... and €3,300 in the 23% bracket', compute: () => cap - (30000 - 28000), expected: 3300 },
  { id: 'straddle-saving', text: '€2,000 × 33% + €3,300 × 23% = €1,419', compute: () => straddle(30000, cap), expected: 1419 },
  { id: 'benefit-15', text: 'Benefit withholding with 15 years or less: 15%', compute: () => benefitRate(15), expected: 15 },
  { id: 'benefit-25', text: 'Benefit withholding after 25 years: 12%', compute: () => benefitRate(25), expected: 12 },
  { id: 'benefit-35', text: 'Benefit withholding after 35 years: 9% (minimum)', compute: () => benefitRate(35), expected: 9 },
  { id: 'benefit-40', text: 'Benefit withholding cannot fall below 9%', compute: () => benefitRate(40), expected: 9 },
  { id: 'install-35', text: 'Installment payouts after 35 years: 15% (minimum)', compute: () => installmentRate(35), expected: 15 },
  { id: 'paid-in', text: '€2,000 a year for 30 years = €60,000 paid in', compute: () => 2000 * 30, expected: 60000 },
  { id: 'fv-3', text: 'Final balance at 3% net: about €98,005', compute: () => low, expected: 98005, tolerance: 0.5 },
  { id: 'fv-2', text: 'Final balance at 2% net: about €82,759', compute: () => high, expected: 82759, tolerance: 0.5 },
  { id: 'fv-diff', text: 'Difference: about €15,246', compute: () => low - high, expected: 15246, tolerance: 0.5 },
  { id: 'fv-pct', text: 'Difference: roughly 15.6% less', compute: () => ((low - high) / low) * 100, expected: 15.6, tolerance: 0.05 },
];

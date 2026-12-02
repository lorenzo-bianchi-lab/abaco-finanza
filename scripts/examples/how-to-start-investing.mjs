// Numerical checks for the guide "How to Start Investing: A Beginner's Guide".
// Hypothetical figures: constant returns, costs subtracted from the gross return, no taxes.
// Savings plan: €2,400 a year added at the end of each year for 30 years (ordinary annuity).
const annual = 2400;
const years = 30;
const fv = (rate) => (annual * ((1 + rate) ** years - 1)) / rate;
const saverA = fv(0.05 - 0.003);
const saverB = fv(0.05 - 0.018);

export default [
  { id: 'debt-cost', text: '€3,000 at 15% costs €450 a year in interest', compute: () => 3000 * 0.15, expected: 450 },
  { id: 'invest-gain', text: '€3,000 at a hypothetical 5% earns €150 a year', compute: () => 3000 * 0.05, expected: 150 },
  { id: 'drop-value', text: '€20,000 portfolio down 25% = €15,000', compute: () => 20000 * 0.75, expected: 15000 },
  { id: 'drop-loss', text: 'Paper loss of €5,000', compute: () => 20000 - 20000 * 0.75, expected: 5000 },
  { id: 'monthly', text: '€200 a month = €2,400 a year', compute: () => 200 * 12, expected: 2400 },
  { id: 'contributed', text: '€2,400 × 30 years = €72,000 contributed', compute: () => annual * years, expected: 72000 },
  { id: 'net-a', text: 'Saver A: 5% − 0.3% = 4.7% net', compute: () => 5 - 0.3, expected: 4.7 },
  { id: 'net-b', text: 'Saver B: 5% − 1.8% = 3.2% net', compute: () => 5 - 1.8, expected: 3.2 },
  { id: 'final-a', text: 'Saver A ends with about €151,478', compute: () => saverA, expected: 151478, tolerance: 0.5 },
  { id: 'final-b', text: 'Saver B ends with about €117,953', compute: () => saverB, expected: 117953, tolerance: 0.5 },
  { id: 'gap', text: 'Difference: about €33,524', compute: () => saverA - saverB, expected: 33524, tolerance: 0.5 },
  { id: 'gap-pct', text: 'Roughly 22% of Saver A’s final amount', compute: () => ((saverA - saverB) / saverA) * 100, expected: 22, tolerance: 0.5 },
  { id: 'extra-costs', text: '1.8% − 0.3% = 1.5 percentage points of extra costs', compute: () => 1.8 - 0.3, expected: 1.5 },
  { id: 'takeaway-fifth', text: 'Key takeaway: costs reduce the final value by more than a fifth (> 20%)', compute: () => (((saverA - saverB) / saverA) * 100 > 20 ? 1 : 0), expected: 1 },
];

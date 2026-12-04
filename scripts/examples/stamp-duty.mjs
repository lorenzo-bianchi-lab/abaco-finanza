// Numeric examples in the "Stamp Duty on Financial Assets" term (src/content/terms/stamp-duty.mdx).
// Hypothetical balances; rates as of December 2026: 0.2% a year on financial products and
// crypto-assets (stamp duty, IVAFE, tax on crypto-assets), 0.4% IVAFE in privileged tax regimes,
// €34.20 a year on current accounts of individuals, €118 for non-individuals, €14,000 cap for
// non-individuals on financial products.
const RATE = 0.002;
const quarterly = [58000, 61000, 57000, 64000];
const quarterDuty = (v) => (v * RATE) / 4;

export default [
  // Formula: annual statement
  { id: 'annual-60k', text: '€60,000 × 0.2% = €120 a year', compute: () => 60000 * RATE, expected: 120 },
  // Quarterly statements
  { id: 'q1', text: 'Q1: €58,000 × 0.2% ÷ 4 = €29.00', compute: () => quarterDuty(quarterly[0]), expected: 29 },
  { id: 'q2', text: 'Q2: €61,000 × 0.2% ÷ 4 = €30.50', compute: () => quarterDuty(quarterly[1]), expected: 30.5 },
  { id: 'q3', text: 'Q3: €57,000 × 0.2% ÷ 4 = €28.50', compute: () => quarterDuty(quarterly[2]), expected: 28.5 },
  { id: 'q4', text: 'Q4: €64,000 × 0.2% ÷ 4 = €32.00', compute: () => quarterDuty(quarterly[3]), expected: 32 },
  { id: 'q-total', text: 'Year total: €120.00', compute: () => quarterly.reduce((s, v) => s + quarterDuty(v), 0), expected: 120 },
  { id: 'q-average', text: 'Average quarterly value: €60,000', compute: () => quarterly.reduce((s, v) => s + v, 0) / 4, expected: 60000 },
  // Share of the return
  { id: 'return-3pct', text: 'A 3% return on €60,000 = €1,800', compute: () => 60000 * 0.03, expected: 1800 },
  { id: 'duty-share-return', text: '€120 is about 6.7% of a €1,800 return', compute: () => (120 / 1800) * 100, expected: 6.7, tolerance: 0.05 },
  // Current account
  { id: 'ca-quarter', text: '€34.20 a year = €8.55 per quarterly statement', compute: () => 34.2 / 4, expected: 8.55 },
  { id: 'ca-total', text: 'Securities account plus current account: €120 + €34.20 = €154.20', compute: () => 120 + 34.2, expected: 154.2 },
  // Non-individuals
  { id: 'company-uncapped', text: 'Company portfolio of €10 million × 0.2% = €20,000 before the cap', compute: () => 10_000_000 * RATE, expected: 20000 },
  { id: 'company-capped', text: 'Capped at €14,000', compute: () => Math.min(10_000_000 * RATE, 14000), expected: 14000 },
  { id: 'company-cap-threshold', text: 'The cap bites above €7 million of financial products', compute: () => 14000 / RATE, expected: 7_000_000 },
  { id: 'company-account-increase', text: 'Company current account: €118 instead of €100, +€18', compute: () => 118 - 100, expected: 18 },
  // Crypto-assets
  { id: 'crypto-5k', text: '€5,000 of crypto-assets × 0.2% = €10', compute: () => 5000 * RATE, expected: 10 },
  // IVAFE (value at the end of the year: €64,000)
  { id: 'ivafe-64k', text: 'IVAFE on a year-end value of €64,000: €128', compute: () => quarterly[3] * RATE, expected: 128 },
  { id: 'ivafe-64k-privileged', text: 'IVAFE at 0.4% in a privileged tax regime: €256', compute: () => quarterly[3] * 0.004, expected: 256 },
];

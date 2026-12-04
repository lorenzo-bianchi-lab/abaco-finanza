// Numeric examples in the "ECB Key Interest Rates" term (src/content/terms/ecb-key-interest-rates.mdx).
// Rates from the ECB key rates table (checked December 4, 2026). Bank example: fictional banks,
// €200 million, interest expressed per year (simple interest, no day-count convention).
const bp = (a, b) => Math.round((a - b) * 100 * 1000) / 1000; // difference in basis points
const DFR = 2.5, MRO = 2.65, MLF = 2.9;
const AMOUNT = 200e6;
const yearly = (ratePct) => AMOUNT * (ratePct / 100);

export default [
  // Current spreads
  { id: 'corridor-now', text: 'Corridor 2.50%–2.90%: 40 basis points', compute: () => bp(MLF, DFR), expected: 40 },
  { id: 'corridor-pp', text: '40 basis points = 0.40 percentage points', compute: () => 40 / 100, expected: 0.4 },
  { id: 'mro-dfr-now', text: 'MRO − DFR = 15 basis points', compute: () => bp(MRO, DFR), expected: 15 },
  { id: 'mlf-mro-now', text: 'MLF − MRO = 25 basis points', compute: () => bp(MLF, MRO), expected: 25 },
  // History table
  { id: 'mro-dfr-jun24', text: 'June 12, 2024: 4.25% − 3.75% = 50 bp', compute: () => bp(4.25, 3.75), expected: 50 },
  { id: 'corridor-jun24', text: 'June 12, 2024: 4.50% − 3.75% = 75 bp', compute: () => bp(4.5, 3.75), expected: 75 },
  { id: 'mro-dfr-sep24', text: 'September 18, 2024: 3.65% − 3.50% = 15 bp', compute: () => bp(3.65, 3.5), expected: 15 },
  { id: 'corridor-sep24', text: 'September 18, 2024: 3.90% − 3.50% = 40 bp', compute: () => bp(3.9, 3.5), expected: 40 },
  { id: 'mlf-mro-sep24', text: 'September 18, 2024: 3.90% − 3.65% = 25 bp', compute: () => bp(3.9, 3.65), expected: 25 },
  { id: 'dfr-cut-sep24', text: 'Deposit rate cut on September 18, 2024: 3.75% → 3.50% = 25 bp', compute: () => bp(3.75, 3.5), expected: 25 },
  // €STR vs deposit facility rate
  { id: 'estr-gap', text: '€STR 2.445% is 5.5 bp below the 2.50% DFR', compute: () => bp(DFR, 2.445), expected: 5.5 },
  // Standing facility usage on December 3, 2026: €1,855,712 million ≈ €1.86 trillion
  { id: 'df-usage', text: '€1,855,712 million ≈ €1.86 trillion', compute: () => 1855712 / 1e6, expected: 1.86, tolerance: 0.005 },
  // Bank example
  { id: 'alpha-dfr', text: '€200 million at 2.50% = €5,000,000 a year', compute: () => yearly(DFR), expected: 5000000 },
  { id: 'beta-mlf', text: '€200 million at 2.90% = €5,800,000 a year', compute: () => yearly(MLF), expected: 5800000 },
  { id: 'beta-mro', text: '€200 million at 2.65% = €5,300,000 a year', compute: () => yearly(MRO), expected: 5300000 },
  { id: 'alpha-gain', text: 'At 2.55%, Alpha earns €100,000 more than at the deposit facility', compute: () => yearly(2.55) - yearly(DFR), expected: 100000 },
  { id: 'beta-saving-mro', text: 'At 2.55%, Beta pays €200,000 less than through the MRO', compute: () => yearly(MRO) - yearly(2.55), expected: 200000 },
  { id: 'beta-saving-mlf', text: 'At 2.55%, Beta pays €700,000 less than through the marginal lending facility', compute: () => yearly(MLF) - yearly(2.55), expected: 700000 },
];

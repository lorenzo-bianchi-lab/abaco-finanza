// Numeric examples in the "BTP-Bund Spread Explained" guide (src/content/guides/btp-bund-spread.mdx).
// Hypothetical yields and a stylized Treasury and bank; no taxes. Historical levels
// (550, 280 and 110 basis points) are Bank of Italy figures, not derived here.
const bp = (btp, bund) => (btp - bund) * 100;

// Stylized Treasury: €2,800 billion of fixed-rate bonds, €400 billion refinanced a year,
// new bonds paying one percentage point more from year 1 onward.
const extraInterest = (year, rollover = 400e9, stock = 2800e9, delta = 0.01) =>
  Math.min(rollover * year, stock) * delta;

export default [
  // Definition and key takeaways
  { id: 'baseline', text: 'BTP 3.60% − Bund 2.50% = 110 basis points', compute: () => bp(3.6, 2.5), expected: 110 },
  { id: 'baseline-points', text: 'Gap of 1.10 percentage points', compute: () => 3.6 - 2.5, expected: 1.1 },
  // Scenario table
  { id: 'both-rise', text: 'Both yields up 0.50: BTP 4.10% − Bund 3.00% = 110 bp', compute: () => bp(3.6 + 0.5, 2.5 + 0.5), expected: 110 },
  { id: 'flight', text: 'Flight to safety: BTP 3.80% − Bund 2.30% = 150 bp', compute: () => bp(3.8, 2.3), expected: 150 },
  { id: 'flight-widening', text: 'Spread widens by 40 bp', compute: () => bp(3.8, 2.3) - bp(3.6, 2.5), expected: 40 },
  { id: 'flight-bund-share', text: 'Half of the widening (20 of 40 bp) comes from the Bund yield falling', compute: () => ((2.5 - 2.3) * 100) / (bp(3.8, 2.3) - bp(3.6, 2.5)), expected: 0.5 },
  // Interest bill example
  { id: 'turnover', text: '€2,800 billion / €400 billion a year = 7 years', compute: () => 2800 / 400, expected: 7 },
  { id: 'year1', text: 'Year 1: €400 billion × 1% = €4 billion', compute: () => extraInterest(1), expected: 4e9 },
  { id: 'year3', text: 'Year 3: €12 billion', compute: () => extraInterest(3), expected: 12e9 },
  { id: 'year7', text: 'Year 7: €28 billion, 1% of the whole stock', compute: () => extraInterest(7), expected: 28e9 },
  { id: 'year7-share', text: '€28 billion = 1% of €2,800 billion', compute: () => (extraInterest(7) / 2800e9) * 100, expected: 1 },
  // Gamma Bank (duration approximation)
  { id: 'bank-pct', text: 'Duration 5 × 1% = about 5% fall in value', compute: () => 5 * 1, expected: 5 },
  { id: 'bank-loss', text: '€10 billion × 5% = about €500 million', compute: () => 10e9 * 5 * 0.01, expected: 500e6 },
  { id: 'bank-market-part', text: '25% of €10 billion valued at market = €2.5 billion', compute: () => 10e9 * 0.25, expected: 2.5e9 },
  { id: 'bank-booked-loss', text: 'Loss shown right away: about €125 million', compute: () => 10e9 * 0.25 * 5 * 0.01, expected: 125e6 },
];

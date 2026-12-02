// Numeric examples in the "Yield Spread" term (src/content/terms/yield-spread.mdx).
// Hypothetical yields, not market quotes; annual coupons, no taxes.
// Historical BTP-Bund levels (550 and 280 basis points) are Bank of Italy figures, not derived here.
const bp = (yA, yB) => (yA - yB) * 100;

// Price of a bond with annual coupon c, n years to maturity, face value f, at yield y.
const price = (c, y, n, f = 1000) => {
  let p = 0;
  for (let t = 1; t <= n; t++) p += c / (1 + y) ** t;
  return p + f / (1 + y) ** n;
};

export default [
  // Basis points
  { id: 'bp-90', text: '3.60% − 2.70% = 0.90 percentage points = 90 basis points', compute: () => bp(3.6, 2.7), expected: 90 },
  { id: 'bp-0.90-points', text: 'Gap of 0.90 percentage points', compute: () => 3.6 - 2.7, expected: 0.9 },
  // Credit spreads
  { id: 'alpha-credit', text: 'Alpha Corp.: 4.40% − 2.90% = 150 basis points', compute: () => bp(4.4, 2.9), expected: 150 },
  { id: 'beta-credit', text: 'Beta Corp.: 6.10% − 2.90% = 320 basis points', compute: () => bp(6.1, 2.9), expected: 320 },
  // Term spread
  { id: 'slope-normal', text: '10-year 3.10% − 2-year 2.40% = +70 basis points', compute: () => bp(3.1, 2.4), expected: 70 },
  { id: 'slope-inverted', text: '10-year 3.20% − 2-year 3.50% = −30 basis points', compute: () => bp(3.2, 3.5), expected: -30 },
  // Example: spread widening by 50 bp
  { id: 'btp-yield-after', text: 'Bund 2.70% + spread 140 bp = BTP yield 4.10%', compute: () => 2.7 + 140 / 100, expected: 4.1 },
  { id: 'spread-after', text: 'Spread after widening: 90 + 50 = 140 basis points', compute: () => bp(4.1, 2.7), expected: 140 },
  { id: 'par-check', text: 'A 3.60% coupon bond at a 3.60% yield is priced at par (€1,000)', compute: () => price(36, 0.036, 10), expected: 1000 },
  { id: 'price-wider', text: 'Same bond at a 4.10% yield: about €959.65', compute: () => price(36, 0.041, 10), expected: 959.65 },
  { id: 'loss-wider', text: 'Paper loss of about 4.0%', compute: () => (price(36, 0.041, 10) / 1000 - 1) * 100, expected: -4.0, tolerance: 0.05 },
  { id: 'treasury-annual', text: '€10 billion × 0.50% = €50 million a year', compute: () => 10e9 * 0.005, expected: 50e6 },
  { id: 'treasury-10y', text: '€50 million × 10 years = €500 million', compute: () => 10e9 * 0.005 * 10, expected: 500e6 },
];

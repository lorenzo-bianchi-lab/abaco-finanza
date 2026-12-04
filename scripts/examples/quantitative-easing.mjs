// Numeric examples in the "Quantitative Easing (QE)" term (src/content/terms/quantitative-easing.mdx).
// Hypothetical bond: €1,000 face value, 2% annual coupon, 10 years, annual compounding, no fees.
const price = (coupon, y, n, face = 1000) => {
  let p = 0;
  for (let t = 1; t <= n; t++) p += (coupon * face) / (1 + y) ** t;
  return p + face / (1 + y) ** n;
};
const p3 = price(0.02, 0.03, 10);
const p25 = price(0.02, 0.025, 10);

export default [
  { id: 'bond-3', text: '10-year 2% bond at a 3% yield: €914.70', compute: () => p3, expected: 914.7 },
  { id: 'bond-25', text: 'Same bond at a 2.5% yield: €956.24', compute: () => p25, expected: 956.24 },
  { id: 'bond-gain', text: 'Price gain from 3% to 2.5% yield: 4.5%', compute: () => (p25 / p3 - 1) * 100, expected: 4.5, tolerance: 0.05 },
  // Central bank carry: €100 billion of bonds yielding 1%, reserves remunerated at 2.50% (figures in € billion).
  { id: 'cb-income', text: '€100 billion × 1% = €1 billion a year', compute: () => 100 * 0.01, expected: 1 },
  { id: 'cb-cost', text: '€100 billion × 2.50% = €2.5 billion a year', compute: () => 100 * 0.025, expected: 2.5 },
  { id: 'cb-net', text: 'Net result: −€1.5 billion a year', compute: () => 100 * 0.01 - 100 * 0.025, expected: -1.5 },
  // PEPP envelope (ECB PEPP page): €750 billion + €600 billion + €500 billion.
  { id: 'pepp-envelope', text: 'PEPP envelope: 750 + 600 + 500 = €1,850 billion', compute: () => 750 + 600 + 500, expected: 1850 },
  // PEPP holdings on November 27, 2026: €1,248,689 million ≈ €1,249 billion.
  { id: 'pepp-holdings', text: '€1,248,689 million ≈ €1,249 billion', compute: () => 1248689 / 1000, expected: 1249, tolerance: 0.5 },
];

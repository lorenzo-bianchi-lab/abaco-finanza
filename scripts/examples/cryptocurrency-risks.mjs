// Numeric examples in the guide "Cryptocurrencies: What They Are and Their Risks"
// (src/content/guides/cryptocurrency-risks.mdx).
// Hypothetical figures: no fees, taxes or spreads.
const recovery = (loss) => (1 / (1 - loss) - 1) * 100; // gain needed to recover a loss, in %

export default [
  // Recovery table
  { id: 'rec-20', text: 'A 20% fall needs a 25% gain to recover', compute: () => recovery(0.2), expected: 25 },
  { id: 'rec-30', text: 'A 30% fall needs a 42.9% gain', compute: () => recovery(0.3), expected: 42.9, tolerance: 0.05 },
  { id: 'rec-50', text: 'A 50% fall needs a 100% gain', compute: () => recovery(0.5), expected: 100 },
  { id: 'rec-70', text: 'A 70% fall needs a 233.3% gain', compute: () => recovery(0.7), expected: 233.3, tolerance: 0.05 },
  { id: 'rec-80', text: 'An 80% fall needs a 400% gain', compute: () => recovery(0.8), expected: 400 },
  { id: 'rec-90', text: 'A 90% fall needs a 900% gain', compute: () => recovery(0.9), expected: 900 },
  // Worked example: €2,000
  { id: 'fall-80', text: '€2,000 down 80% = €400', compute: () => 2000 * (1 - 0.8), expected: 400 },
  { id: 'back-400', text: '€400 up 400% = €2,000', compute: () => 400 * (1 + 4), expected: 2000 },
  { id: 'half-recovery', text: '€400 up 100% = €800, still 60% below the start', compute: () => (1 - (400 * 2) / 2000) * 100, expected: 60 },
  // Volatility drag
  { id: 'up-50', text: '€2,000 up 50% = €3,000', compute: () => 2000 * 1.5, expected: 3000 },
  { id: 'up-down', text: '€3,000 down 50% = €1,500, a 25% loss overall', compute: () => (1 - (2000 * 1.5 * 0.5) / 2000) * 100, expected: 25 },
  // Share of savings exposed
  { id: 'portfolio-loss', text: '€1,000 of a €20,000 portfolio falls 80%: loss of €800', compute: () => 1000 * 0.8, expected: 800 },
  { id: 'portfolio-pct', text: '€800 is 4% of €20,000', compute: () => (800 / 20000) * 100, expected: 4 },
  // MiCA transitional period: December 30, 2024 to July 1, 2026
  { id: 'transition-months', text: 'Maximum transitional period: about 18 months', compute: () => (Date.UTC(2026, 6, 1) - Date.UTC(2024, 11, 30)) / 86400000 / 30.4375, expected: 18, tolerance: 0.1 },
];

// Numeric examples in the "Deflation" term (src/content/terms/deflation.mdx).
// Hypothetical figures: prices and wages fall 2% a year, no taxes, loan terms unchanged.
const fall = 0.98 ** 3; // price and wage level after three years of −2%

export default [
  { id: 'index-change', text: 'Index from 100 to 98.5 = −1.5%', compute: () => ((98.5 - 100) / 100) * 100, expected: -1.5 },
  { id: 'real-rate-zero', text: 'Nominal 0%, prices −2%: real rate 1 ÷ 0.98 − 1 = 2.04%', compute: () => (1 / 0.98 - 1) * 100, expected: 2.04 },
  { id: 'monthly-payment', text: '€9,000 a year = €750 a month', compute: () => 9000 / 12, expected: 750 },
  { id: 'share-start', text: '€9,000 of €40,000 = 22.5% of income', compute: () => (9000 / 40000) * 100, expected: 22.5 },
  { id: 'income-3y', text: 'Income after three years: €40,000 × 0.98³ = €37,647.68', compute: () => 40000 * fall, expected: 37647.68 },
  { id: 'share-3y', text: '€9,000 of €37,647.68 = 23.9% of income', compute: () => (9000 / (40000 * fall)) * 100, expected: 23.9, tolerance: 0.05 },
  { id: 'real-debt', text: '€100,000 fixed balance weighs as much as about €106,248 at start-of-period prices', compute: () => 100000 / fall, expected: 106248, tolerance: 0.5 },
  { id: 'real-cash', text: '€10,000 in cash buys what about €10,625 bought three years earlier', compute: () => 10000 / fall, expected: 10625, tolerance: 0.5 },
];

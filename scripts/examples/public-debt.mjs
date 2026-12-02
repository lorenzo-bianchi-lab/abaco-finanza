// Numeric examples in the "Public Debt" term (src/content/terms/public-debt.mdx).
// The 130% country is fictional (no stock-flow adjustments). Italy, euro area and Greece
// figures are Eurostat (October 21, 2026) and Istat (September 22, 2026) data.
const step = (b, i, g, pb) => (b * (1 + i)) / (1 + g) - pb;
const path = (b, i, g, pb, years) => {
  let x = b;
  for (let t = 0; t < years; t++) x = step(x, i, g, pb);
  return x;
};

export default [
  // Italy and euro area (published data)
  { id: 'italy-ratio', text: 'Italy: €3,097,093 million / €2,265,003 million = 136.7%', compute: () => (3097093 / 2265003) * 100, expected: 136.7, tolerance: 0.05 },
  { id: 'italy-deficit', text: 'Italy: net borrowing €69,736 million = 3.1% of GDP', compute: () => (69736 / 2265003) * 100, expected: 3.1, tolerance: 0.05 },
  { id: 'italy-interest', text: 'Gap between deficit (3.1%) and primary surplus (0.8%): roughly 3.9% of GDP', compute: () => 3.1 + 0.8, expected: 3.9 },
  { id: 'ea-ratio', text: 'Euro area: €13,921,773 million / €15,876,784 million = 87.7%', compute: () => (13921773 / 15876784) * 100, expected: 87.7, tolerance: 0.05 },
  { id: 'greece-2022', text: 'Greece 2022: €368,005 million / €207,020 million = 177.8%', compute: () => (368005 / 207020) * 100, expected: 177.8, tolerance: 0.05 },
  { id: 'greece-2025', text: 'Greece 2025: €362,995 million / €249,726 million = 145.4%', compute: () => (362995 / 249726) * 100, expected: 145.4, tolerance: 0.05 },
  { id: 'greece-debt-euros', text: 'Greek debt in euros roughly unchanged 2022-2025 (−1.4%)', compute: () => (362995 / 368005 - 1) * 100, expected: -1.4, tolerance: 0.05 },
  // Fictional country: b = 130, i = 3.5%, g = 3%, pb = 1%
  { id: 'snowball', text: 'Snowball: 130 × 1.035 / 1.03 = 130.63', compute: () => (130 * 1.035) / 1.03, expected: 130.63 },
  { id: 'snowball-points', text: 'Interest alone adds 0.63 points', compute: () => (130 * 1.035) / 1.03 - 130, expected: 0.63 },
  { id: 'after-surplus', text: 'After a 1% primary surplus: 129.63%', compute: () => step(130, 0.035, 0.03, 1), expected: 129.63 },
  { id: 'fall', text: 'The ratio falls by about 0.37 points', compute: () => 130 - step(130, 0.035, 0.03, 1), expected: 0.37 },
  { id: 'stabilizing', text: 'Stabilizing surplus: 130 × 0.5% / 1.03 = 0.63% of GDP', compute: () => (130 * 0.005) / 1.03, expected: 0.63 },
  { id: 'low-g-1y', text: 'Nominal growth 2%: 130.91% after one year', compute: () => step(130, 0.035, 0.02, 1), expected: 130.91 },
  { id: 'low-g-5y', text: 'Nominal growth 2%: about 134.7% after five years', compute: () => path(130, 0.035, 0.02, 1, 5), expected: 134.7, tolerance: 0.05 },
  { id: 'high-g-1y', text: 'Nominal growth 4.5%: 127.76% after one year', compute: () => step(130, 0.035, 0.045, 1), expected: 127.76 },
  { id: 'high-g-5y', text: 'Nominal growth 4.5%: about 119.0% after five years', compute: () => path(130, 0.035, 0.045, 1, 5), expected: 119.0, tolerance: 0.05 },
  { id: 'base-5y', text: 'Baseline (3% growth): about 128.1% after five years', compute: () => path(130, 0.035, 0.03, 1, 5), expected: 128.1, tolerance: 0.05 },
];

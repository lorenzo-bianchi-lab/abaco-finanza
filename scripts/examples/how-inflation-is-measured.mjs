// Numeric examples in the guide "How Inflation Is Measured in the Euro Area and Italy"
// (src/content/guides/how-inflation-is-measured.mdx).
// The simplified basket is hypothetical. Official figures (Istat, Eurostat) are quoted, not derived,
// except where a derived comparison appears in the text (index level vs. base, weight ratios).
const weights = { food: 0.2, energy: 0.1, goods: 0.3, services: 0.4 };
const changes = { food: 3.0, energy: 12.0, goods: 1.0, services: 2.5 };
const contribution = (k, w = weights) => w[k] * changes[k];
const headline = (w = weights) => Object.keys(w).reduce((sum, k) => sum + contribution(k, w), 0);

const personal = { food: 0.2, energy: 0.2, goods: 0.25, services: 0.35 };

export default [
  // Reading an index level (Istat NIC, October 2026: 105.6 with 2025 = 100)
  { id: 'nic-level-vs-base', text: 'NIC at 105.6 (2025 = 100): prices 5.6% above their 2025 average', compute: () => (105.6 / 100 - 1) * 100, expected: 5.6 },
  // Weights table (Istat 2026): health weight in the HICP is about half that in the NIC
  { id: 'health-weight-ratio', text: 'Health: 4.0% (HICP) is about half of 8.2% (NIC)', compute: () => 3.987 / 8.1502, expected: 0.5, tolerance: 0.02 },
  // Simplified basket
  { id: 'contrib-food', text: 'Food: 20% × 3.0% = 0.6 points', compute: () => contribution('food'), expected: 0.6 },
  { id: 'contrib-energy', text: 'Energy: 10% × 12.0% = 1.2 points', compute: () => contribution('energy'), expected: 1.2 },
  { id: 'contrib-goods', text: 'Other goods: 30% × 1.0% = 0.3 points', compute: () => contribution('goods'), expected: 0.3 },
  { id: 'contrib-services', text: 'Services: 40% × 2.5% = 1.0 points', compute: () => contribution('services'), expected: 1.0 },
  { id: 'weights-sum', text: 'Weights add up to 100%', compute: () => Object.values(weights).reduce((a, b) => a + b, 0), expected: 1 },
  { id: 'headline', text: 'Headline inflation: 3.1%', compute: () => headline(), expected: 3.1 },
  { id: 'index-103.1', text: 'Index from 100 to 103.1', compute: () => 100 * (1 + headline() / 100), expected: 103.1 },
  { id: 'energy-share', text: 'Energy contributes almost 39% of the total', compute: () => (contribution('energy') / headline()) * 100, expected: 39, tolerance: 0.5 },
  { id: 'ex-energy-points', text: 'Other categories contribute 1.9 points', compute: () => headline() - contribution('energy'), expected: 1.9 },
  { id: 'ex-energy', text: 'Excluding energy: 1.9 / 0.9 = about 2.1%', compute: () => (headline() - contribution('energy')) / (1 - weights.energy), expected: 2.1, tolerance: 0.05 },
  { id: 'ex-energy-food', text: 'Excluding energy and food: 1.3 / 0.7 = about 1.9%', compute: () => (contribution('goods') + contribution('services')) / (weights.goods + weights.services), expected: 1.9, tolerance: 0.05 },
  { id: 'personal-weights-sum', text: 'Personal weights add up to 100%', compute: () => Object.values(personal).reduce((a, b) => a + b, 0), expected: 1 },
  { id: 'personal-inflation', text: 'Household spending 20% on energy: about 4.1%', compute: () => headline(personal), expected: 4.1, tolerance: 0.05 },
];

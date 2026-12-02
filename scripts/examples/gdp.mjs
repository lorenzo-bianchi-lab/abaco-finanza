// Numeric examples in the "Gross Domestic Product (GDP)" term (src/content/terms/gdp.mdx).
// Alba is a fictional two-good economy; Istat and Eurostat figures are quoted, not derived.
const nominal1 = 10e6 * 2 + 100000 * 300; // year 1, current prices
const nominal2 = 10.5e6 * 2.1 + 104000 * 306; // year 2, current prices
const real2 = 10.5e6 * 2 + 104000 * 300; // year 2 at year-1 prices
const pop1 = 2000;
const pop2 = 2020;

export default [
  { id: 'value-added', text: 'Mill adds €40, bakery adds €100 − €40 = €60: total value added €100', compute: () => 40 + (100 - 40), expected: 100 },
  { id: 'nominal-y1', text: 'Year 1 nominal GDP: €20 million + €30 million = €50 million', compute: () => nominal1 / 1e6, expected: 50 },
  { id: 'nominal-y2', text: 'Year 2 nominal GDP: €22.05 million + €31.824 million = €53.874 million', compute: () => nominal2 / 1e6, expected: 53.874 },
  { id: 'bread-y2', text: '10.5 million loaves at €2.10 = €22.05 million', compute: () => (10.5e6 * 2.1) / 1e6, expected: 22.05 },
  { id: 'bikes-y2', text: '104,000 bicycles at €306 = €31.824 million', compute: () => (104000 * 306) / 1e6, expected: 31.824 },
  { id: 'nominal-growth', text: 'Nominal growth: up 7.7%', compute: () => (nominal2 / nominal1 - 1) * 100, expected: 7.7, tolerance: 0.05 },
  { id: 'real-y2', text: 'Real GDP in year 2 at year-1 prices: €52.2 million', compute: () => real2 / 1e6, expected: 52.2 },
  { id: 'real-growth', text: 'Real growth: up 4.4%', compute: () => (real2 / nominal1 - 1) * 100, expected: 4.4 },
  { id: 'deflator', text: 'Deflator: 53.874 / 52.2 × 100 = 103.2', compute: () => (nominal2 / real2) * 100, expected: 103.2, tolerance: 0.05 },
  { id: 'price-rise', text: 'Prices rose about 3.2%', compute: () => (nominal2 / real2 - 1) * 100, expected: 3.2, tolerance: 0.05 },
  { id: 'per-capita-y1', text: 'Real GDP per capita, year 1: €25,000', compute: () => nominal1 / pop1, expected: 25000 },
  { id: 'per-capita-y2', text: 'Real GDP per capita, year 2: about €25,842', compute: () => real2 / pop2, expected: 25842, tolerance: 0.5 },
  { id: 'per-capita-growth', text: 'Real GDP per capita growth: 3.4%', compute: () => (real2 / pop2 / (nominal1 / pop1) - 1) * 100, expected: 3.4, tolerance: 0.05 },
  { id: 'population-growth', text: 'Population grew by 1% (2,000 to 2,020)', compute: () => (pop2 / pop1 - 1) * 100, expected: 1 },
  { id: 'price-share', text: 'More than 40% of the nominal increase came from higher prices (about 43%)', compute: () => ((nominal2 - real2) / (nominal2 - nominal1)) * 100, expected: 43, tolerance: 0.5 },
  { id: 'annualized', text: 'A quarterly rise of 0.4% is about 1.6% at an annualized rate', compute: () => (1.004 ** 4 - 1) * 100, expected: 1.6, tolerance: 0.05 },
];

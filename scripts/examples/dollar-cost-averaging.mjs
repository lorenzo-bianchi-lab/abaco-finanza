// Numeric examples in the "Dollar-Cost Averaging" term (src/content/terms/dollar-cost-averaging.mdx).
// Hypothetical figures: €200 a month for six months in a fictional fund, Alpha Fund;
// no fees or taxes, fractional units allowed. The lump sum is €1,200 invested in month 1.
const AMOUNT = 200;
const PATHS = {
  vShape: [20, 16, 10, 16, 20, 25],
  rising: [20, 22, 24, 26, 28, 30],
  falling: [20, 18, 16, 14, 12, 10],
};

const units = (prices) => prices.reduce((sum, p) => sum + AMOUNT / p, 0);
const invested = (prices) => AMOUNT * prices.length;
const last = (prices) => prices[prices.length - 1];
const dcaValue = (prices) => units(prices) * last(prices);
const lumpUnits = (prices) => invested(prices) / prices[0];
const lumpValue = (prices) => lumpUnits(prices) * last(prices);
const pct = (value, base) => (value / base - 1) * 100;

const v = PATHS.vShape;

export default [
  // Worked example table (V-shaped path)
  { id: 'units-m1', text: 'Month 1: €200 / €20 = 10 units', compute: () => AMOUNT / 20, expected: 10 },
  { id: 'units-m2', text: 'Month 2: €200 / €16 = 12.5 units', compute: () => AMOUNT / 16, expected: 12.5 },
  { id: 'units-m3', text: 'Month 3: €200 / €10 = 20 units', compute: () => AMOUNT / 10, expected: 20 },
  { id: 'units-m6', text: 'Month 6: €200 / €25 = 8 units', compute: () => AMOUNT / 25, expected: 8 },
  { id: 'v-invested', text: 'Total invested: €1,200', compute: () => invested(v), expected: 1200 },
  { id: 'v-units', text: 'Total units: 73', compute: () => units(v), expected: 73 },
  { id: 'v-avg-cost', text: 'Average cost per unit: €1,200 / 73 = €16.44', compute: () => invested(v) / units(v), expected: 16.44 },
  { id: 'v-avg-price', text: 'Simple average of the six prices: €107 / 6 = €17.83', compute: () => v.reduce((a, b) => a + b, 0) / v.length, expected: 17.83 },
  { id: 'v-value', text: 'Value at month 6: 73 × €25 = €1,825', compute: () => dcaValue(v), expected: 1825 },
  { id: 'v-gain', text: 'Gain on the plan: +52.08%', compute: () => pct(dcaValue(v), invested(v)), expected: 52.08 },
  // Comparison with a lump sum
  { id: 'lump-units', text: 'Lump sum: €1,200 / €20 = 60 units', compute: () => lumpUnits(v), expected: 60 },
  { id: 'v-lump-value', text: 'V-shaped path, lump sum: 60 × €25 = €1,500 (+25.00%)', compute: () => lumpValue(v), expected: 1500 },
  { id: 'v-lump-gain', text: 'V-shaped path, lump sum gain: +25.00%', compute: () => pct(lumpValue(v), invested(v)), expected: 25 },
  { id: 'up-units', text: 'Rising path, DCA: 48.93 units', compute: () => units(PATHS.rising), expected: 48.93 },
  { id: 'up-value', text: 'Rising path, DCA: €1,467.78', compute: () => dcaValue(PATHS.rising), expected: 1467.78 },
  { id: 'up-gain', text: 'Rising path, DCA: +22.32%', compute: () => pct(dcaValue(PATHS.rising), 1200), expected: 22.32 },
  { id: 'up-lump', text: 'Rising path, lump sum: 60 × €30 = €1,800 (+50.00%)', compute: () => lumpValue(PATHS.rising), expected: 1800 },
  { id: 'up-lump-gain', text: 'Rising path, lump sum gain: +50.00%', compute: () => pct(lumpValue(PATHS.rising), 1200), expected: 50 },
  { id: 'down-units', text: 'Falling path, DCA: 84.56 units', compute: () => units(PATHS.falling), expected: 84.56 },
  { id: 'down-value', text: 'Falling path, DCA: €845.63', compute: () => dcaValue(PATHS.falling), expected: 845.63 },
  { id: 'down-loss', text: 'Falling path, DCA: −29.53%', compute: () => pct(dcaValue(PATHS.falling), 1200), expected: -29.53 },
  { id: 'down-lump', text: 'Falling path, lump sum: 60 × €10 = €600 (−50.00%)', compute: () => lumpValue(PATHS.falling), expected: 600 },
  { id: 'down-lump-loss', text: 'Falling path, lump sum loss: −50.00%', compute: () => pct(lumpValue(PATHS.falling), 1200), expected: -50 },
  {
    id: 'harmonic-below-mean',
    text: 'In all three paths the average cost is below the simple average price (1 = true)',
    compute: () => Object.values(PATHS).every((p) => invested(p) / units(p) < p.reduce((a, b) => a + b, 0) / p.length) ? 1 : 0,
    expected: 1,
  },
  // Fees
  { id: 'fee-100', text: 'A €2 fee on a €100 purchase is 2%', compute: () => (2 / 100) * 100, expected: 2 },
  { id: 'fee-500', text: 'A €2 fee on a €500 purchase is 0.4%', compute: () => (2 / 500) * 100, expected: 0.4 },
  { id: 'fee-year', text: '€2 a month for 12 months = €24 a year', compute: () => 2 * 12, expected: 24 },
];

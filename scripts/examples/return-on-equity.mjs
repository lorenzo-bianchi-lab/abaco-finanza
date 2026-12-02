// Numeric examples in the "Return on Equity (ROE)" term (src/content/terms/return-on-equity.mdx).
// Gamma Tools Ltd., North Ltd. and South Ltd. are fictional companies; € thousands;
// assumed tax rate of 25%.

const revenue = 20000;
const netIncome = 1500;
const operatingProfit = 2200;
const totalAssets = 17000;
const equityOpen = 9000;
const equityClose = 10000;
const avgEquity = (equityOpen + equityClose) / 2;
const taxRate = 0.25;

// DuPont
const netMargin = netIncome / revenue;
const assetTurnover = revenue / totalAssets;
const equityMultiplier = totalAssets / equityClose;

// ROIC
const nopat = operatingProfit * (1 - taxRate);
const netDebt = 4000 - 1500;
const investedCapital = equityClose + netDebt;

// Leverage: two companies with assets of 10,000, debt at 5%
const ni = (ebit, debt) => (ebit - debt * 0.05) * (1 - taxRate);
const north = { equity: 8000, debt: 2000 };
const south = { equity: 4000, debt: 6000 };

// Buyback of 2,000 financed with new debt at 5%
const buyback = 2000;
const niAfterBuyback = netIncome - buyback * 0.05 * (1 - taxRate);
const equityAfterBuyback = equityClose - buyback;

export default [
  { id: 'roe-ending', text: 'ROE on ending equity: 1,500 / 10,000 = 15.0%', compute: () => (netIncome / equityClose) * 100, expected: 15 },
  { id: 'avg-equity', text: 'Average equity: (9,000 + 10,000) / 2 = 9,500', compute: () => avgEquity, expected: 9500 },
  { id: 'roe-average', text: 'ROE on average equity: 1,500 / 9,500 = 15.8%', compute: () => (netIncome / avgEquity) * 100, expected: 15.8, tolerance: 0.05 },
  { id: 'net-margin', text: 'Net margin: 1,500 / 20,000 = 7.5%', compute: () => netMargin * 100, expected: 7.5 },
  { id: 'asset-turnover', text: 'Asset turnover: 20,000 / 17,000 = 1.18', compute: () => assetTurnover, expected: 1.18, tolerance: 0.005 },
  { id: 'equity-multiplier', text: 'Equity multiplier: 17,000 / 10,000 = 1.7', compute: () => equityMultiplier, expected: 1.7 },
  { id: 'dupont', text: 'DuPont: 7.5% × 1.18 × 1.7 = 15.0%', compute: () => netMargin * assetTurnover * equityMultiplier * 100, expected: 15 },
  { id: 'roa', text: 'ROA: 1,500 / 17,000 = 8.8%', compute: () => (netIncome / totalAssets) * 100, expected: 8.8, tolerance: 0.05 },
  { id: 'roa-times-multiplier', text: 'ROA × equity multiplier = ROE: 8.82% × 1.7 = 15.0%', compute: () => (netIncome / totalAssets) * equityMultiplier * 100, expected: 15 },
  { id: 'nopat', text: 'NOPAT: 2,200 × (1 − 25%) = 1,650', compute: () => nopat, expected: 1650 },
  { id: 'invested-capital', text: 'Invested capital: equity 10,000 + net debt 2,500 = 12,500', compute: () => investedCapital, expected: 12500 },
  { id: 'roic', text: 'ROIC: 1,650 / 12,500 = 13.2%', compute: () => (nopat / investedCapital) * 100, expected: 13.2 },
  // Leverage example
  { id: 'north-ni-good', text: 'North, operating profit 1,000: net income (1,000 − 100) × 0.75 = 675', compute: () => ni(1000, north.debt), expected: 675 },
  { id: 'north-roe-good', text: 'North ROE: 675 / 8,000 = 8.4%', compute: () => (ni(1000, north.debt) / north.equity) * 100, expected: 8.4, tolerance: 0.05 },
  { id: 'south-ni-good', text: 'South, operating profit 1,000: net income (1,000 − 300) × 0.75 = 525', compute: () => ni(1000, south.debt), expected: 525 },
  { id: 'south-roe-good', text: 'South ROE: 525 / 4,000 = 13.1%', compute: () => (ni(1000, south.debt) / south.equity) * 100, expected: 13.1, tolerance: 0.05 },
  { id: 'north-roe-bad', text: 'North, operating profit 400: net income 225, ROE 2.8%', compute: () => (ni(400, north.debt) / north.equity) * 100, expected: 2.8, tolerance: 0.05 },
  { id: 'south-roe-bad', text: 'South, operating profit 400: net income 75, ROE 1.9%', compute: () => (ni(400, south.debt) / south.equity) * 100, expected: 1.9, tolerance: 0.05 },
  { id: 'north-ni-bad', text: 'North net income in the bad year: 225', compute: () => ni(400, north.debt), expected: 225 },
  { id: 'south-ni-bad', text: 'South net income in the bad year: 75', compute: () => ni(400, south.debt), expected: 75 },
  { id: 'north-multiplier', text: 'North equity multiplier: 10,000 / 8,000 = 1.25', compute: () => 10000 / north.equity, expected: 1.25 },
  { id: 'south-multiplier', text: 'South equity multiplier: 10,000 / 4,000 = 2.5', compute: () => 10000 / south.equity, expected: 2.5 },
  { id: 'return-on-assets-good', text: 'Operating profit / assets in the good year: 1,000 / 10,000 = 10%', compute: () => (1000 / 10000) * 100, expected: 10 },
  { id: 'return-on-assets-bad', text: 'Operating profit / assets in the bad year: 400 / 10,000 = 4%', compute: () => (400 / 10000) * 100, expected: 4 },
  // Distortions
  { id: 'buyback-ni', text: 'Net income after a 2,000 debt-financed buyback: 1,500 − 2,000 × 5% × 0.75 = 1,425', compute: () => niAfterBuyback, expected: 1425 },
  { id: 'buyback-equity', text: 'Equity after the buyback: 10,000 − 2,000 = 8,000', compute: () => equityAfterBuyback, expected: 8000 },
  { id: 'buyback-roe', text: 'ROE after the buyback: 1,425 / 8,000 = 17.8%', compute: () => (niAfterBuyback / equityAfterBuyback) * 100, expected: 17.8, tolerance: 0.05 },
  { id: 'one-off-roe', text: 'One-off after-tax gain of 500: ROE (1,500 + 500) / 10,000 = 20%', compute: () => ((netIncome + 500) / equityClose) * 100, expected: 20 },
  { id: 'tiny-equity-roe', text: 'Same profit on equity of 500: ROE 300%', compute: () => (netIncome / 500) * 100, expected: 300 },
  // Investor's perspective: shares at an assumed €18 (market value 18,000)
  { id: 'earnings-yield', text: 'Profit of 1,500 on a market value of 18,000: 8.3%', compute: () => (netIncome / 18000) * 100, expected: 8.3, tolerance: 0.05 },
];

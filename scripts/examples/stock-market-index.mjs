// Numeric examples in the "Stock Market Index" term (src/content/terms/stock-market-index.mdx).
// Fictional three-stock market: Alpha Corp., Beta Corp., Gamma Corp. Prices in euros, shares in millions.
const stocks = [
  { name: 'Alpha', p0: 100, p1: 110, shares: 10, float: 1 },
  { name: 'Beta', p0: 20, p1: 19, shares: 100, float: 0.6 },
  { name: 'Gamma', p0: 50, p1: 52, shares: 20, float: 1 },
];
const sum = (a) => a.reduce((x, y) => x + y, 0);
const pct = (a, b) => (b / a - 1) * 100;

const priceStart = sum(stocks.map((s) => s.p0));
const priceEnd = sum(stocks.map((s) => s.p1));
const capStart = sum(stocks.map((s) => s.p0 * s.shares));
const capEnd = sum(stocks.map((s) => s.p1 * s.shares));
const ffStart = sum(stocks.map((s) => s.p0 * s.shares * s.float));
const ffEnd = sum(stocks.map((s) => s.p1 * s.shares * s.float));
const equal = sum(stocks.map((s) => pct(s.p0, s.p1))) / stocks.length;

export default [
  // Basics
  { id: 'level-change', text: 'Index from 1,000 to 1,050 = +5%', compute: () => pct(1000, 1050), expected: 5 },
  { id: 'price-weight-ratio', text: 'A €100 stock moves a price-weighted index five times as much as a €20 stock', compute: () => 100 / 20, expected: 5 },
  // Individual returns
  { id: 'alpha-return', text: 'Alpha: €100 → €110 = +10%', compute: () => pct(100, 110), expected: 10 },
  { id: 'beta-return', text: 'Beta: €20 → €19 = −5%', compute: () => pct(20, 19), expected: -5 },
  { id: 'gamma-return', text: 'Gamma: €50 → €52 = +4%', compute: () => pct(50, 52), expected: 4 },
  // Market capitalizations (€ millions)
  { id: 'alpha-cap', text: 'Alpha market cap €1,000 million', compute: () => 100 * 10, expected: 1000 },
  { id: 'beta-cap', text: 'Beta market cap €2,000 million', compute: () => 20 * 100, expected: 2000 },
  { id: 'gamma-cap', text: 'Gamma market cap €1,000 million', compute: () => 50 * 20, expected: 1000 },
  // Price-weighted
  { id: 'pw-start', text: 'Sum of prices at start: €170', compute: () => priceStart, expected: 170 },
  { id: 'pw-end', text: 'Sum of prices at end: €181', compute: () => priceEnd, expected: 181 },
  { id: 'pw-return', text: 'Price-weighted change: +6.47%', compute: () => pct(priceStart, priceEnd), expected: 6.47 },
  { id: 'pw-level', text: 'Price-weighted level from base 1,000: 1,064.7', compute: () => 1000 * priceEnd / priceStart, expected: 1064.7, tolerance: 0.05 },
  { id: 'pw-weight-alpha', text: 'Alpha weight in price-weighted index: 58.8%', compute: () => 100 / priceStart * 100, expected: 58.8, tolerance: 0.05 },
  { id: 'pw-weight-beta', text: 'Beta weight in price-weighted index: 11.8%', compute: () => 20 / priceStart * 100, expected: 11.8, tolerance: 0.05 },
  { id: 'pw-weight-gamma', text: 'Gamma weight in price-weighted index: 29.4%', compute: () => 50 / priceStart * 100, expected: 29.4, tolerance: 0.05 },
  // Capitalization-weighted
  { id: 'cw-start', text: 'Total market cap at start: €4,000 million', compute: () => capStart, expected: 4000 },
  { id: 'cw-end', text: 'Total market cap at end: €4,040 million', compute: () => capEnd, expected: 4040 },
  { id: 'cw-return', text: 'Cap-weighted change: +1.00%', compute: () => pct(capStart, capEnd), expected: 1 },
  { id: 'cw-level', text: 'Cap-weighted level from base 1,000: 1,010.0', compute: () => 1000 * capEnd / capStart, expected: 1010 },
  { id: 'cw-weight-beta', text: 'Beta weight in cap-weighted index: 50%', compute: () => 2000 / capStart * 100, expected: 50 },
  { id: 'cw-weight-alpha', text: 'Alpha weight in cap-weighted index: 25%', compute: () => 1000 / capStart * 100, expected: 25 },
  // Equal-weighted
  { id: 'ew-return', text: 'Equal-weighted change: (10 − 5 + 4) / 3 = +3.00%', compute: () => equal, expected: 3 },
  { id: 'ew-level', text: 'Equal-weighted level from base 1,000: 1,030.0', compute: () => 1000 * (1 + equal / 100), expected: 1030 },
  { id: 'ew-weight', text: 'Each stock weighs 33.3% at the start', compute: () => 100 / 3, expected: 33.3, tolerance: 0.05 },
  // Free float (Beta: 40% held by a founding family)
  { id: 'beta-ff-shares', text: 'Beta free float: 60 million shares', compute: () => 100 * 0.6, expected: 60 },
  { id: 'beta-ff-cap', text: 'Beta float-adjusted cap: €1,200 million', compute: () => 20 * 100 * 0.6, expected: 1200 },
  { id: 'ff-start', text: 'Float-adjusted total at start: €3,200 million', compute: () => ffStart, expected: 3200 },
  { id: 'ff-weight-beta', text: 'Beta float-adjusted weight: 37.5%', compute: () => 1200 / ffStart * 100, expected: 37.5 },
  { id: 'ff-weight-alpha', text: 'Alpha float-adjusted weight: 31.25%', compute: () => 1000 / ffStart * 100, expected: 31.25 },
  { id: 'ff-end', text: 'Float-adjusted total at end: €3,280 million', compute: () => ffEnd, expected: 3280 },
  { id: 'ff-return', text: 'Float-adjusted cap-weighted change: +2.50%', compute: () => pct(ffStart, ffEnd), expected: 2.5 },
  // Price vs. total return (dividends of 3% of the starting value, reinvested at year-end)
  { id: 'total-return', text: 'Price index +5% plus dividends worth 3% = total-return index +8%', compute: () => ((1000 * 1.05 + 1000 * 0.03) / 1000 - 1) * 100, expected: 8 },
];

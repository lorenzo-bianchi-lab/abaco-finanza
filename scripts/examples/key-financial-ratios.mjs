// Numeric examples in the "Key Financial Ratios Explained" guide
// (src/content/guides/key-financial-ratios.mdx).
// Gamma Tools Ltd. is the fictional toolmaker used in the balance sheet, income statement,
// cash flow statement, EBITDA, and ROE entries; € thousands unless stated; assumed tax rate
// of 25%, 1 million shares, assumed share price of €18, dividend of €0.50 per share.
// Delta Foods is a separate fictional supermarket chain with assumed ratios.

// Income statement
const revenue = 20000;
const costOfSales = 13000;
const grossProfit = revenue - costOfSales;
const operatingProfit = 2200; // EBIT
const da = 1000;
const ebitda = operatingProfit + da;
const interestExpense = 250;
const taxRate = 0.25;
const netIncome = 1500;

// Balance sheet at year-end (equity and receivables also a year earlier)
const inventories = 2500;
const receivables = 3000;
const receivablesOpen = 2700;
const cash = 1500;
const currentAssets = inventories + receivables + cash;
const nonCurrentAssets = 10000;
const totalAssets = currentAssets + nonCurrentAssets;
const currentLiabilities = 3000;
const bankLoans = 4000;
const equity = 10000;
const equityOpen = 9000;
const totalLiabilities = totalAssets - equity;

// Cash flow statement
const ocf = 2100;
const capex = 1200;
const fcf = ocf - capex;

// Market data
const shares = 1000; // thousand
const price = 18; // € per share
const dps = 0.5; // € per share
const eps = netIncome / shares;
const marketCap = shares * price;
const netDebt = bankLoans - cash;
const ev = marketCap + netDebt;

const pct = (x) => x * 100;

export default [
  // Inputs
  { id: 'gross-profit', text: 'Gross profit: 20,000 − 13,000 = 7,000', compute: () => grossProfit, expected: 7000 },
  { id: 'ebitda', text: 'EBITDA: 2,200 + 1,000 = 3,200', compute: () => ebitda, expected: 3200 },
  { id: 'current-assets', text: 'Current assets: 2,500 + 3,000 + 1,500 = 7,000', compute: () => currentAssets, expected: 7000 },
  { id: 'total-assets', text: 'Total assets: 17,000', compute: () => totalAssets, expected: 17000 },
  { id: 'total-liabilities', text: 'Total liabilities: 17,000 − 10,000 = 7,000', compute: () => totalLiabilities, expected: 7000 },
  // Liquidity
  { id: 'current-ratio', text: 'Current ratio: 7,000 / 3,000 = 2.33', compute: () => currentAssets / currentLiabilities, expected: 2.33 },
  { id: 'quick-assets', text: 'Quick assets: 7,000 − 2,500 = 4,500', compute: () => currentAssets - inventories, expected: 4500 },
  { id: 'quick-ratio', text: 'Quick ratio: 4,500 / 3,000 = 1.50', compute: () => (currentAssets - inventories) / currentLiabilities, expected: 1.5 },
  { id: 'cash-ratio', text: 'Cash ratio: 1,500 / 3,000 = 0.50', compute: () => cash / currentLiabilities, expected: 0.5 },
  // Solvency and leverage
  { id: 'de-total', text: 'Debt-to-equity on total liabilities: 7,000 / 10,000 = 0.70', compute: () => totalLiabilities / equity, expected: 0.7 },
  { id: 'de-loans', text: 'Debt-to-equity on bank loans: 4,000 / 10,000 = 0.40', compute: () => bankLoans / equity, expected: 0.4 },
  { id: 'net-debt', text: 'Net debt: 4,000 − 1,500 = 2,500', compute: () => netDebt, expected: 2500 },
  { id: 'net-debt-ebitda', text: 'Net debt to EBITDA: 2,500 / 3,200 = about 0.8', compute: () => netDebt / ebitda, expected: 0.8, tolerance: 0.05 },
  { id: 'net-debt-ebitda-under-1', text: 'Net debt is less than one year of EBITDA', compute: () => (netDebt < ebitda ? 1 : 0), expected: 1 },
  { id: 'interest-cover', text: 'Interest coverage: 2,200 / 250 = 8.8 times', compute: () => operatingProfit / interestExpense, expected: 8.8 },
  // Margins
  { id: 'gross-margin', text: 'Gross margin: 7,000 / 20,000 = 35.0%', compute: () => pct(grossProfit / revenue), expected: 35 },
  { id: 'ebitda-margin', text: 'EBITDA margin: 3,200 / 20,000 = 16.0%', compute: () => pct(ebitda / revenue), expected: 16 },
  { id: 'operating-margin', text: 'Operating margin: 2,200 / 20,000 = 11.0%', compute: () => pct(operatingProfit / revenue), expected: 11 },
  { id: 'net-margin', text: 'Net margin: 1,500 / 20,000 = 7.5%', compute: () => pct(netIncome / revenue), expected: 7.5 },
  { id: 'cents-gross', text: 'Gamma keeps 35 cents of each euro of sales after cost of sales', compute: () => (grossProfit / revenue) * 100, expected: 35 },
  { id: 'cents-net', text: 'Gamma keeps 7.5 cents of each euro of sales at the bottom line', compute: () => (netIncome / revenue) * 100, expected: 7.5 },
  // Returns
  { id: 'roe-end', text: 'ROE on year-end equity: 1,500 / 10,000 = 15.0%', compute: () => pct(netIncome / equity), expected: 15 },
  { id: 'avg-equity', text: 'Average equity: (9,000 + 10,000) / 2 = 9,500', compute: () => (equityOpen + equity) / 2, expected: 9500 },
  { id: 'roe-avg', text: 'ROE on average equity: 1,500 / 9,500 = 15.8%', compute: () => pct(netIncome / ((equityOpen + equity) / 2)), expected: 15.8, tolerance: 0.05 },
  { id: 'dupont', text: 'DuPont: 7.5% × 1.18 × 1.7 = 15%', compute: () => pct((netIncome / revenue) * (revenue / totalAssets) * (totalAssets / equity)), expected: 15 },
  { id: 'equity-multiplier', text: 'Equity multiplier: 17,000 / 10,000 = 1.7', compute: () => totalAssets / equity, expected: 1.7 },
  { id: 'roa', text: 'ROA: 1,500 / 17,000 = 8.8%', compute: () => pct(netIncome / totalAssets), expected: 8.8, tolerance: 0.05 },
  { id: 'roa-ebit', text: 'ROA on operating profit: 2,200 / 17,000 = 12.9%', compute: () => pct(operatingProfit / totalAssets), expected: 12.9, tolerance: 0.05 },
  { id: 'nopat', text: 'Operating profit after 25% tax: 2,200 × 0.75 = 1,650', compute: () => operatingProfit * (1 - taxRate), expected: 1650 },
  { id: 'invested-capital', text: 'Invested capital: 10,000 + 2,500 = 12,500', compute: () => equity + netDebt, expected: 12500 },
  { id: 'roic', text: 'ROIC: 1,650 / 12,500 = 13.2%', compute: () => pct((operatingProfit * (1 - taxRate)) / (equity + netDebt)), expected: 13.2 },
  // Efficiency
  { id: 'asset-turnover', text: 'Asset turnover: 20,000 / 17,000 = 1.18', compute: () => revenue / totalAssets, expected: 1.18 },
  { id: 'dso-end', text: 'Days sales outstanding: 3,000 / 20,000 × 365 = about 55 days', compute: () => (receivables / revenue) * 365, expected: 55, tolerance: 0.5 },
  { id: 'avg-receivables', text: 'Average receivables: (2,700 + 3,000) / 2 = 2,850', compute: () => (receivablesOpen + receivables) / 2, expected: 2850 },
  { id: 'dso-avg', text: 'DSO on average receivables: 2,850 / 20,000 × 365 = about 52 days', compute: () => (((receivablesOpen + receivables) / 2) / revenue) * 365, expected: 52, tolerance: 0.5 },
  { id: 'dio', text: 'Days inventory outstanding: 2,500 / 13,000 × 365 = about 70 days', compute: () => (inventories / costOfSales) * 365, expected: 70, tolerance: 0.5 },
  { id: 'dio-months', text: '70 days is a little over two months of stock', compute: () => (inventories / costOfSales) * 12, expected: 2.3, tolerance: 0.05 },
  // Market ratios
  { id: 'market-cap', text: 'Market capitalization: 1 million shares × €18 = €18 million', compute: () => marketCap, expected: 18000 },
  { id: 'eps', text: 'EPS: 1,500 / 1,000 thousand shares = €1.50', compute: () => eps, expected: 1.5 },
  { id: 'pe', text: 'P/E: €18 / €1.50 = 12', compute: () => price / eps, expected: 12 },
  { id: 'earnings-yield', text: 'Earnings yield: €1.50 / €18 = 8.3%', compute: () => pct(eps / price), expected: 8.3, tolerance: 0.05 },
  { id: 'dividend-yield', text: 'Dividend yield: €0.50 / €18 = 2.8%', compute: () => pct(dps / price), expected: 2.8, tolerance: 0.05 },
  { id: 'payout', text: 'Payout ratio: €0.50 / €1.50 = 33%', compute: () => pct(dps / eps), expected: 33, tolerance: 0.5 },
  { id: 'ev', text: 'Enterprise value: 18,000 + 2,500 = 20,500', compute: () => ev, expected: 20500 },
  { id: 'ev-ebitda', text: 'EV/EBITDA: 20,500 / 3,200 = about 6.4', compute: () => ev / ebitda, expected: 6.4, tolerance: 0.05 },
  { id: 'pb', text: 'Price-to-book: 18,000 / 10,000 = 1.8', compute: () => marketCap / equity, expected: 1.8 },
  { id: 'fcf', text: 'Free cash flow: 2,100 − 1,200 = 900', compute: () => fcf, expected: 900 },
  { id: 'fcf-yield', text: 'Free cash flow yield: 900 / 18,000 = 5.0%', compute: () => pct(fcf / marketCap), expected: 5 },
  { id: 'ocf-vs-ni', text: 'Operating cash flow of 2,100 exceeds net income of 1,500', compute: () => ocf - netIncome, expected: 600 },
  // Sector comparison: Delta Foods (assumed ratios)
  { id: 'delta-roe', text: 'Delta Foods ROE: 2% × 2.5 × 3 = 15%', compute: () => 2 * 2.5 * 3, expected: 15 },
];

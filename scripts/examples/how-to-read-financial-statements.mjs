// Numeric example in the guide "How to Read Financial Statements"
// (src/content/guides/how-to-read-financial-statements.mdx). Beta Ltd. is fictional; € thousands.

// Income statement
const revenue = 10000;
const materials = 4800;
const servicesLeases = 1800;
const personnel = 2000;
const otherOpex = 100;
const da = 400; // depreciation, amortization, write-downs
const netFinance = 100;
const taxes = 240;
const ebitda = revenue - materials - servicesLeases - personnel - otherOpex;
const ebit = ebitda - da;
const ebt = ebit - netFinance;
const netIncome = ebt - taxes;

// Balance sheet (December 31)
const intangibles = 300;
const ppe = 3700;
const inventories = 1500;
const receivables = 2200;
const cash = 500;
const equity = 3500;
const provisions = 100;
const tfr = 400;
const bankLong = 1800;
const bankShort = 400;
const payables = 1700;
const otherPayables = 300;
const fixedAssets = intangibles + ppe;
const currentAssets = inventories + receivables + cash;
const totalAssets = fixedAssets + currentAssets;
const totalLiabEquity = equity + provisions + tfr + bankLong + bankShort + payables + otherPayables;
const currentLiabilities = bankShort + payables + otherPayables;

// Reclassification
const nfp = bankLong + bankShort - cash;
const operatingWC = inventories + receivables - payables - otherPayables;
const investedCapital = fixedAssets + operatingWC - provisions - tfr;

// Cash flow statement
const wcIncrease = 360;
const operatingCF = netIncome + da - wcIncrease;
const capex = 700;
const newLoans = 200;
const dividends = 100;
const financingCF = newLoans - dividends;
const netCashChange = operatingCF - capex + financingCF;

export default [
  { id: 'ebitda', text: 'EBITDA: 10,000 − 4,800 − 1,800 − 2,000 − 100 = 1,300', compute: () => ebitda, expected: 1300 },
  { id: 'ebit', text: 'Operating profit (EBIT): 1,300 − 400 = 900', compute: () => ebit, expected: 900 },
  { id: 'ebt', text: 'Profit before tax: 900 − 100 = 800', compute: () => ebt, expected: 800 },
  { id: 'tax-rate', text: 'Taxes of 240 = 30% of profit before tax', compute: () => (taxes / ebt) * 100, expected: 30 },
  { id: 'net-income', text: 'Net profit: 800 − 240 = 560', compute: () => netIncome, expected: 560 },
  { id: 'fixed-assets', text: 'Fixed assets: 300 + 3,700 = 4,000', compute: () => fixedAssets, expected: 4000 },
  { id: 'current-assets', text: 'Current assets: 1,500 + 2,200 + 500 = 4,200', compute: () => currentAssets, expected: 4200 },
  { id: 'total-assets', text: 'Total assets: 8,200', compute: () => totalAssets, expected: 8200 },
  { id: 'balance', text: 'Total equity and liabilities: 8,200', compute: () => totalLiabEquity, expected: 8200 },
  { id: 'current-liabilities', text: 'Current liabilities: 400 + 1,700 + 300 = 2,400', compute: () => currentLiabilities, expected: 2400 },
  { id: 'equity-share', text: 'Equity covers 43% of assets: 3,500 / 8,200', compute: () => (equity / totalAssets) * 100, expected: 43, tolerance: 0.5 },
  { id: 'long-term-funding', text: 'Long-term funding 3,500 + 400 + 100 + 1,800 = 5,800 exceeds fixed assets of 4,000', compute: () => equity + tfr + provisions + bankLong, expected: 5800 },
  { id: 'operating-cf', text: 'Operating cash flow: 560 + 400 − 360 = 600', compute: () => operatingCF, expected: 600 },
  { id: 'free-cf', text: 'Operating cash flow minus investment: 600 − 700 = −100', compute: () => operatingCF - capex, expected: -100 },
  { id: 'financing-cf', text: 'Financing cash flow: 200 − 100 = 100', compute: () => financingCF, expected: 100 },
  { id: 'net-cash-change', text: 'Net change in cash: 600 − 700 + 100 = 0', compute: () => netCashChange, expected: 0 },
  { id: 'operating-wc', text: 'Operating working capital: 1,500 + 2,200 − 1,700 − 300 = 1,700', compute: () => operatingWC, expected: 1700 },
  { id: 'invested-capital', text: 'Net invested capital: 4,000 + 1,700 − 500 = 5,200', compute: () => investedCapital, expected: 5200 },
  { id: 'nfp', text: 'Net financial position (net debt): 1,800 + 400 − 500 = 1,700', compute: () => nfp, expected: 1700 },
  { id: 'sources-check', text: 'Equity + net debt: 3,500 + 1,700 = 5,200', compute: () => equity + nfp, expected: 5200 },
  { id: 'ebitda-margin', text: 'EBITDA margin: 1,300 / 10,000 = 13.0%', compute: () => (ebitda / revenue) * 100, expected: 13 },
  { id: 'ebit-margin', text: 'EBIT margin: 900 / 10,000 = 9.0%', compute: () => (ebit / revenue) * 100, expected: 9 },
  { id: 'net-margin', text: 'Net margin: 560 / 10,000 = 5.6%', compute: () => (netIncome / revenue) * 100, expected: 5.6 },
  { id: 'roe', text: 'ROE: 560 / 3,500 = 16.0%', compute: () => (netIncome / equity) * 100, expected: 16 },
  { id: 'roi', text: 'ROI: 900 / 5,200 = 17.3%', compute: () => (ebit / investedCapital) * 100, expected: 17.3, tolerance: 0.05 },
  { id: 'roa', text: 'ROA: 900 / 8,200 = 11.0%', compute: () => (ebit / totalAssets) * 100, expected: 11, tolerance: 0.05 },
  { id: 'current-ratio', text: 'Current ratio: 4,200 / 2,400 = 1.75', compute: () => currentAssets / currentLiabilities, expected: 1.75 },
  { id: 'quick-ratio', text: 'Quick ratio: 2,700 / 2,400 = 1.13', compute: () => (currentAssets - inventories) / currentLiabilities, expected: 1.13, tolerance: 0.006 },
  { id: 'nfp-ebitda', text: 'Net debt / EBITDA: 1,700 / 1,300 = 1.3', compute: () => nfp / ebitda, expected: 1.3, tolerance: 0.05 },
  { id: 'interest-cover', text: 'Interest coverage: 900 / 100 = 9 times', compute: () => ebit / netFinance, expected: 9 },
  { id: 'cost-of-debt', text: 'Average cost of debt: 100 / 2,200 = 4.5%', compute: () => (netFinance / (bankLong + bankShort)) * 100, expected: 4.5, tolerance: 0.05 },
];

// Numeric examples in the "Balance Sheet" term (src/content/terms/balance-sheet.mdx).
// Gamma Tools Ltd. is a fictional company; € thousands. The same company appears in the
// income-statement, ebitda and return-on-equity terms.

// Non-current assets
const ppe = 9000;
const intangibles = 1000;
// Current assets
const inventories = 2500;
const receivables = 3000;
const cash = 1500;
// Equity
const shareCapital = 1000;
const reserves = 7500;
const profitForYear = 1500;
// Non-current liabilities
const loansLong = 3500;
const provisions = 500; // employee benefits and provisions
// Current liabilities
const payables = 2000;
const loansShort = 500;
const taxOther = 500;

const nonCurrentAssets = ppe + intangibles;
const currentAssets = inventories + receivables + cash;
const totalAssets = nonCurrentAssets + currentAssets;
const equity = shareCapital + reserves + profitForYear;
const nonCurrentLiabilities = loansLong + provisions;
const currentLiabilities = payables + loansShort + taxOther;
const totalLiabilities = nonCurrentLiabilities + currentLiabilities;
const financialDebt = loansLong + loansShort;
const shares = 1000; // thousand shares
const price = 18; // assumed share price, €

// Equity roll-forward
const openingEquity = 9000;
const dividends = 500;

export default [
  { id: 'non-current-assets', text: 'Total non-current assets: 9,000 + 1,000 = 10,000', compute: () => nonCurrentAssets, expected: 10000 },
  { id: 'current-assets', text: 'Total current assets: 2,500 + 3,000 + 1,500 = 7,000', compute: () => currentAssets, expected: 7000 },
  { id: 'total-assets', text: 'Total assets: 17,000', compute: () => totalAssets, expected: 17000 },
  { id: 'equity', text: 'Total equity: 1,000 + 7,500 + 1,500 = 10,000', compute: () => equity, expected: 10000 },
  { id: 'non-current-liabilities', text: 'Total non-current liabilities: 3,500 + 500 = 4,000', compute: () => nonCurrentLiabilities, expected: 4000 },
  { id: 'current-liabilities', text: 'Total current liabilities: 2,000 + 500 + 500 = 3,000', compute: () => currentLiabilities, expected: 3000 },
  { id: 'total-liabilities', text: 'Total liabilities: 4,000 + 3,000 = 7,000', compute: () => totalLiabilities, expected: 7000 },
  { id: 'total-equity-liabilities', text: 'Total equity and liabilities: 10,000 + 7,000 = 17,000', compute: () => equity + totalLiabilities, expected: 17000 },
  { id: 'balances', text: 'The balance sheet balances: assets − (liabilities + equity) = 0', compute: () => totalAssets - (totalLiabilities + equity), expected: 0 },
  { id: 'working-capital', text: 'Working capital: 7,000 − 3,000 = 4,000', compute: () => currentAssets - currentLiabilities, expected: 4000 },
  { id: 'current-ratio', text: 'Current ratio: 7,000 / 3,000 = 2.33', compute: () => currentAssets / currentLiabilities, expected: 2.33 },
  { id: 'quick-ratio', text: 'Quick ratio: (7,000 − 2,500) / 3,000 = 1.50', compute: () => (currentAssets - inventories) / currentLiabilities, expected: 1.5 },
  { id: 'debt-to-equity-total', text: 'Debt-to-equity (total liabilities): 7,000 / 10,000 = 0.70', compute: () => totalLiabilities / equity, expected: 0.7 },
  { id: 'financial-debt', text: 'Bank loans: 3,500 + 500 = 4,000', compute: () => financialDebt, expected: 4000 },
  { id: 'debt-to-equity-financial', text: 'Debt-to-equity (bank loans only): 4,000 / 10,000 = 0.40', compute: () => financialDebt / equity, expected: 0.4 },
  { id: 'net-debt', text: 'Net debt: 4,000 − 1,500 = 2,500', compute: () => financialDebt - cash, expected: 2500 },
  { id: 'equity-ratio', text: 'Equity finances 58.8% of assets: 10,000 / 17,000', compute: () => (equity / totalAssets) * 100, expected: 58.8, tolerance: 0.05 },
  { id: 'book-value-per-share', text: 'Book value per share: €10,000 thousand / 1,000 thousand shares = €10', compute: () => equity / shares, expected: 10 },
  { id: 'market-cap', text: 'Market value at €18 a share: €18,000 thousand', compute: () => price * shares, expected: 18000 },
  { id: 'price-to-book', text: 'Price-to-book: 18,000 / 10,000 = 1.8', compute: () => (price * shares) / equity, expected: 1.8 },
  { id: 'market-gap', text: 'Market value exceeds book equity by 8,000', compute: () => price * shares - equity, expected: 8000 },
  { id: 'equity-rollforward', text: 'Equity roll-forward: 9,000 + 1,500 − 500 = 10,000', compute: () => openingEquity + profitForYear - dividends, expected: 10000 },
];

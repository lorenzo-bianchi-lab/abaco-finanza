// Numeric examples in the "Cash Flow Statement" term (src/content/terms/cash-flow-statement.mdx).
// Gamma Tools Ltd. is the fictional toolmaker used in the balance sheet, income statement,
// EBITDA, and ROE entries; € thousands; assumed tax rate of 25%. Opening balances are
// assumptions consistent with those entries (no asset disposals, provisions unchanged).

// Income statement for the year
const revenue = 20000;
const costOfSales = 13000;
const sellingExpenses = 2600;
const adminExpenses = 2200;
const operatingCosts = costOfSales + sellingExpenses + adminExpenses; // 17,800
const da = 1000;
const operatingProfit = revenue - operatingCosts; // 2,200
const interestIncome = 50;
const interestExpense = 250;
const profitBeforeTax = operatingProfit + interestIncome - interestExpense; // 2,000
const tax = profitBeforeTax * 0.25; // 500
const netIncome = profitBeforeTax - tax; // 1,500

// Balance sheet: start and end of the year
const open = { fixed: 9800, inventories: 2400, receivables: 2700, cash: 1600, equity: 9000, loans: 4500, provisions: 500, payables: 2000, otherPayables: 500 };
const close = { fixed: 10000, inventories: 2500, receivables: 3000, cash: 1500, equity: 10000, loans: 4000, provisions: 500, payables: 2000, otherPayables: 500 };
const assets = (b) => b.fixed + b.inventories + b.receivables + b.cash;
const claims = (b) => b.equity + b.loans + b.provisions + b.payables + b.otherPayables;

// Movements
const capex = close.fixed - open.fixed + da; // 1,200
const recIncrease = close.receivables - open.receivables; // 300
const invIncrease = close.inventories - open.inventories; // 100
const payChange = close.payables - open.payables; // 0
const wcIncrease = recIncrease + invIncrease - payChange; // 400
const loanRepayment = open.loans - close.loans; // 500
const dividends = open.equity + netIncome - close.equity; // 500

// Indirect method (interest and taxes paid within operating activities)
const ocf = netIncome + da - recIncrease - invIncrease + payChange;
const investing = -capex;
const financing = -loanRepayment - dividends;
const netChange = ocf + investing + financing;

// Direct method
const fromCustomers = revenue - recIncrease;
const toSuppliersAndStaff = operatingCosts - da + invIncrease - payChange;
const ocfDirect = fromCustomers - toSuppliersAndStaff - interestExpense + interestIncome - tax;

// Free cash flow
const fcf = ocf - capex;

// IFRS 18 categories from 2027: start from operating profit; interest paid to financing,
// interest received to investing; income taxes paid stay in operating activities.
const ocf18 = operatingProfit + da - wcIncrease - tax;
const investing18 = -capex + interestIncome;
const financing18 = -interestExpense - loanRepayment - dividends;

// Share count and assumed price (balance sheet and EBITDA entries)
const shares = 1000; // thousand
const price = 18;

export default [
  { id: 'opening-balance', text: 'Opening balance sheet balances: assets 16,500 = equity and liabilities 16,500', compute: () => assets(open) - claims(open), expected: 0 },
  { id: 'closing-balance', text: 'Closing balance sheet balances: total assets 17,000', compute: () => assets(close), expected: 17000 },
  { id: 'closing-claims', text: 'Closing equity and liabilities: 17,000', compute: () => claims(close), expected: 17000 },
  { id: 'operating-profit', text: 'Operating profit: 20,000 − 17,800 = 2,200', compute: () => operatingProfit, expected: 2200 },
  { id: 'net-income', text: 'Net income: 2,000 − 25% tax = 1,500', compute: () => netIncome, expected: 1500 },
  { id: 'capex', text: 'Purchases of equipment: 10,000 − 9,800 + 1,000 of D&A = 1,200', compute: () => capex, expected: 1200 },
  { id: 'dividends', text: 'Dividends paid: 9,000 + 1,500 − 10,000 = 500', compute: () => dividends, expected: 500 },
  { id: 'wc-increase', text: 'Working capital absorbed: receivables +300, inventories +100, payables unchanged = 400', compute: () => wcIncrease, expected: 400 },
  { id: 'ocf-indirect', text: 'Indirect method: 1,500 + 1,000 − 300 − 100 = 2,100', compute: () => ocf, expected: 2100 },
  { id: 'investing', text: 'Cash flow from investing activities: −1,200', compute: () => investing, expected: -1200 },
  { id: 'financing', text: 'Cash flow from financing activities: −500 − 500 = −1,000', compute: () => financing, expected: -1000 },
  { id: 'net-change', text: 'Net change in cash: 2,100 − 1,200 − 1,000 = −100', compute: () => netChange, expected: -100 },
  { id: 'cash-reconciles', text: 'Cash falls from 1,600 to 1,500, matching the net change of −100', compute: () => close.cash - open.cash - netChange, expected: 0 },
  { id: 'from-customers', text: 'Direct method: cash received from customers 20,000 − 300 = 19,700', compute: () => fromCustomers, expected: 19700 },
  { id: 'to-suppliers', text: 'Direct method: cash paid to suppliers and employees 17,800 − 1,000 + 100 = 16,900', compute: () => toSuppliersAndStaff, expected: 16900 },
  { id: 'ocf-direct', text: 'Direct method: 19,700 − 16,900 − 250 + 50 − 500 = 2,100', compute: () => ocfDirect, expected: 2100 },
  { id: 'methods-agree', text: 'Direct and indirect methods give the same operating cash flow', compute: () => ocfDirect - ocf, expected: 0 },
  { id: 'cash-vs-profit', text: 'Operating cash flow is 1.4 times net income: 2,100 / 1,500', compute: () => ocf / netIncome, expected: 1.4 },
  { id: 'fcf', text: 'Free cash flow: 2,100 − 1,200 = 900', compute: () => fcf, expected: 900 },
  { id: 'fcf-gap', text: 'Dividends and repayments of 1,000 exceed free cash flow of 900 by 100', compute: () => dividends + loanRepayment - fcf, expected: 100 },
  { id: 'fcf-per-share', text: 'Free cash flow per share: 900 / 1,000 thousand shares = €0.90', compute: () => fcf / shares, expected: 0.9 },
  { id: 'fcf-yield', text: 'Free cash flow yield at €18 a share: 0.90 / 18 = 5%', compute: () => (fcf / (shares * price)) * 100, expected: 5 },
  { id: 'ocf-ifrs18', text: 'IFRS 18 layout: 2,200 + 1,000 − 400 − 500 = 2,300', compute: () => ocf18, expected: 2300 },
  { id: 'investing-ifrs18', text: 'IFRS 18 layout: investing −1,200 + 50 = −1,150', compute: () => investing18, expected: -1150 },
  { id: 'financing-ifrs18', text: 'IFRS 18 layout: financing −250 − 500 − 500 = −1,250', compute: () => financing18, expected: -1250 },
  { id: 'net-change-ifrs18', text: 'IFRS 18 layout: net change in cash still −100', compute: () => ocf18 + investing18 + financing18, expected: -100 },
  { id: 'ocf-shift', text: 'Moving interest out of operating activities raises operating cash flow by 200', compute: () => ocf18 - ocf, expected: 200 },
];

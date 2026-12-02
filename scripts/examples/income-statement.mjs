// Numeric examples in the "Income Statement" term (src/content/terms/income-statement.mdx).
// Gamma Tools Ltd. is a fictional company; € thousands; assumed tax rate of 25%.

// By function
const revenue = 20000;
const costOfSales = 13000;
const selling = 2600;
const admin = 2200;
const interestIncome = 50; // interest on bank deposits (investing category under IFRS 18)
const interestExpense = 250; // interest on bank loans (financing category under IFRS 18)
const taxRate = 0.25;
const shares = 1000; // thousand shares

const grossProfit = revenue - costOfSales;
const operatingProfit = grossProfit - selling - admin;
const pbfit = operatingProfit + interestIncome;
const pbt = pbfit - interestExpense;
const tax = pbt * taxRate;
const netIncome = pbt - tax;

// By nature (same costs, different grouping)
const materials = 8000;
const personnel = 6000;
const servicesOther = 2800;
const da = 1000;
const ebitda = revenue - materials - personnel - servicesOther;
const operatingProfitNature = ebitda - da;

// Accrual vs. cash
const receivablesOpening = 2700;
const receivablesClosing = 3000;
const wcIncrease = 400;

export default [
  { id: 'gross-profit', text: 'Gross profit: 20,000 − 13,000 = 7,000', compute: () => grossProfit, expected: 7000 },
  { id: 'gross-margin', text: 'Gross margin: 7,000 / 20,000 = 35%', compute: () => (grossProfit / revenue) * 100, expected: 35 },
  { id: 'operating-profit', text: 'Operating profit: 7,000 − 2,600 − 2,200 = 2,200', compute: () => operatingProfit, expected: 2200 },
  { id: 'operating-margin', text: 'Operating margin: 2,200 / 20,000 = 11%', compute: () => (operatingProfit / revenue) * 100, expected: 11 },
  { id: 'pbfit', text: 'Profit before financing and income taxes: 2,200 + 50 = 2,250', compute: () => pbfit, expected: 2250 },
  { id: 'pbt', text: 'Profit before tax: 2,250 − 250 = 2,000', compute: () => pbt, expected: 2000 },
  { id: 'tax', text: 'Income tax at 25%: 500', compute: () => tax, expected: 500 },
  { id: 'net-income', text: 'Net income: 2,000 − 500 = 1,500', compute: () => netIncome, expected: 1500 },
  { id: 'net-margin', text: 'Net margin: 1,500 / 20,000 = 7.5%', compute: () => (netIncome / revenue) * 100, expected: 7.5 },
  { id: 'eps', text: 'EPS: €1,500 thousand / 1,000 thousand shares = €1.50', compute: () => netIncome / shares, expected: 1.5 },
  { id: 'costs-by-function', text: 'Operating costs by function: 13,000 + 2,600 + 2,200 = 17,800', compute: () => costOfSales + selling + admin, expected: 17800 },
  { id: 'costs-by-nature', text: 'Operating costs by nature: 8,000 + 6,000 + 2,800 + 1,000 = 17,800', compute: () => materials + personnel + servicesOther + da, expected: 17800 },
  { id: 'ebitda-nature', text: 'Subtotal before depreciation (by nature): 20,000 − 8,000 − 6,000 − 2,800 = 3,200', compute: () => ebitda, expected: 3200 },
  { id: 'operating-profit-nature', text: 'Operating profit by nature: 3,200 − 1,000 = 2,200 (same as by function)', compute: () => operatingProfitNature, expected: 2200 },
  { id: 'cash-collected', text: 'Cash collected from customers: 20,000 − (3,000 − 2,700) = 19,700', compute: () => revenue - (receivablesClosing - receivablesOpening), expected: 19700 },
  { id: 'operating-cash-flow', text: 'Operating cash flow: 1,500 + 1,000 − 400 = 2,100', compute: () => netIncome + da - wcIncrease, expected: 2100 },
];

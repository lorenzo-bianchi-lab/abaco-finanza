// Numeric examples in the "EBITDA" term (src/content/terms/ebitda.mdx).
// Gamma Tools Ltd. is a fictional company; € thousands; assumed tax rate of 25%,
// assumed share price of €18. The lease example uses a separate fictional retailer.

const revenue = 20000;
const operatingProfit = 2200;
const da = 1000;
const interestExpense = 250;
const interestIncome = 50;
const tax = 500;
const netIncome = 1500;
const netFinance = interestExpense - interestIncome;

const ebitdaFromOp = operatingProfit + da;
const ebitdaFromNi = netIncome + tax + netFinance + da;

// Valuation
const shares = 1000; // thousand
const price = 18;
const marketCap = shares * price;
const loans = 4000;
const cash = 1500;
const netDebt = loans - cash;
const ev = marketCap + netDebt;

// EBITDA to cash
const wcIncrease = 400;
const ocf = ebitdaFromOp - wcIncrease - tax - netFinance;
const capex = 1200;
const fcf = ocf - capex;
const loanRepayment = 500;
const dividends = 500;

// IFRS 16 lease: five annual payments of 1,000 at year-end, discount rate 5%
const pay = 1000;
const r = 0.05;
const n = 5;
const leaseLiability = (pay * (1 - (1 + r) ** -n)) / r;
const dep1 = leaseLiability / n;
const int1 = leaseLiability * r;

export default [
  { id: 'net-finance', text: 'Net finance costs: 250 − 50 = 200', compute: () => netFinance, expected: 200 },
  { id: 'ebitda-from-op', text: 'EBITDA from operating profit: 2,200 + 1,000 = 3,200', compute: () => ebitdaFromOp, expected: 3200 },
  { id: 'ebitda-from-ni', text: 'EBITDA from net income: 1,500 + 500 + 200 + 1,000 = 3,200', compute: () => ebitdaFromNi, expected: 3200 },
  { id: 'ebitda-margin', text: 'EBITDA margin: 3,200 / 20,000 = 16%', compute: () => (ebitdaFromOp / revenue) * 100, expected: 16 },
  { id: 'market-cap', text: 'Market capitalization: 1,000 thousand shares × €18 = 18,000', compute: () => marketCap, expected: 18000 },
  { id: 'net-debt', text: 'Net debt: 4,000 − 1,500 = 2,500', compute: () => netDebt, expected: 2500 },
  { id: 'ev', text: 'Enterprise value: 18,000 + 2,500 = 20,500', compute: () => ev, expected: 20500 },
  { id: 'ev-ebitda', text: 'EV/EBITDA: 20,500 / 3,200 = 6.4', compute: () => ev / ebitdaFromOp, expected: 6.4, tolerance: 0.05 },
  { id: 'net-debt-ebitda', text: 'Net debt / EBITDA: 2,500 / 3,200 = 0.8', compute: () => netDebt / ebitdaFromOp, expected: 0.8, tolerance: 0.05 },
  { id: 'ocf', text: 'Operating cash flow: 3,200 − 400 − 500 − 200 = 2,100', compute: () => ocf, expected: 2100 },
  { id: 'ocf-share', text: 'Operating cash flow is about 66% of EBITDA: 2,100 / 3,200', compute: () => (ocf / ebitdaFromOp) * 100, expected: 66, tolerance: 0.5 },
  { id: 'fcf', text: 'Free cash flow: 2,100 − 1,200 = 900', compute: () => fcf, expected: 900 },
  { id: 'cash-change', text: 'After repaying 500 of loans and paying 500 of dividends, cash falls by 100', compute: () => fcf - loanRepayment - dividends, expected: -100 },
  { id: 'lease-liability', text: 'Lease liability: present value of 5 × 1,000 at 5% = about 4,329', compute: () => leaseLiability, expected: 4329, tolerance: 0.5 },
  { id: 'lease-dep', text: 'Year-1 depreciation of the right-of-use asset: about 866', compute: () => dep1, expected: 866, tolerance: 0.5 },
  { id: 'lease-int', text: 'Year-1 interest on the lease liability: about 216', compute: () => int1, expected: 216, tolerance: 0.5 },
  { id: 'lease-total', text: 'Year-1 lease expense under IFRS 16: about 1,082, above the rent of 1,000', compute: () => dep1 + int1, expected: 1082, tolerance: 0.5 },
  { id: 'lease-ebitda', text: 'EBITDA rises by the full rent of 1,000 when rent becomes depreciation and interest', compute: () => pay, expected: 1000 },
];

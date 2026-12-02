// Checks for the /tools/ calculators (src/lib/calculators.ts).
// Expected values were computed independently with closed-form formulas (Python) and
// match the worked examples shown on the calculator pages.
import {
  compoundInterest,
  emergencyFund,
  inflation,
  investmentReturn,
  loanPayment,
  mortgage,
  savingsGoal,
} from '../../src/lib/calculators.ts';

const ci = (initial, monthly, annualRate, years, periodsPerYear) =>
  compoundInterest({ initial, monthly, annualRate, years, periodsPerYear });
const m = mortgage(250000, 50000, 0.03, 25);
const goal = savingsGoal(20000, 2000, 5, 0.04);
const inf = inflation(1000, 0.02, 10, 0.03);
const ret = investmentReturn(10000, 16000, 5);
const ef = emergencyFund([900, 150, 400, 150, 100, 0, 100], 6, 3000, 300);

export default [
  // Compound interest: same figures as the Compound Interest term
  { id: 'ci-yearly', text: '€10,000 at 4% compounded yearly, 10 years: €14,802.44', compute: () => ci(10000, 0, 0.04, 10, 1).futureValue, expected: 14802.44 },
  { id: 'ci-quarterly', text: '€10,000 at 4% compounded quarterly, 10 years: €14,888.64', compute: () => ci(10000, 0, 0.04, 10, 4).futureValue, expected: 14888.64 },
  { id: 'ci-monthly', text: '€10,000 at 4% compounded monthly, 10 years: €14,908.33', compute: () => ci(10000, 0, 0.04, 10, 12).futureValue, expected: 14908.33 },
  { id: 'ci-default', text: 'Default example: €10,000 + €200/month at 5% monthly, 20 years: €109,333.14', compute: () => ci(10000, 200, 0.05, 20, 12).futureValue, expected: 109333.14 },
  { id: 'ci-default-contrib', text: 'Default example: total contributions €58,000', compute: () => ci(10000, 200, 0.05, 20, 12).totalContributed, expected: 58000 },
  { id: 'ci-default-growth', text: 'Default example: interest earned €51,333.14', compute: () => ci(10000, 200, 0.05, 20, 12).totalGrowth, expected: 51333.14 },
  { id: 'ci-rows', text: 'Year-by-year table has 20 rows', compute: () => ci(10000, 200, 0.05, 20, 12).rows.length, expected: 20 },
  { id: 'ci-ear-monthly', text: 'Effective annual rate of 5% compounded monthly: 5.12%', compute: () => ci(1, 0, 0.05, 1, 12).effectiveRate * 100, expected: 5.12 },
  { id: 'ci-ear-daily', text: 'Effective annual rate of 5% compounded daily: 5.13%', compute: () => ci(1, 0, 0.05, 1, 365).effectiveRate * 100, expected: 5.13 },
  // Mortgage
  { id: 'loan-payment', text: '€200,000 at 3% over 25 years: monthly payment €948.42', compute: () => loanPayment(200000, 0.03, 300), expected: 948.42 },
  { id: 'loan-zero-rate', text: 'At 0%: €120,000 over 10 years = €1,000 a month', compute: () => loanPayment(120000, 0, 120), expected: 1000 },
  { id: 'mortgage-loan', text: 'Price €250,000, down payment €50,000: loan €200,000', compute: () => m.loan, expected: 200000 },
  { id: 'mortgage-ltv', text: 'Loan-to-value 80%', compute: () => m.loanToValue * 100, expected: 80 },
  { id: 'mortgage-total-interest', text: 'Total interest €84,526.79', compute: () => m.totalInterest, expected: 84526.79 },
  { id: 'mortgage-total-paid', text: 'Total of payments €284,526.79', compute: () => m.totalPaid, expected: 284526.79 },
  { id: 'mortgage-principal-sum', text: 'Principal repaid over the schedule adds up to the loan', compute: () => m.schedule.reduce((a, r) => a + r.principalPaid, 0), expected: 200000, tolerance: 0.01 },
  { id: 'mortgage-first-interest', text: 'First month: €500 of the payment is interest (€200,000 × 3% ÷ 12)', compute: () => 200000 * 0.03 / 12, expected: 500 },
  { id: 'mortgage-first-principal', text: 'First month: €448.42 reduces the debt', compute: () => m.payment - 200000 * 0.03 / 12, expected: 448.42 },
  { id: 'mortgage-final-balance', text: 'Balance after the last payment: €0', compute: () => m.schedule.at(-1).balance, expected: 0, tolerance: 0.01 },
  // Savings goal
  { id: 'goal-current-grows', text: '€2,000 at 4% for 5 years grows to €2,433.31', compute: () => goal.currentGrows, expected: 2433.31 },
  { id: 'goal-monthly', text: '€20,000 goal in 5 years at 4%: save €265.44 a month', compute: () => goal.monthly, expected: 265.44 },
  { id: 'goal-deposits', text: 'Total new deposits €15,926.52', compute: () => goal.totalDeposits, expected: 15926.52 },
  { id: 'goal-growth', text: 'Investment growth €2,073.48', compute: () => goal.growth, expected: 2073.48 },
  { id: 'goal-on-track', text: 'Goal already covered when current savings suffice: €0 a month', compute: () => savingsGoal(1000, 1000, 3, 0.02).monthly, expected: 0 },
  // Inflation
  { id: 'inf-future-cost', text: '€1,000 basket at 2% for 10 years costs €1,218.99', compute: () => inf.futureCost, expected: 1218.99 },
  { id: 'inf-real-value', text: '€1,000 is worth €820.35 in today’s money after 10 years at 2%', compute: () => inf.realValue, expected: 820.35 },
  { id: 'inf-loss', text: 'Purchasing power lost: 17.97%', compute: () => inf.purchasingPowerLoss * 100, expected: 17.97 },
  { id: 'inf-real-return', text: '3% nominal return with 2% inflation: real return 0.98%', compute: () => inf.realReturn * 100, expected: 0.98 },
  { id: 'inf-savings-real', text: '€1,000 earning 3% for 10 years is worth €1,102.48 in today’s money', compute: () => inf.savingsRealValue, expected: 1102.48 },
  // Investment return
  { id: 'ret-total', text: '€10,000 → €16,000: total return 60%', compute: () => ret.totalReturn * 100, expected: 60 },
  { id: 'ret-cagr', text: 'Over 5 years: annualized return (CAGR) 9.86%', compute: () => ret.cagr * 100, expected: 9.86 },
  { id: 'ret-r72', text: 'Rule of 72 doubling time: 7.3 years', compute: () => ret.doublingRule72, expected: 7.3, tolerance: 0.05 },
  { id: 'ret-exact', text: 'Exact doubling time: 7.4 years', compute: () => ret.doublingExact, expected: 7.4, tolerance: 0.05 },
  { id: 'ret-income', text: 'With €1,000 of income received: CAGR 11.20%', compute: () => investmentReturn(10000, 16000, 5, 1000).cagr * 100, expected: 11.2 },
  // Emergency fund
  { id: 'ef-monthly', text: 'Essential expenses: €1,800 a month', compute: () => ef.monthlyEssentials, expected: 1800 },
  { id: 'ef-target', text: 'Six months of essentials: €10,800', compute: () => ef.target, expected: 10800 },
  { id: 'ef-gap', text: 'Gap with €3,000 saved: €7,800', compute: () => ef.gap, expected: 7800 },
  { id: 'ef-essentials-sum', text: '€900 + €150 + €400 + €150 + €100 + €100 = €1,800', compute: () => 900 + 150 + 400 + 150 + 100 + 100, expected: 1800 },
  { id: 'ef-months', text: 'At €300 a month: 26 months to reach the target', compute: () => ef.monthsToTarget, expected: 26 },
  { id: 'ef-months-years', text: '26 months = 2 years and 2 months', compute: () => Math.floor(26 / 12) * 100 + (26 % 12), expected: 202 },
];

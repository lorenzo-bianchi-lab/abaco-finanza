// Numeric examples in the guide "How to Manage and Reduce Debt" (src/content/guides/manage-and-reduce-debt.mdx).
// Fictional household (Marco), three debts with fixed nominal rates, interest charged monthly on the balance,
// no fees, no new borrowing, extra payments allowed without penalty. Budget for debts: €600 a month.
const DEBTS = [
  { name: 'card', bal: 3000, rate: 0.18, min: 90 }, // revolving credit card
  { name: 'loan', bal: 7000, rate: 0.09, min: 220 }, // personal loan
  { name: 'appliance', bal: 1500, rate: 0.07, min: 75 }, // installment loan for an appliance
];
const BUDGET = 600;
const NET_INCOME = 2000;

function simulate(budget, order) {
  const d = DEBTS.map((x) => ({ ...x, paidOff: null }));
  let month = 0;
  let interest = 0;
  while (d.some((x) => x.bal > 1e-9) && month < 1000) {
    month++;
    for (const x of d) if (x.bal > 1e-9) { const int = (x.bal * x.rate) / 12; x.bal += int; interest += int; }
    let avail = budget;
    for (const x of d) if (x.bal > 1e-9) { const p = Math.min(x.min, x.bal); x.bal -= p; avail -= p; }
    for (const name of order) {
      const x = d.find((y) => y.name === name);
      if (x.bal > 1e-9 && avail > 0) { const p = Math.min(avail, x.bal); x.bal -= p; avail -= p; }
    }
    for (const x of d) if (x.bal <= 1e-9 && x.paidOff === null) x.paidOff = month;
  }
  return { month, interest, paidOff: Object.fromEntries(d.map((x) => [x.name, x.paidOff])) };
}

const minimums = DEBTS.reduce((s, x) => s + x.min, 0);
const total = DEBTS.reduce((s, x) => s + x.bal, 0);
const avalanche = simulate(BUDGET, ['card', 'loan', 'appliance']);
const snowball = simulate(BUDGET, ['appliance', 'card', 'loan']);
const minOnly = simulate(minimums, []);
const pay = (P, i, n) => (P * i) / (1 - (1 + i) ** -n);
const consol = (rate, n) => { const m = pay(total, rate / 12, n); return { m, interest: m * n - total }; };

export default [
  // The list of debts
  { id: 'total-debt', text: 'Total debt: €11,500', compute: () => total, expected: 11500 },
  { id: 'min-total', text: 'Required monthly payments: €385', compute: () => minimums, expected: 385 },
  { id: 'extra', text: 'Extra available: €600 − €385 = €215', compute: () => BUDGET - minimums, expected: 215 },
  { id: 'dti-min', text: 'Required payments: 19.25% of €2,000 net income', compute: () => (minimums / NET_INCOME) * 100, expected: 19.25 },
  { id: 'dti-budget', text: '€600 is 30% of €2,000 net income', compute: () => (BUDGET / NET_INCOME) * 100, expected: 30 },
  { id: 'card-monthly-interest', text: 'First month of card interest: €3,000 × 18% ÷ 12 = €45', compute: () => (3000 * 0.18) / 12, expected: 45 },
  // Avalanche
  { id: 'av-first', text: 'Avalanche: first debt (card) cleared in month 11', compute: () => avalanche.paidOff.card, expected: 11 },
  { id: 'av-months', text: 'Avalanche: debt-free in 21 months', compute: () => avalanche.month, expected: 21 },
  { id: 'av-interest', text: 'Avalanche: total interest €1,084.21', compute: () => avalanche.interest, expected: 1084.21 },
  // Snowball
  { id: 'sn-first', text: 'Snowball: first debt (appliance) cleared in month 6', compute: () => snowball.paidOff.appliance, expected: 6 },
  { id: 'sn-card', text: 'Snowball: card cleared in month 14', compute: () => snowball.paidOff.card, expected: 14 },
  { id: 'sn-months', text: 'Snowball: debt-free in 22 months', compute: () => snowball.month, expected: 22 },
  { id: 'sn-interest', text: 'Snowball: total interest €1,185.41', compute: () => snowball.interest, expected: 1185.41 },
  { id: 'gap', text: 'Avalanche saves about €101', compute: () => snowball.interest - avalanche.interest, expected: 101, tolerance: 0.5 },
  { id: 'first-win-gap', text: 'Snowball clears its first debt 5 months earlier', compute: () => avalanche.paidOff.card - snowball.paidOff.appliance, expected: 5 },
  // Minimums only
  { id: 'min-months', text: 'Minimum payments only: debt-free in 47 months', compute: () => minOnly.month, expected: 47 },
  { id: 'min-interest', text: 'Minimum payments only: total interest €2,317.54', compute: () => minOnly.interest, expected: 2317.54 },
  { id: 'min-card', text: 'Minimum payments only: card takes 47 months', compute: () => minOnly.paidOff.card, expected: 47 },
  { id: 'min-first', text: 'Minimum payments only: first debt (appliances) cleared in month 22', compute: () => minOnly.paidOff.appliance, expected: 22 },
  {
    id: 'roughly-halve',
    text: 'Both strategies roughly halve the interest (between 45% and 52% of the minimum-only total) (1 = true)',
    compute: () => [avalanche, snowball].every((s) => s.interest / minOnly.interest > 0.45 && s.interest / minOnly.interest < 0.52) ? 1 : 0,
    expected: 1,
  },
  {
    id: 'two-years-sooner',
    text: 'Both strategies end the debt more than two years (24 months) sooner (1 = true)',
    compute: () => (minOnly.month - avalanche.month > 24 && minOnly.month - snowball.month > 24 ? 1 : 0),
    expected: 1,
  },
  { id: 'av-month-gap', text: 'Avalanche finishes one month sooner than snowball', compute: () => snowball.month - avalanche.month, expected: 1 },
  // Consolidation
  { id: 'cons-60-payment', text: 'Consolidation, 10% over 60 months: €244.34 a month', compute: () => consol(0.1, 60).m, expected: 244.34 },
  { id: 'cons-60-interest', text: 'Consolidation, 10% over 60 months: €3,160.46 of interest', compute: () => consol(0.1, 60).interest, expected: 3160.46 },
  { id: 'cons-24-payment', text: 'Consolidation, 10% over 24 months: €530.67 a month', compute: () => consol(0.1, 24).m, expected: 530.67 },
  { id: 'cons-24-interest', text: 'Consolidation, 10% over 24 months: €1,236.00 of interest', compute: () => consol(0.1, 24).interest, expected: 1236 },
  { id: 'cons-vs-av', text: '60-month consolidation costs about 2.9 times the avalanche interest', compute: () => consol(0.1, 60).interest / avalanche.interest, expected: 2.9, tolerance: 0.05 },
  {
    id: 'weighted-rate',
    text: 'Weighted average rate of the three debts: 11.09%',
    compute: () => (DEBTS.reduce((s, x) => s + x.bal * x.rate, 0) / total) * 100,
    expected: 11.09,
  },
  // Rule of 72 on the card
  { id: 'r72-card', text: 'At 18%, an unpaid balance doubles in about 72 ÷ 18 = 4 years', compute: () => 72 / 18, expected: 4 },
  // Usury thresholds, fourth quarter of 2026 (Bank of Italy press release of September 30, 2026)
  { id: 'usury-personal', text: 'Personal loans: 12.08% × 1.25 + 4 = 19.10%', compute: () => Math.min(12.08 * 1.25 + 4, 12.08 + 8), expected: 19.1 },
  { id: 'usury-revolving-raw', text: 'Revolving: 16.50% × 1.25 + 4 = 24.625%, above the 8-point cap', compute: () => 16.5 * 1.25 + 4, expected: 24.625 },
  { id: 'usury-revolving', text: 'Revolving: capped at 16.50% + 8 = 24.50%', compute: () => Math.min(16.5 * 1.25 + 4, 16.5 + 8), expected: 24.5 },
  { id: 'usury-mortgage', text: 'Fixed-rate mortgages: 4.52% × 1.25 + 4 = 9.65%', compute: () => Math.min(4.52 * 1.25 + 4, 4.52 + 8), expected: 9.65 },
];

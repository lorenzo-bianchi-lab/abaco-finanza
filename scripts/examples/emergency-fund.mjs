// Numeric examples in the "Emergency Fund" term (src/content/terms/emergency-fund.mdx).
// Fictional saver, Elena; hypothetical monthly figures in euros; no interest or taxes unless stated.
// Deposit insurance limit: €100,000 per depositor per bank (FITD; European Commission, as of December 2026).

const essentials = { rent: 800, utilities: 150, groceries: 350, transport: 100, insurancePhone: 100, loanPayment: 100 };
const monthly = Object.values(essentials).reduce((a, b) => a + b, 0);
const target = (months) => monthly * months;
const monthsToSave = (goal, perMonth) => Math.ceil(goal / perMonth);
const LIMIT = 100000;

export default [
  { id: 'essentials', text: 'Essential monthly expenses: 800 + 150 + 350 + 100 + 100 + 100 = €1,600', compute: () => monthly, expected: 1600 },
  { id: 'target-3', text: 'Three months of essentials: €4,800', compute: () => target(3), expected: 4800 },
  { id: 'target-6', text: 'Six months of essentials: €9,600', compute: () => target(6), expected: 9600 },
  { id: 'starter-1', text: 'Starter goal of one month: €1,600', compute: () => target(1), expected: 1600 },
  { id: 'months-300-3', text: '€300 a month reaches €4,800 in 16 months', compute: () => monthsToSave(target(3), 300), expected: 16 },
  { id: 'months-300-6', text: '€300 a month reaches €9,600 in 32 months', compute: () => monthsToSave(target(6), 300), expected: 32 },
  { id: 'months-400-6', text: '€400 a month reaches €9,600 in 24 months', compute: () => monthsToSave(target(6), 400), expected: 24 },
  { id: 'starter-months', text: '€300 a month reaches the €1,600 starter goal in 6 months', compute: () => monthsToSave(target(1), 300), expected: 6 },
  // Inflation trade-off: €9,600 earning nothing, 2% inflation for one year.
  { id: 'real-value', text: '€9,600 with no interest and 2% inflation: about €9,412 in today’s money after a year', compute: () => target(6) / 1.02, expected: 9412, tolerance: 0.5 },
  { id: 'real-loss', text: 'Loss of purchasing power: about €188', compute: () => target(6) - target(6) / 1.02, expected: 188, tolerance: 0.5 },
  // Deposit insurance
  { id: 'covered', text: '€130,000 at one bank: €100,000 covered', compute: () => Math.min(130000, LIMIT), expected: 100000 },
  { id: 'uncovered', text: '€130,000 at one bank: €30,000 not covered by the guarantee scheme', compute: () => 130000 - Math.min(130000, LIMIT), expected: 30000 },
];

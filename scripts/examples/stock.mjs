// Numerical checks for the term "Stock" (src/content/terms/stock.mdx).
// Fictional Delta Mobility: 200 shares bought at €25; fees and taxes ignored.
const shares = 200;
const buy = 25;
const invested = shares * buy;
const totalReturn = (p1, divPerShare) => ((shares * (p1 - buy) + shares * divPerShare) / invested) * 100;

export default [
  { id: 'invested', text: '200 shares × €25 = €5,000', compute: () => invested, expected: 5000 },
  { id: 'good-dividend', text: 'Good year: €0.75 × 200 shares = €150 in dividends', compute: () => shares * 0.75, expected: 150 },
  { id: 'good-gain', text: 'Good year: price from €25 to €27.50 = €500 capital gain', compute: () => shares * (27.5 - buy), expected: 500 },
  { id: 'good-total', text: 'Good year: (€500 + €150) ÷ €5,000 = 13%', compute: () => totalReturn(27.5, 0.75), expected: 13 },
  { id: 'bad-value', text: 'Bad year: 200 shares × €15 = €3,000', compute: () => shares * 15, expected: 3000 },
  { id: 'bad-loss', text: 'Bad year: loss of €2,000', compute: () => invested - shares * 15, expected: 2000 },
  { id: 'bad-pct', text: 'Bad year: −40%', compute: () => totalReturn(15, 0), expected: -40 },
  { id: 'recovery', text: 'From €15 back to €25 requires a rise of about 66.7%', compute: () => (buy / 15 - 1) * 100, expected: 66.7, tolerance: 0.05 },
  { id: 'failure', text: 'Failure: shares worthless, −100% (loss of €5,000)', compute: () => totalReturn(0, 0), expected: -100 },
];

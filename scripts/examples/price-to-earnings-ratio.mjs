// Numerical checks for the term "Price-to-Earnings (P/E) Ratio".
// Fictional company Alpha Corp.: net profit €30 million, 20 million shares, share price €18.
const price = 18;
const shares = 20e6;
const profit = 30e6;
const oneOff = 6e6;
const expectedProfit = 27e6;
const loss = -4e6;

const eps = profit / shares;
const recurringEps = (profit - oneOff) / shares;
const forwardEps = expectedProfit / shares;

export default [
  { id: 'eps', text: 'EPS: €30 million ÷ 20 million shares = €1.50', compute: () => eps, expected: 1.5 },
  { id: 'trailing-pe', text: 'Trailing P/E: €18 ÷ €1.50 = 12', compute: () => price / eps, expected: 12 },
  { id: 'market-cap', text: 'Market capitalization: €18 × 20 million shares = €360 million', compute: () => (price * shares) / 1e6, expected: 360 },
  { id: 'pe-from-market-cap', text: '€360 million ÷ €30 million of profit = 12', compute: () => (price * shares) / profit, expected: 12 },
  { id: 'earnings-yield', text: 'Earnings yield: €1.50 ÷ €18 = 8.33%', compute: () => (eps / price) * 100, expected: 8.33 },
  { id: 'recurring-profit', text: 'Recurring profit: €30 million − €6 million = €24 million', compute: () => (profit - oneOff) / 1e6, expected: 24 },
  { id: 'recurring-eps', text: 'Recurring EPS: €24 million ÷ 20 million shares = €1.20', compute: () => recurringEps, expected: 1.2 },
  { id: 'adjusted-pe', text: 'Adjusted P/E: €18 ÷ €1.20 = 15', compute: () => price / recurringEps, expected: 15 },
  { id: 'forward-eps', text: 'Forward EPS: €27 million ÷ 20 million shares = €1.35', compute: () => forwardEps, expected: 1.35 },
  { id: 'forward-pe', text: 'Forward P/E: €18 ÷ €1.35, about 13.3', compute: () => price / forwardEps, expected: 13.3, tolerance: 0.05 },
  { id: 'loss-eps', text: 'A €4 million loss gives EPS of −€0.20', compute: () => loss / shares, expected: -0.2 },
  { id: 'negative-pe', text: 'P/E with a loss: €18 ÷ (−€0.20) = −90', compute: () => price / (loss / shares), expected: -90 },
  { id: 'ey-pe-20', text: 'A P/E of 20 corresponds to an earnings yield of 5%', compute: () => (1 / 20) * 100, expected: 5 },
  { id: 'ey-pe-10', text: 'A P/E of 10 corresponds to an earnings yield of 10%', compute: () => (1 / 10) * 100, expected: 10 },
  { id: 'peg-1', text: 'PEG: P/E of 20 with expected growth of 10% = 2', compute: () => 20 / 10, expected: 2 },
  { id: 'peg-2', text: 'PEG: P/E of 30 with expected growth of 30% = 1', compute: () => 30 / 30, expected: 1 },
];

// Numerical checks for the term "Exchange-Traded Fund (ETF)".
const fv = (capital, rate, years) => capital * (1 + rate) ** years;
const etfFinal = fv(10000, 0.05 - 0.002, 10);
const activeFinal = fv(10000, 0.05 - 0.018, 10);

export default [
  { id: 'commission-500', text: 'A flat €5 commission on a €500 purchase costs 1%', compute: () => (5 / 500) * 100, expected: 1 },
  { id: 'commission-5000', text: 'A flat €5 commission on a €5,000 purchase costs 0.1%', compute: () => (5 / 5000) * 100, expected: 0.1 },
  { id: 'tracking-difference', text: 'ETF +5.78% vs. index +6.00%: tracking difference −0.22 percentage points', compute: () => 5.78 - 6.0, expected: -0.22 },
  { id: 'net-return-etf', text: '5% gross return − 0.20% costs = 4.80% net', compute: () => 5 - 0.2, expected: 4.8 },
  { id: 'net-return-active', text: '5% gross return − 1.80% costs = 3.20% net', compute: () => 5 - 1.8, expected: 3.2 },
  { id: 'final-etf', text: '€10,000 at 4.80% for 10 years: about €15,981', compute: () => etfFinal, expected: 15981, tolerance: 0.5 },
  { id: 'final-active', text: '€10,000 at 3.20% for 10 years: about €13,702', compute: () => activeFinal, expected: 13702, tolerance: 0.5 },
  { id: 'cost-gap', text: 'Gap between the two final values: about €2,279', compute: () => etfFinal - activeFinal, expected: 2279, tolerance: 0.5 },
  { id: 'index-two-days', text: 'Index +10% then −10%: from 100 to 99', compute: () => 100 * 1.1 * 0.9, expected: 99 },
  { id: 'index-change', text: 'Index change over two days: −1%', compute: () => (100 * 1.1 * 0.9) / 100 * 100 - 100, expected: -1 },
  { id: 'lev-day-one', text: '2x leveraged ETF after day one: 120', compute: () => 100 * (1 + 2 * 0.1), expected: 120 },
  { id: 'lev-day-two', text: '2x leveraged ETF after day two: 96', compute: () => 100 * (1 + 2 * 0.1) * (1 - 2 * 0.1), expected: 96 },
  { id: 'lev-change', text: '2x leveraged ETF change over two days: −4%, not −2%', compute: () => 100 * 1.2 * 0.8 - 100, expected: -4 },
];

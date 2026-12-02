// Numeric examples in the guide "How to Choose an ETF" (src/content/guides/how-to-choose-an-etf.mdx).
// Hypothetical funds and rates; constant returns; no commissions or stamp duty unless stated.
const C = 10000;
const fv = (rate, years) => C * (1 + rate) ** years;

// Tracking difference example: index +6% a year for 10 years.
const index = fv(0.06, 10);
const etfX = fv(0.06 - 0.001, 10); // tracking difference −0.10 points
const etfY = fv(0.06 - 0.004, 10); // tracking difference −0.40 points

// Accumulating vs. distributing: 5% total return (3% price, 2% income), 26% tax, 10 years.
const tax = 0.26;
const acc = fv(0.05, 10);
const accTax = (acc - C) * tax;
const accNet = acc - accTax;
let dist = C;
let cost = C;
let taxPaid = 0;
for (let year = 0; year < 10; year++) {
  const income = dist * 0.02;
  const t = income * tax;
  taxPaid += t;
  dist = dist * 1.03 + income - t; // net payout reinvested
  cost += income - t;
}
const distNet = dist - (dist - cost) * tax;

export default [
  // Costs and tracking difference
  { id: 'index-10y', text: 'Index at 6% for 10 years: about €17,908', compute: () => index, expected: 17908, tolerance: 0.5 },
  { id: 'etf-x-rate', text: 'ETF X: 6% − 0.10 points = 5.90% a year', compute: () => 6 - 0.1, expected: 5.9 },
  { id: 'etf-y-rate', text: 'ETF Y: 6% − 0.40 points = 5.60% a year', compute: () => 6 - 0.4, expected: 5.6 },
  { id: 'etf-x-10y', text: 'ETF X after 10 years: about €17,740', compute: () => etfX, expected: 17740, tolerance: 0.5 },
  { id: 'etf-y-10y', text: 'ETF Y after 10 years: about €17,244', compute: () => etfY, expected: 17244, tolerance: 0.5 },
  { id: 'etf-gap', text: 'ETF Y ends about €496 behind ETF X', compute: () => etfX - etfY, expected: 496, tolerance: 0.5 },
  // Spreads
  { id: 'spread-low', text: '€5,000 round trip with a 0.10% spread: about €5', compute: () => 5000 * 0.001, expected: 5 },
  { id: 'spread-high', text: '€5,000 round trip with a 0.60% spread: about €30', compute: () => 5000 * 0.006, expected: 30 },
  // Accumulating vs. distributing
  { id: 'acc-gross', text: 'Accumulating class grows to about €16,289', compute: () => acc, expected: 16289, tolerance: 0.5 },
  { id: 'acc-gain', text: 'Gain at sale: about €6,289', compute: () => acc - C, expected: 6289, tolerance: 0.5 },
  { id: 'acc-tax', text: 'Tax at 26% on the gain: about €1,635', compute: () => accTax, expected: 1635, tolerance: 0.5 },
  { id: 'acc-net', text: 'Accumulating, after tax: about €14,654', compute: () => accNet, expected: 14654, tolerance: 0.5 },
  { id: 'dist-tax-yearly', text: 'Distributing: about €638 of tax paid along the way', compute: () => taxPaid, expected: 638, tolerance: 0.5 },
  { id: 'dist-value', text: 'Distributing: holding reaches about €15,500', compute: () => dist, expected: 15500, tolerance: 0.5 },
  { id: 'dist-cost', text: 'Distributing: total cost about €11,817', compute: () => cost, expected: 11817, tolerance: 0.5 },
  { id: 'dist-net', text: 'Distributing, after tax at sale: about €14,542', compute: () => distNet, expected: 14542, tolerance: 0.5 },
  { id: 'deferral-gap', text: 'Accumulating investor about €111 ahead', compute: () => accNet - distNet, expected: 111, tolerance: 0.5 },
  // Currency hedging
  { id: 'hedged', text: 'Hedged class: 6% − 1.5 points = about 4.5%', compute: () => 6 - 1.5, expected: 4.5 },
  { id: 'unhedged-down', text: 'Dollar −8%: 1.06 × 0.92 − 1 = −2.48%', compute: () => (1.06 * 0.92 - 1) * 100, expected: -2.48 },
  { id: 'unhedged-up', text: 'Dollar +8%: 1.06 × 1.08 − 1 = +14.48%', compute: () => (1.06 * 1.08 - 1) * 100, expected: 14.48 },
  // Withholding inside the fund
  { id: 'wht-15', text: '2% dividend yield × 15% withholding = 0.3 points a year', compute: () => 2 * 0.15, expected: 0.3 },
  { id: 'wht-30', text: '2% dividend yield × 30% withholding = 0.6 points a year', compute: () => 2 * 0.3, expected: 0.6 },
];

// Numeric examples in the "Inflation" term (src/content/terms/inflation.mdx).
// Hypothetical figures unless stated; the 8.1% is Istat's NIC average for 2022.
const fisherExact = (i, pi) => ((1 + i) / (1 + pi) - 1) * 100;

export default [
  {
    id: 'index-change',
    text: 'Price index rising from 100 to 102.5 = 2.5% inflation',
    compute: () => ((102.5 - 100) / 100) * 100,
    expected: 2.5,
  },
  {
    id: 'purchasing-power-10y',
    text: '€10,000 after 10 years of 2% inflation buys what €8,203 buys today',
    compute: () => 10000 / 1.02 ** 10,
    expected: 8203,
    tolerance: 0.5,
  },
  {
    id: 'basket-2022',
    text: 'With 8.1% average inflation, a basket costing €1,000 in 2021 cost €1,081 on average in 2022',
    compute: () => 1000 * 1.081,
    expected: 1081,
  },
  {
    id: 'fisher-exact-deposit',
    text: 'Real rate, exact: 1.03 / 1.05 − 1 = −1.9%',
    compute: () => fisherExact(0.03, 0.05),
    expected: -1.9,
    tolerance: 0.01,
  },
  {
    id: 'fisher-approx-deposit',
    text: 'Real rate, approximation: 3% − 5% = −2%',
    compute: () => 3 - 5,
    expected: -2,
  },
  {
    id: 'deposit-nominal',
    text: '€10,000 at 3% becomes €10,300 after one year',
    compute: () => 10000 * 1.03,
    expected: 10300,
  },
  {
    id: 'deposit-real-value',
    text: '€10,300 at start-of-year prices: 10,300 / 1.05 = €9,809.52',
    compute: () => 10300 / 1.05,
    expected: 9809.52,
  },
  {
    id: 'deposit-real-loss',
    text: 'Loss of purchasing power: about €190',
    compute: () => 10000 - 10300 / 1.05,
    expected: 190,
    tolerance: 0.5,
  },
  {
    id: 'fisher-high-rates-exact',
    text: 'Nominal 10%, inflation 8%: exact real rate 1.85%',
    compute: () => fisherExact(0.1, 0.08),
    expected: 1.85,
  },
  {
    id: 'fisher-high-rates-approx',
    text: 'Nominal 10%, inflation 8%: approximation 2%',
    compute: () => 10 - 8,
    expected: 2,
  },
  {
    id: 'real-wage',
    text: 'Pay up 3%, prices up 5%: real pay falls by about 1.9%',
    compute: () => fisherExact(0.03, 0.05),
    expected: -1.9,
    tolerance: 0.01,
  },
  {
    id: 'fixed-payment-real-value',
    text: 'A fixed €800 monthly payment is worth €656 in today’s money after 10 years of 2% inflation',
    compute: () => 800 / 1.02 ** 10,
    expected: 656,
    tolerance: 0.5,
  },
];

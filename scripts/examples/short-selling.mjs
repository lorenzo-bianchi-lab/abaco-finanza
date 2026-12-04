// Numeric examples in the "Short Selling" term (src/content/terms/short-selling.mdx).
// Fictional company Epsilon Corp.; 1,000 shares sold short at €50 and held for three months;
// borrowing fee 2% a year on the initial value; dividend €0.40 per share; €10 commission per order;
// taxes and interest on collateral ignored.
const N = 1000;
const sell = 50;
const proceeds = N * sell;
const borrowFee = proceeds * 0.02 * (3 / 12);
const dividends = N * 0.4;
const commissions = 2 * 10;
const costs = borrowFee + dividends + commissions;
const result = (buy) => (sell - buy) * N - costs;

export default [
  { id: 'proceeds', text: '1,000 shares × €50 = €50,000', compute: () => proceeds, expected: 50000 },
  { id: 'borrow-fee', text: 'Borrowing fee: €50,000 × 2% × 3/12 = €250', compute: () => borrowFee, expected: 250 },
  { id: 'dividends', text: 'Dividend owed to the lender: 1,000 × €0.40 = €400', compute: () => dividends, expected: 400 },
  { id: 'commissions', text: 'Commissions: 2 × €10 = €20', compute: () => commissions, expected: 20 },
  { id: 'costs', text: 'Total costs: €670', compute: () => costs, expected: 670 },
  { id: 'down-20-pct', text: '€40 is 20% below €50', compute: () => (1 - 40 / 50) * 100, expected: 20 },
  { id: 'buyback-40', text: 'Buying back at €40 costs €40,000', compute: () => N * 40, expected: 40000 },
  { id: 'gain-40', text: 'Result at €40: gain of €9,330', compute: () => result(40), expected: 9330 },
  { id: 'up-30-pct', text: '€65 is 30% above €50', compute: () => (65 / 50 - 1) * 100, expected: 30 },
  { id: 'buyback-65', text: 'Buying back at €65 costs €65,000', compute: () => N * 65, expected: 65000 },
  { id: 'loss-65', text: 'Result at €65: loss of €15,670', compute: () => -result(65), expected: 15670 },
  { id: 'buyback-110', text: 'Buying back at €110 costs €110,000', compute: () => N * 110, expected: 110000 },
  { id: 'loss-110', text: 'Result at €110: loss of €60,670', compute: () => -result(110), expected: 60670 },
  { id: 'loss-exceeds-sale', text: 'The €60,670 loss exceeds the €50,000 sale value (difference > 0)', compute: () => (-result(110) - proceeds > 0 ? 1 : 0), expected: 1 },
  { id: 'more-than-doubles', text: '€110 is more than double €50', compute: () => (110 / 50 > 2 ? 1 : 0), expected: 1 },
  { id: 'breakeven', text: 'Break-even buyback price: (€50,000 − €670) / 1,000 = €49.33', compute: () => (proceeds - costs) / N, expected: 49.33 },
  { id: 'breakeven-drop', text: 'The price must fall €0.67 per share to cover costs', compute: () => costs / N, expected: 0.67 },
  { id: 'max-gain', text: 'Best case (price of zero): gain of €49,330', compute: () => result(0), expected: 49330 },
  { id: 'long-max-loss', text: 'A buyer of 1,000 shares at €50 can lose at most €50,000', compute: () => N * sell, expected: 50000 },
  { id: 'intro', text: 'Selling at €50 and buying back at €40 leaves €10 per share before costs', compute: () => 50 - 40, expected: 10 },
];

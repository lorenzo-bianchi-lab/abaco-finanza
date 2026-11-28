// Numerical checks for the guide "Stocks vs. Bonds: What's the Difference?".
// Fictional Alpha Corp.: €10,000 in shares at €20, or €10,000 face value of 5% bonds at par, 5 years.
const invested = 10000;
const shares = invested / 20;
const coupon = invested * 0.05;
const ret = (final) => (final / invested - 1) * 100;

const annaGrowth = shares * 30 + shares * 4;
const benFull = coupon * 5 + invested;
const annaFlat = shares * 18 + shares * 3;
const annaFail = shares * 1;
const benFail = coupon * 3 + 0.4 * invested;

export default [
  { id: 'shares', text: '€10,000 ÷ €20 = 500 shares', compute: () => shares, expected: 500 },
  { id: 'coupon', text: '5% coupon on €10,000 = €500 a year', compute: () => coupon, expected: 500 },
  { id: 'a-shares', text: 'Growth: 500 shares × €30 = €15,000', compute: () => shares * 30, expected: 15000 },
  { id: 'a-divs', text: 'Growth: €4 × 500 shares = €2,000 in dividends', compute: () => shares * 4, expected: 2000 },
  { id: 'a-total', text: 'Growth: Anna ends with €17,000', compute: () => annaGrowth, expected: 17000 },
  { id: 'a-ret', text: 'Growth: Anna +70%', compute: () => ret(annaGrowth), expected: 70 },
  { id: 'b-coupons', text: 'Five coupons of €500 = €2,500', compute: () => coupon * 5, expected: 2500 },
  { id: 'b-total', text: 'Ben ends with €12,500 when Alpha pays in full', compute: () => benFull, expected: 12500 },
  { id: 'b-ret', text: 'Ben +25% when Alpha pays in full', compute: () => ret(benFull), expected: 25 },
  { id: 'flat-shares', text: 'Stagnation: 500 shares × €18 = €9,000', compute: () => shares * 18, expected: 9000 },
  { id: 'flat-divs', text: 'Stagnation: €3 × 500 shares = €1,500 in dividends', compute: () => shares * 3, expected: 1500 },
  { id: 'flat-total', text: 'Stagnation: Anna ends with €10,500', compute: () => annaFlat, expected: 10500 },
  { id: 'flat-ret', text: 'Stagnation: Anna +5%', compute: () => ret(annaFlat), expected: 5 },
  { id: 'fail-anna', text: 'Failure: Anna keeps €500 in dividends (€1 × 500 shares)', compute: () => annaFail, expected: 500 },
  { id: 'fail-anna-ret', text: 'Failure: Anna −95%', compute: () => ret(annaFail), expected: -95 },
  { id: 'fail-coupons', text: 'Failure: three coupons of €500 = €1,500', compute: () => coupon * 3, expected: 1500 },
  { id: 'fail-recovery', text: 'Failure: 40% of €10,000 face value = €4,000 recovered', compute: () => 0.4 * invested, expected: 4000 },
  { id: 'fail-ben', text: 'Failure: Ben ends with €5,500', compute: () => benFail, expected: 5500 },
  { id: 'fail-ben-ret', text: 'Failure: Ben −45%', compute: () => ret(benFail), expected: -45 },
];

// Numeric examples in the "BTP (Italian Treasury Bond)" term (src/content/terms/btp.mdx).
// Hypothetical 10-year BTP: €10,000 face value, 3.60% annual coupon paid in two semiannual
// installments, bought at par. Yields are annual rates compounded twice a year. No fees.
// The 12.5% rate on Italian government bond interest is the one in force for tax year 2026.
const N = 10000;
const c = 0.036;
const T = 10;
const price = (y) => {
  let p = 0;
  for (let k = 1; k <= 2 * T; k++) p += (N * c) / 2 / (1 + y / 2) ** k;
  return p + N / (1 + y / 2) ** (2 * T);
};
const pct = (p) => (p / N - 1) * 100;

export default [
  { id: 'semiannual-coupon', text: '3.60% coupon on €10,000 pays €180 every six months', compute: () => (N * c) / 2, expected: 180 },
  { id: 'annual-coupon', text: '€360 a year', compute: () => N * c, expected: 360 },
  { id: 'net-coupon', text: 'After the 12.5% tax, €157.50 per coupon', compute: () => ((N * c) / 2) * (1 - 0.125), expected: 157.5 },
  { id: 'par', text: 'At a 3.60% market yield the bond trades at par (€10,000)', compute: () => price(0.036), expected: 10000 },
  { id: 'up-price', text: 'Yield 4.60%: price about €9,205.61', compute: () => price(0.046), expected: 9205.61 },
  { id: 'up-pct', text: 'Yield 4.60%: paper loss of about 7.9%', compute: () => -pct(price(0.046)), expected: 7.9, tolerance: 0.05 },
  { id: 'down-price', text: 'Yield 2.60%: price about €10,875.60', compute: () => price(0.026), expected: 10875.6 },
  { id: 'down-pct', text: 'Yield 2.60%: gain of about 8.8%', compute: () => pct(price(0.026)), expected: 8.8, tolerance: 0.05 },
  { id: 'coupons-total', text: '20 coupons, €3,600 gross over 10 years', compute: () => 2 * T * ((N * c) / 2), expected: 3600 },
  { id: 'accrued-half', text: 'Accrued interest halfway through a coupon period: about €90', compute: () => ((N * c) / 2) * 0.5, expected: 90 },
  // BTP vs. corporate bond: tax on €360 of annual interest (tax year 2026)
  { id: 'net-btp-year', text: 'BTP: €360 of interest leaves €315 after 12.5%', compute: () => N * c * (1 - 0.125), expected: 315 },
  { id: 'net-corp-year', text: 'Corporate bond: €360 of interest leaves €266.40 after 26%', compute: () => N * c * (1 - 0.26), expected: 266.4 },
];

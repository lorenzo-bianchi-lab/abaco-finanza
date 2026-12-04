// Numeric examples in the "Option" term (src/content/terms/option.mdx).
// Hypothetical: fictional Alpha Corp. at €50; call and put with a €50 strike, 100 shares per contract;
// no commissions or taxes.
const SHARES = 100;
const K = 50;
const callPremium = 3;
const putPremium = 2;

const callIntrinsic = (s) => Math.max(s - K, 0);
const putIntrinsic = (s) => Math.max(K - s, 0);
// Buyer's profit per contract at expiry; the writer's is the opposite.
const callBuyer = (s) => (callIntrinsic(s) - callPremium) * SHARES;
const putBuyer = (s) => (putIntrinsic(s) - putPremium) * SHARES;

// Black-Scholes price of a European call (no dividends).
const normCdf = (x) => {
  // Abramowitz-Stegun 7.1.26 approximation of erf, accurate to about 1e-7.
  const t = 1 / (1 + 0.3275911 * Math.abs(x) / Math.SQRT2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(x * x) / 2);
  return x >= 0 ? (1 + y) / 2 : (1 - y) / 2;
};
const bsCall = (s, k, t, r, sigma) => {
  const d1 = (Math.log(s / k) + (r + sigma ** 2 / 2) * t) / (sigma * Math.sqrt(t));
  const d2 = d1 - sigma * Math.sqrt(t);
  return s * normCdf(d1) - k * Math.exp(-r * t) * normCdf(d2);
};

export default [
  // Black-Scholes illustration: €50 share, €50 strike, three months, 2% rate
  { id: 'bs-vol20', text: 'Three-month at-the-money call at 20% volatility: about €2.12', compute: () => bsCall(50, 50, 0.25, 0.02, 0.2), expected: 2.12, tolerance: 0.01 },
  { id: 'bs-vol40', text: 'Same call at 40% volatility: about €4.10', compute: () => bsCall(50, 50, 0.25, 0.02, 0.4), expected: 4.1, tolerance: 0.01 },
  // Outlays
  { id: 'call-outlay', text: 'Call premium: €3 × 100 shares = €300', compute: () => callPremium * SHARES, expected: 300 },
  { id: 'put-outlay', text: 'Put premium: €2 × 100 shares = €200', compute: () => putPremium * SHARES, expected: 200 },
  // Payoff table at expiry
  { id: 'call-35', text: 'Call buyer, Alpha at €35: −€300', compute: () => callBuyer(35), expected: -300 },
  { id: 'call-48', text: 'Call buyer, Alpha at €48: −€300', compute: () => callBuyer(48), expected: -300 },
  { id: 'call-50', text: 'Call buyer, Alpha at €50: −€300', compute: () => callBuyer(50), expected: -300 },
  { id: 'call-53', text: 'Call buyer, Alpha at €53: €0 (break-even = €50 + €3)', compute: () => callBuyer(53), expected: 0 },
  { id: 'call-65', text: 'Call buyer, Alpha at €65: +€1,200', compute: () => callBuyer(65), expected: 1200 },
  { id: 'put-35', text: 'Put buyer, Alpha at €35: +€1,300', compute: () => putBuyer(35), expected: 1300 },
  { id: 'put-48', text: 'Put buyer, Alpha at €48: €0 (break-even = €50 − €2)', compute: () => putBuyer(48), expected: 0 },
  { id: 'put-50', text: 'Put buyer, Alpha at €50: −€200', compute: () => putBuyer(50), expected: -200 },
  { id: 'put-53', text: 'Put buyer, Alpha at €53: −€200', compute: () => putBuyer(53), expected: -200 },
  { id: 'put-65', text: 'Put buyer, Alpha at €65: −€200', compute: () => putBuyer(65), expected: -200 },
  // Comments below the table
  { id: 'call-per-euro', text: 'Call buyer gains €100 for every euro above €53', compute: () => callBuyer(54) - callBuyer(53), expected: 100 },
  { id: 'call-writer-65', text: 'Call writer loses €1,200 at €65', compute: () => -callBuyer(65), expected: -1200 },
  { id: 'put-shares-cost', text: 'Put writer pays €5,000 for 100 shares at €50', compute: () => K * SHARES, expected: 5000 },
  { id: 'put-writer-worst', text: 'Put writer’s worst case, Alpha at €0: loss of €4,800', compute: () => -putBuyer(0), expected: -4800 },
  // Before expiry: Alpha at €54, call quoted at €5.20
  { id: 'intrinsic-54', text: 'Intrinsic value at €54: €54 − €50 = €4', compute: () => callIntrinsic(54), expected: 4 },
  { id: 'time-value-54', text: 'Time value: €5.20 − €4 = €1.20', compute: () => 5.2 - callIntrinsic(54), expected: 1.2 },
  { id: 'sale-value', text: 'Contract sold for €5.20 × 100 = €520', compute: () => 5.2 * SHARES, expected: 520 },
  { id: 'sale-gain', text: 'Gain: €520 − €300 = €220', compute: () => 5.2 * SHARES - callPremium * SHARES, expected: 220 },
  { id: 'sale-gain-pct', text: 'About 73% of the premium', compute: () => (5.2 * SHARES - callPremium * SHARES) / (callPremium * SHARES) * 100, expected: 73, tolerance: 0.5 },
  { id: 'share-rise', text: 'Share price rise from €50 to €54: 8%', compute: () => (54 / 50 - 1) * 100, expected: 8 },
];

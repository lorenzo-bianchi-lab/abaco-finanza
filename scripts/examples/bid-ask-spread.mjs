// Numeric examples in the "Bid-Ask Spread" term (src/content/terms/bid-ask-spread.mdx).
// Fictional companies Alpha Corp. (liquid) and Delta Corp. (thinly traded); 1,000 shares; prices in euros.
const spread = (bid, ask) => ask - bid;
const mid = (bid, ask) => (bid + ask) / 2;
const pctSpread = (bid, ask) => (spread(bid, ask) / mid(bid, ask)) * 100;
const N = 1000;

export default [
  // Alpha Corp.
  { id: 'alpha-spread', text: 'Alpha: €10.02 − €9.98 = €0.04', compute: () => spread(9.98, 10.02), expected: 0.04 },
  { id: 'alpha-mid', text: 'Alpha mid price: €10.00', compute: () => mid(9.98, 10.02), expected: 10 },
  { id: 'alpha-pct', text: 'Alpha percentage spread: 0.40%', compute: () => pctSpread(9.98, 10.02), expected: 0.4 },
  { id: 'alpha-buy', text: 'Buying 1,000 Alpha at €10.02 costs €10,020', compute: () => N * 10.02, expected: 10020 },
  { id: 'alpha-sell', text: 'Selling 1,000 Alpha at €9.98 brings in €9,980', compute: () => N * 9.98, expected: 9980 },
  { id: 'alpha-roundtrip', text: 'Alpha round-trip spread cost: €40', compute: () => N * 10.02 - N * 9.98, expected: 40 },
  { id: 'alpha-roundtrip-pct', text: '€40 is 0.40% of the €10,000 mid-price value', compute: () => (N * spread(9.98, 10.02)) / (N * mid(9.98, 10.02)) * 100, expected: 0.4 },
  { id: 'alpha-half', text: 'Each leg costs half the spread: €20, or 0.20%', compute: () => N * (10.02 - mid(9.98, 10.02)), expected: 20 },
  { id: 'alpha-with-fees', text: 'With €5 commission each way: €40 + €10 = €50', compute: () => N * spread(9.98, 10.02) + 2 * 5, expected: 50 },
  { id: 'alpha-with-fees-pct', text: '€50 is 0.50% of €10,000', compute: () => 50 / 10000 * 100, expected: 0.5 },
  { id: 'alpha-breakeven', text: 'The bid must rise about 0.40%, from €9.98 to €10.02, to break even', compute: () => (10.02 / 9.98 - 1) * 100, expected: 0.4, tolerance: 0.005 },
  { id: 'same-spread-100', text: 'The same €0.04 on a €100 share is 0.04%', compute: () => 0.04 / 100 * 100, expected: 0.04 },
  // Delta Corp.
  { id: 'delta-spread', text: 'Delta: €5.10 − €4.90 = €0.20', compute: () => spread(4.9, 5.1), expected: 0.2 },
  { id: 'delta-mid', text: 'Delta mid price: €5.00', compute: () => mid(4.9, 5.1), expected: 5 },
  { id: 'delta-pct', text: 'Delta percentage spread: 4.00%', compute: () => pctSpread(4.9, 5.1), expected: 4 },
  { id: 'delta-roundtrip', text: 'Delta round trip on 1,000 shares: €5,100 − €4,900 = €200', compute: () => N * 5.1 - N * 4.9, expected: 200 },
  { id: 'delta-vs-alpha', text: 'Delta spread is 10 times Alpha’s in percentage terms', compute: () => pctSpread(4.9, 5.1) / pctSpread(9.98, 10.02), expected: 10 },
  // Limit order at the mid price
  { id: 'limit-saving', text: 'Buy limit at €10.00 instead of €10.02 saves €20 on 1,000 shares', compute: () => N * (10.02 - 10.0), expected: 20 },
];

// Numeric examples in the guide "How the Stock Market Works" (src/content/guides/how-the-stock-market-works.mdx).
// Fictional company Alpha Corp.; 200 shares; flat €7 commission per order; taxes ignored.
const N = 200;
const fee = 7;
const buyPrice = 25.0;
const bid = 24.96;
const sellPrice = 26.5;

const outlay = N * buyPrice + fee;
const proceeds = N * sellPrice - fee;

export default [
  { id: 'gross-purchase', text: '200 shares × €25.00 = €5,000', compute: () => N * buyPrice, expected: 5000 },
  { id: 'outlay', text: 'Total outlay with €7 commission: €5,007', compute: () => outlay, expected: 5007 },
  { id: 'spread', text: 'Spread: €25.00 − €24.96 = €0.04', compute: () => buyPrice - bid, expected: 0.04 },
  { id: 'mid', text: 'Mid price: €24.98', compute: () => (buyPrice + bid) / 2, expected: 24.98 },
  { id: 'half-spread-cost', text: 'Implicit cost of crossing half the spread: €0.02 × 200 = €4', compute: () => N * (buyPrice - (buyPrice + bid) / 2), expected: 4 },
  { id: 'immediate-sale', text: 'Selling immediately at €24.96 would bring €4,992 − €7 = €4,985', compute: () => N * bid - fee, expected: 4985 },
  { id: 'immediate-loss', text: 'Immediate round trip loses €22 (€5,007 − €4,985)', compute: () => outlay - (N * bid - fee), expected: 22 },
  { id: 'breakeven', text: 'Break-even sale price: (€5,007 + €7) / 200 = €25.07', compute: () => (outlay + fee) / N, expected: 25.07 },
  { id: 'gross-sale', text: '200 shares × €26.50 = €5,300', compute: () => N * sellPrice, expected: 5300 },
  { id: 'proceeds', text: 'Net proceeds: €5,300 − €7 = €5,293', compute: () => proceeds, expected: 5293 },
  { id: 'gain', text: 'Gain before taxes: €5,293 − €5,007 = €286', compute: () => proceeds - outlay, expected: 286 },
  { id: 'gain-pct', text: 'Return on €5,007: about 5.71%', compute: () => (proceeds / outlay - 1) * 100, expected: 5.71 },
  { id: 'price-change', text: 'Share price change: €25.00 → €26.50 = +6%', compute: () => (sellPrice / buyPrice - 1) * 100, expected: 6 },
  { id: 'cost-share', text: 'Commissions take €14 of the €300 price gain', compute: () => N * (sellPrice - buyPrice) - (proceeds - outlay), expected: 14 },
];

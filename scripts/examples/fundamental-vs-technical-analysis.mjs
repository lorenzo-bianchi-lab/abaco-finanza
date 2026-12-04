// Numeric examples in the guide "Fundamental vs. Technical Analysis"
// (src/content/guides/fundamental-vs-technical-analysis.mdx).
// Fictional company Kappa Corp.; all inputs are illustrative assumptions.
const price = 30;
const eps = 2;
const peerPE = 18;
const fcf0 = 1.8;
const g = 0.02;
const cf1 = fcf0 * (1 + g);
const gordon = (r) => cf1 / (r - g);
const closes = [28.6, 29.1, 29.4, 29.9, 30.0];
const sma = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;

// Frequent trading costs: €10,000, 100 round trips, €5 per order, 0.10% spread per round trip.
const capital = 10000;
const trips = 100;
const fee = 5;
const spread = 0.001;
const commissions = trips * 2 * fee;
const spreads = trips * spread * capital;

export default [
  // Fundamental reading
  { id: 'pe', text: 'P/E = €30 / €2.00 = 15', compute: () => price / eps, expected: 15 },
  { id: 'peer-value', text: 'At a peer P/E of 18: 18 × €2.00 = €36', compute: () => peerPE * eps, expected: 36 },
  { id: 'peer-upside', text: '€36 is 20% above €30', compute: () => (peerPE * eps / price - 1) * 100, expected: 20 },
  { id: 'cf1', text: 'Next year’s cash flow: €1.80 × 1.02 = €1.836', compute: () => cf1, expected: 1.836, tolerance: 0.0005 },
  { id: 'value-8', text: 'Value at 8%: €1.836 / (8% − 2%) = €30.60', compute: () => gordon(0.08), expected: 30.6 },
  { id: 'value-8-vs-price', text: '€30.60 is about 2% above €30', compute: () => (gordon(0.08) / price - 1) * 100, expected: 2, tolerance: 0.05 },
  { id: 'value-7', text: 'Value at 7%: €36.72', compute: () => gordon(0.07), expected: 36.72 },
  { id: 'value-7-vs-8', text: '€36.72 is 20% more than €30.60', compute: () => (gordon(0.07) / gordon(0.08) - 1) * 100, expected: 20 },
  { id: 'value-9', text: 'Value at 9%: €26.23', compute: () => gordon(0.09), expected: 26.23 },
  { id: 'value-9-vs-8', text: '€26.23 is about 14% less than €30.60', compute: () => (1 - gordon(0.09) / gordon(0.08)) * 100, expected: 14, tolerance: 0.5 },
  // Technical reading
  { id: 'sma-5', text: 'Five-day moving average: €29.40', compute: () => sma(closes), expected: 29.4 },
  { id: 'price-above-sma', text: 'Last close (€30.00) above the five-day average (€29.40)', compute: () => (closes[4] > sma(closes) ? 1 : 0), expected: 1 },
  { id: 'sma5-above-sma20', text: 'Five-day average (€29.40) above the assumed 20-day average (€28.80)', compute: () => (sma(closes) > 28.8 ? 1 : 0), expected: 1 },
  // Trading costs
  { id: 'commissions', text: 'Commissions: 200 orders × €5 = €1,000', compute: () => commissions, expected: 1000 },
  { id: 'spreads', text: 'Spreads: 100 × 0.10% × €10,000 = €1,000', compute: () => spreads, expected: 1000 },
  { id: 'total-costs', text: 'Total: €2,000', compute: () => commissions + spreads, expected: 2000 },
  { id: 'total-pct', text: '€2,000 is 20% of €10,000', compute: () => ((commissions + spreads) / capital) * 100, expected: 20 },
  { id: 'one-trip', text: 'A single round trip costs €20 (2 × €5 + €10 spread)', compute: () => 2 * fee + spread * capital, expected: 20 },
  { id: 'one-trip-pct', text: '€20 is 0.2% of €10,000', compute: () => ((2 * fee + spread * capital) / capital) * 100, expected: 0.2 },
];

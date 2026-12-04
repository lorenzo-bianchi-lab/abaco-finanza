// Numeric examples in the guide "Mutual Funds vs. ETFs: Costs and Differences"
// (src/content/guides/mutual-funds-vs-etfs.mdx).
// Hypothetical funds and returns; taxes ignored unless stated.
// ESMA figures (Market Report on Costs and Performance of EU Retail Investment Products 2025,
// March 3, 2026, table MR-CP.14) are quoted, not derived; only the differences are checked here.

const A = 20000; // amount invested
const G = 0.05; // gross yearly return of the market
const N = 15; // years

// Mutual fund: 2% entry charge, 1.4% ongoing charges, no exit charge.
const mfInvested = A * (1 - 0.02);
const mfFinal = mfInvested * (1 + G - 0.014) ** N;

// ETF: €10 commission + 0.05% spread cost on purchase and on sale, 0.2% ongoing charges.
const etfInvested = A - 10 - A * 0.0005;
const etfBeforeSale = etfInvested * (1 + G - 0.002) ** N;
const etfFinal = etfBeforeSale * (1 - 0.0005) - 10;

const noCosts = A * (1 + G) ** N;
const marketGain = noCosts - A;

export default [
  // Savings-plan commissions
  { id: 'pac-monthly', text: '€2 commission on €200: 1% of each installment', compute: () => (2 / 200) * 100, expected: 1 },
  { id: 'pac-semiannual', text: '€2 commission on €1,200: about 0.17%', compute: () => (2 / 1200) * 100, expected: 0.17, tolerance: 0.005 },
  // ESMA differences (derived from quoted figures)
  { id: 'esma-perf-gap', text: 'Ten-year net performance gap: 9.3% − 7.6% = 1.7 points', compute: () => 9.3 - 7.6, expected: 1.7 },
  // Tax example
  { id: 'tax-etf-gain', text: '26% on a €3,000 ETF gain: €780', compute: () => 3000 * 0.26, expected: 780 },
  { id: 'tax-shares-offset', text: 'Gain on shares fully offset by the €3,000 fund loss: tax €0', compute: () => Math.max(0, 3000 - 3000) * 0.26, expected: 0 },
  // Worked example
  { id: 'mf-entry', text: '2% entry charge on €20,000: €400', compute: () => A * 0.02, expected: 400 },
  { id: 'mf-invested', text: 'Mutual fund: €19,600 invested', compute: () => mfInvested, expected: 19600 },
  { id: 'mf-net-rate', text: 'Mutual fund net growth: 5% − 1.4% = 3.6%', compute: () => (G - 0.014) * 100, expected: 3.6 },
  { id: 'mf-final', text: 'Mutual fund after 15 years: about €33,316', compute: () => mfFinal, expected: 33316, tolerance: 0.5 },
  { id: 'etf-invested', text: 'ETF: €19,980 invested after €10 and 0.05% spread', compute: () => etfInvested, expected: 19980 },
  { id: 'etf-net-rate', text: 'ETF net growth: 5% − 0.2% = 4.8%', compute: () => (G - 0.002) * 100, expected: 4.8 },
  { id: 'etf-final', text: 'ETF after 15 years and selling costs: about €40,336', compute: () => etfFinal, expected: 40336, tolerance: 0.5 },
  { id: 'no-costs', text: 'No costs: about €41,579', compute: () => noCosts, expected: 41579, tolerance: 0.5 },
  { id: 'gap', text: 'ETF investor about €7,020 ahead', compute: () => etfFinal - mfFinal, expected: 7020, tolerance: 0.5 },
  { id: 'mf-share-lost', text: 'Costs absorb about 38% of the market gain in the mutual fund', compute: () => ((noCosts - mfFinal) / marketGain) * 100, expected: 38, tolerance: 0.5 },
  { id: 'etf-share-lost', text: 'Costs absorb about 6% of the market gain in the ETF', compute: () => ((noCosts - etfFinal) / marketGain) * 100, expected: 6, tolerance: 0.5 },
];

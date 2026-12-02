// Numeric examples in the "Stablecoin" term (src/content/terms/stablecoin.mdx).
// Hypothetical figures: a fictional crypto-asset, Gamma, used as collateral; no fees.
const collateral = 1500; // € of Gamma locked
const issued = 1000; // stablecoins minted, each meant to be worth €1
const ratio = (value) => (value / issued) * 100;

export default [
  // Over-collateralization
  { id: 'initial-ratio', text: 'Collateral ratio: €1,500 / €1,000 = 150%', compute: () => ratio(collateral), expected: 150 },
  { id: 'buffer', text: 'Buffer above the stablecoins issued: €500', compute: () => collateral - issued, expected: 500 },
  { id: 'liquidation-value', text: 'Liquidation at 120%: collateral worth €1,200', compute: () => issued * 1.2, expected: 1200 },
  { id: 'liquidation-drop', text: 'Price drop that triggers liquidation: 1 − 1,200 / 1,500 = 20%', compute: () => (1 - (issued * 1.2) / collateral) * 100, expected: 20 },
  { id: 'crash-value', text: 'Gamma falls 40%: collateral worth €900', compute: () => collateral * (1 - 0.4), expected: 900 },
  { id: 'crash-ratio', text: 'Collateral ratio after a 40% fall: 90%', compute: () => ratio(collateral * 0.6), expected: 90 },
  { id: 'crash-shortfall', text: 'Shortfall: €1,000 − €900 = €100', compute: () => issued - collateral * 0.6, expected: 100 },
  { id: 'breakeven-drop', text: 'Collateral equals the stablecoins issued after a fall of 1 − 1,000 / 1,500 = 33.3%', compute: () => (1 - issued / collateral) * 100, expected: 33.3, tolerance: 0.05 },
  // Arbitrage on a fiat-backed stablecoin
  { id: 'arbitrage-gain', text: 'Buy at €0.97, redeem at €1: gain of about 3.09%', compute: () => (1 / 0.97 - 1) * 100, expected: 3.09 },
  { id: 'arbitrage-premium', text: 'Mint at €1, sell at €1.02: gain of 2%', compute: () => (1.02 / 1 - 1) * 100, expected: 2 },
  // De-pegging loss (algorithmic stablecoin trading below $0.10)
  { id: 'depeg-value', text: '10,000 tokens at $0.10: $1,000', compute: () => 10000 * 0.1, expected: 1000 },
  { id: 'depeg-loss', text: 'Loss from $10,000 to below $1,000: more than 90%', compute: () => (1 - (10000 * 0.1) / 10000) * 100, expected: 90 },
  // Market capitalization drop reported by the ECB (about €18 billion to under €2 billion)
  { id: 'mcap-drop', text: 'From €18 billion to €2 billion is a fall of 88.9%; to under €2 billion, more than 88%', compute: () => (1 - 2 / 18) * 100, expected: 88.9, tolerance: 0.05 },
];

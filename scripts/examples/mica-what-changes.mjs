// Numeric examples in the guide "MiCA: What Changes for Crypto Users in the EU"
// (src/content/guides/mica-what-changes.mdx).
// Fictional platforms (Alpha, Beta), a fictional token (Sigma) and a fictional crypto-asset (Omega).
// Hypothetical prices and fees; taxes ignored.
const round2 = (x) => Math.round(x * 100) / 100;

// Fee comparison on a €1,000 purchase
const budget = 1000;
const alphaCommission = budget * 0.01;
const alphaValue = (budget - alphaCommission) / 1.005; // executed 0.5% above the reference price
const betaValue = budget / 1.018; // "zero commission", executed 1.8% above the reference price
const alphaCost = budget - alphaValue;
const betaCost = budget - betaValue;

// Right of withdrawal on a direct offer
const sigmaTokens = 2000;
const sigmaPrice = 0.5;
const sigmaFee = 10;

// Travel rule: transfers to a self-hosted wallet
const omegaPrice = 2400;
const threshold = 1000;

export default [
  // Fee comparison
  { id: 'alpha-commission', text: 'Alpha: 1% commission on €1,000 = €10', compute: () => alphaCommission, expected: 10 },
  { id: 'alpha-invested', text: 'Alpha: remaining €990 executed', compute: () => budget - alphaCommission, expected: 990 },
  { id: 'alpha-value', text: 'Alpha: €990 / 1.005 = €985.07 at the reference price', compute: () => alphaValue, expected: 985.07 },
  { id: 'alpha-cost', text: 'Alpha: total cost €14.93', compute: () => alphaCost, expected: 14.93 },
  { id: 'beta-value', text: 'Beta: €1,000 / 1.018 = €982.32 at the reference price', compute: () => betaValue, expected: 982.32 },
  { id: 'beta-cost', text: 'Beta: total cost €17.68', compute: () => betaCost, expected: 17.68 },
  { id: 'cost-gap', text: 'Beta is €2.75 more expensive (€17.68 − €14.93, rounded figures)', compute: () => round2(betaCost) - round2(alphaCost), expected: 2.75 },
  // Right of withdrawal
  { id: 'sigma-price', text: 'Sigma: 2,000 tokens at €0.50 = €1,000', compute: () => sigmaTokens * sigmaPrice, expected: 1000 },
  { id: 'sigma-total', text: 'Sigma: €1,000 + €10 fee = €1,010, all refunded on withdrawal', compute: () => sigmaTokens * sigmaPrice + sigmaFee, expected: 1010 },
  { id: 'withdrawal-window', text: 'Withdrawal on day 10 falls within the 14-day window (days left: 4)', compute: () => 14 - 10, expected: 4 },
  // Travel rule
  { id: 'omega-05', text: '0.5 Omega at €2,400 = €1,200', compute: () => 0.5 * omegaPrice, expected: 1200 },
  { id: 'omega-05-above', text: '€1,200 is above the €1,000 threshold (by €200): ownership check', compute: () => 0.5 * omegaPrice - threshold, expected: 200 },
  { id: 'omega-04', text: '0.4 Omega at €2,400 = €960', compute: () => 0.4 * omegaPrice, expected: 960 },
  { id: 'omega-04-below', text: '€960 is below the €1,000 threshold (by €40): no ownership check', compute: () => threshold - 0.4 * omegaPrice, expected: 40 },
];

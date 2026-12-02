// Numeric examples in the guide "Risk and Return: How They Are Linked"
// (src/content/guides/risk-and-return.mdx). Hypothetical figures; no fees or taxes.
const C = 10000;
const rf = 2; // risk-free deposit, % a year

// Fund B: [probability, return in %]
const scenarios = [[0.25, 20], [0.5, 8], [0.25, -15]];
const expB = scenarios.reduce((s, [p, r]) => s + p * r, 0);
const sdB = Math.sqrt(scenarios.reduce((s, [p, r]) => s + p * (r - expB) ** 2, 0));
const mix = (w) => ({ exp: w * expB + (1 - w) * rf, sd: w * sdB, bad: w * -15 + (1 - w) * rf });

// Coin-flip model: +20% or -10% each year, equal odds, independent years.
const choose = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return r; };
const pLoss = (n) => {
  let p = 0;
  for (let k = 0; k <= n; k++) if (1.2 ** k * 0.9 ** (n - k) < 1) p += choose(n, k);
  return (p / 2 ** n) * 100;
};
const worst = (n) => (0.9 ** n - 1) * 100;

export default [
  // Credit spread decomposition (fictional Alpha Corp. bond)
  { id: 'spread', text: 'Alpha bond 5% vs. government 3%: spread of 2 percentage points', compute: () => 5 - 3, expected: 2 },
  { id: 'expected-loss', text: '1% default probability × (1 − 40% recovery) = 0.6 points', compute: () => 1 * (1 - 0.4), expected: 0.6 },
  { id: 'spread-rest', text: 'Remaining 1.4 points of the spread', compute: () => 2 - 1 * (1 - 0.4), expected: 1.4 },
  // Fund B scenarios
  { id: 'strong', text: '€10,000 +20% = €12,000', compute: () => C * 1.2, expected: 12000 },
  { id: 'normal', text: '€10,000 +8% = €10,800', compute: () => C * 1.08, expected: 10800 },
  { id: 'bad', text: '€10,000 −15% = €8,500', compute: () => C * 0.85, expected: 8500 },
  { id: 'expected-return', text: 'Expected return of Fund B: 5.25%', compute: () => expB, expected: 5.25 },
  { id: 'expected-value', text: 'Expected value: €10,525', compute: () => C * (1 + expB / 100), expected: 10525 },
  { id: 'volatility', text: 'Volatility of Fund B: about 12.7%', compute: () => sdB, expected: 12.7, tolerance: 0.05 },
  { id: 'premium', text: 'Risk premium over the 2% deposit: 3.25 points', compute: () => expB - rf, expected: 3.25 },
  { id: 'bad-loss', text: 'Loss in the bad year: €1,500', compute: () => C - C * 0.85, expected: 1500 },
  // Mix table
  { id: 'mix-0-exp', text: '0% in Fund B: expected 2.00%', compute: () => mix(0).exp, expected: 2 },
  { id: 'mix-0-bad', text: '0% in Fund B: bad year +2.00%', compute: () => mix(0).bad, expected: 2 },
  { id: 'mix-25-exp', text: '25% in Fund B: expected 2.81%', compute: () => mix(0.25).exp, expected: 2.81, tolerance: 0.005 },
  { id: 'mix-25-sd', text: '25% in Fund B: volatility 3.2%', compute: () => mix(0.25).sd, expected: 3.2, tolerance: 0.05 },
  { id: 'mix-25-bad', text: '25% in Fund B: bad year −2.25%', compute: () => mix(0.25).bad, expected: -2.25 },
  { id: 'mix-50-exp', text: '50% in Fund B: expected 3.63%', compute: () => mix(0.5).exp, expected: 3.63, tolerance: 0.006 },
  { id: 'mix-50-sd', text: '50% in Fund B: volatility 6.3%', compute: () => mix(0.5).sd, expected: 6.3, tolerance: 0.05 },
  { id: 'mix-50-bad', text: '50% in Fund B: bad year −6.50%', compute: () => mix(0.5).bad, expected: -6.5 },
  { id: 'mix-75-exp', text: '75% in Fund B: expected 4.44%', compute: () => mix(0.75).exp, expected: 4.44, tolerance: 0.005 },
  { id: 'mix-75-sd', text: '75% in Fund B: volatility 9.5%', compute: () => mix(0.75).sd, expected: 9.5, tolerance: 0.05 },
  { id: 'mix-75-bad', text: '75% in Fund B: bad year −10.75%', compute: () => mix(0.75).bad, expected: -10.75 },
  { id: 'mix-100-sd', text: '100% in Fund B: volatility 12.7%', compute: () => mix(1).sd, expected: 12.7, tolerance: 0.05 },
  { id: 'mix-100-bad', text: '100% in Fund B: bad year −15.00%', compute: () => mix(1).bad, expected: -15 },
  // Currency and inflation
  { id: 'fx-return', text: 'Shares +5% in dollars, dollar −10%: −5.5% in euros', compute: () => (1.05 * 0.9 - 1) * 100, expected: -5.5 },
  { id: 'fx-value', text: '€10,000 becomes €9,450', compute: () => C * 1.05 * 0.9, expected: 9450 },
  { id: 'deposit', text: 'Deposit at 2%: €10,200 at year-end', compute: () => C * 1.02, expected: 10200 },
  { id: 'real-value', text: '€10,200 buys what about €9,903 bought a year earlier (3% inflation)', compute: () => (C * 1.02) / 1.03, expected: 9903, tolerance: 0.5 },
  { id: 'real-return', text: 'Real return 1.02 ÷ 1.03 − 1 = about −0.97%', compute: () => (1.02 / 1.03 - 1) * 100, expected: -0.97 },
  // Time horizon model
  { id: 'avg-year', text: 'Average yearly return of the +20%/−10% asset: 5%', compute: () => 0.5 * 20 + 0.5 * -10, expected: 5 },
  { id: 'ploss-1', text: '1 year: 50% chance of a loss', compute: () => pLoss(1), expected: 50 },
  { id: 'ploss-5', text: '5 years: 18.8% (6 of 32 sequences, 18.75%)', compute: () => pLoss(5), expected: 18.75 },
  { id: 'seq-5', text: '5 years: 6 losing sequences out of 32', compute: () => choose(5, 0) + choose(5, 1), expected: 6 },
  { id: 'two-good-of-5', text: 'Two good years out of five already end above €10,000', compute: () => C * 1.2 ** 2 * 0.9 ** 3, expected: 10497.6, tolerance: 0.01 },
  { id: 'ploss-10', text: '10 years: 17.2% chance of a loss', compute: () => pLoss(10), expected: 17.2, tolerance: 0.05 },
  { id: 'ploss-20', text: '20 years: 13.2% chance of a loss', compute: () => pLoss(20), expected: 13.2, tolerance: 0.05 },
  { id: 'worst-1', text: 'Worst result after 1 year: −10.0%', compute: () => worst(1), expected: -10 },
  { id: 'worst-5', text: 'Worst result after 5 years: −41.0%', compute: () => worst(5), expected: -41, tolerance: 0.05 },
  { id: 'worst-10', text: 'Worst result after 10 years: −65.1%', compute: () => worst(10), expected: -65.1, tolerance: 0.05 },
  { id: 'worst-20', text: 'Worst result after 20 years: −87.8%', compute: () => worst(20), expected: -87.8, tolerance: 0.05 },
  // Loss asymmetry
  { id: 'recover-50', text: 'After a 50% fall, a 100% gain is needed to recover', compute: () => (1 / (1 - 0.5) - 1) * 100, expected: 100 },
];

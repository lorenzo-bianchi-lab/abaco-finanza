// Numeric examples in the "Diversification" term (src/content/terms/diversification.mdx).
// Two hypothetical assets, 50/50: A volatility 20%, expected return 6%; B volatility 8%, expected return 3%.
// Volatilities are in percentage points, so variances are in squared percentage points.
const w = 0.5;
const sA = 20;
const sB = 8;
const portfolioVol = (rho) => Math.sqrt(w * w * sA * sA + (1 - w) ** 2 * sB * sB + 2 * w * (1 - w) * rho * sA * sB);

// N equally weighted stocks, each with volatility 30% and pairwise correlation 0.3.
const nVol = (N, s = 30, rho = 0.3) => Math.sqrt((s * s) / N + (1 - 1 / N) * rho * s * s);

export default [
  { id: 'expected-return', text: 'Expected return: 0.5 × 6% + 0.5 × 3% = 4.5%', compute: () => w * 6 + (1 - w) * 3, expected: 4.5 },
  { id: 'var-rho-03', text: 'Variance with ρ = 0.3: 100 + 16 + 24 = 140', compute: () => portfolioVol(0.3) ** 2, expected: 140 },
  { id: 'var-term-a', text: '0.25 × 400 = 100', compute: () => 0.25 * 400, expected: 100 },
  { id: 'var-term-b', text: '0.25 × 64 = 16', compute: () => 0.25 * 64, expected: 16 },
  { id: 'var-term-cov', text: '2 × 0.5 × 0.5 × 0.3 × 20 × 8 = 24', compute: () => 2 * 0.5 * 0.5 * 0.3 * 20 * 8, expected: 24 },
  { id: 'vol-rho-1', text: 'Volatility with ρ = 1: 14.0%', compute: () => portfolioVol(1), expected: 14 },
  { id: 'vol-rho-03', text: 'Volatility with ρ = 0.3: √140 = 11.8%', compute: () => portfolioVol(0.3), expected: 11.8, tolerance: 0.05 },
  { id: 'vol-rho-0', text: 'Volatility with ρ = 0: 10.8%', compute: () => portfolioVol(0), expected: 10.8, tolerance: 0.05 },
  { id: 'vol-rho-neg02', text: 'Volatility with ρ = −0.2: 10.0%', compute: () => portfolioVol(-0.2), expected: 10 },
  { id: 'vol-rho-neg1', text: 'Volatility with ρ = −1: 6.0%', compute: () => portfolioVol(-1), expected: 6 },
  // Number of holdings
  { id: 'n1', text: '1 stock: 30.0%', compute: () => nVol(1), expected: 30 },
  { id: 'n2', text: '2 stocks: 24.2%', compute: () => nVol(2), expected: 24.2, tolerance: 0.05 },
  { id: 'n5', text: '5 stocks: 19.9%', compute: () => nVol(5), expected: 19.9, tolerance: 0.05 },
  { id: 'n10', text: '10 stocks: 18.2%', compute: () => nVol(10), expected: 18.2, tolerance: 0.05 },
  { id: 'n30', text: '30 stocks: 17.1%', compute: () => nVol(30), expected: 17.1, tolerance: 0.05 },
  { id: 'n100', text: '100 stocks: 16.6%', compute: () => nVol(100), expected: 16.6, tolerance: 0.05 },
  { id: 'n-limit', text: 'Very many stocks: 30% × √0.3 = 16.4%', compute: () => 30 * Math.sqrt(0.3), expected: 16.4, tolerance: 0.05 },
];

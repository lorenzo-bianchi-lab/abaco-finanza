// Numeric examples in the guide "How Stablecoins Work" (src/content/guides/how-stablecoins-work.mdx).
// Fictional issuers (Beta Money, Kappa); hypothetical rates held constant; no costs, fees or taxes.

// Beta Money: reserve income on €200 million of e-money tokens
const inCirculation = 200e6;
const depositShare = 0.3; // MiCA Article 54: at least 30% in bank deposits
const deposits = inCirculation * depositShare;
const securities = inCirculation - deposits;
const depositRate = 0.015;
const securitiesRate = 0.02;
const income = deposits * depositRate + securities * securitiesRate;

// Kappa: run with a 5% loss on the €90 million of corporate debt
const tokens = 100e6;
const cash = 10e6;
const debt = 90e6 * (1 - 0.05);
const reserve = cash + debt;
const afterFirst = reserve - 40e6; // 40 million tokens redeemed at €1
const afterSecond = afterFirst - 30e6; // a further 30 million redeemed at €1

// De-peg: selling 5,000 dollar stablecoins at $0.90
const sold = 5000 * 0.9;

export default [
  // Reserve income
  { id: 'deposits', text: '30% of €200 million in bank deposits: €60 million', compute: () => deposits / 1e6, expected: 60 },
  { id: 'securities', text: 'Remaining €140 million in short-term government securities', compute: () => securities / 1e6, expected: 140 },
  { id: 'deposit-income', text: '€60 million at 1.5%: €900,000', compute: () => deposits * depositRate, expected: 900000 },
  { id: 'securities-income', text: '€140 million at 2%: €2.8 million', compute: () => (securities * securitiesRate) / 1e6, expected: 2.8 },
  { id: 'total-income', text: 'Total reserve income: €3.7 million a year', compute: () => income / 1e6, expected: 3.7 },
  { id: 'income-pct', text: 'Income equals 1.85% of the tokens in circulation', compute: () => (income / inCirculation) * 100, expected: 1.85 },
  // Run on Kappa
  { id: 'debt-after-loss', text: '€90 million of debt down 5%: €85.5 million', compute: () => debt / 1e6, expected: 85.5 },
  { id: 'reserve', text: 'Reserve worth €95.5 million', compute: () => reserve / 1e6, expected: 95.5 },
  { id: 'per-token-start', text: 'Reserve per token before the run: €0.955 (95.5 cents)', compute: () => reserve / tokens, expected: 0.955 },
  { id: 'gap', text: 'Gap: €4.5 million', compute: () => (tokens * 1 - reserve) / 1e6, expected: 4.5 },
  { id: 'reserve-after-40', text: 'Reserve after 40 million redeemed at €1: €55.5 million', compute: () => afterFirst / 1e6, expected: 55.5 },
  { id: 'per-token-60', text: 'Reserve per remaining token (60 million left): €0.925', compute: () => afterFirst / (tokens - 40e6), expected: 0.925 },
  { id: 'reserve-after-70', text: 'Reserve after a further 30 million redeemed: €25.5 million', compute: () => afterSecond / 1e6, expected: 25.5 },
  { id: 'per-token-30', text: 'Reserve per remaining token (30 million left): €0.85', compute: () => afterSecond / (tokens - 70e6), expected: 0.85 },
  { id: 'gap-unchanged', text: 'The €4.5 million gap does not shrink: 30 million tokens − €25.5 million', compute: () => ((tokens - 70e6) * 1 - afterSecond) / 1e6, expected: 4.5 },
  // De-peg cost
  { id: 'depeg-proceeds', text: '5,000 tokens sold at $0.90: $4,500', compute: () => sold, expected: 4500 },
  { id: 'depeg-loss', text: 'Loss: $500', compute: () => 5000 - sold, expected: 500 },
  { id: 'depeg-loss-pct', text: 'Loss: 10%', compute: () => (1 - sold / 5000) * 100, expected: 10 },
  // Market data cited in the text (BIS, ECB)
  { id: 'two-issuers', text: 'ECB: USDT 63% + USDC 26% = about 90% of stablecoins (two issuers)', compute: () => 63 + 26, expected: 90, tolerance: 1.5 },
];

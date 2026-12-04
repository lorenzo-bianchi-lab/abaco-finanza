// Numeric examples in the guide "How to Build a Diversified Portfolio"
// (src/content/guides/build-a-diversified-portfolio.mdx).
// All figures are hypothetical: fictional investors and companies, no costs or taxes unless stated.

// Two assets, each with 10% volatility, split 50/50: σp = √(0.25·100 + 0.25·100 + 2·0.25·ρ·100).
const vol5050 = (rho) => Math.sqrt(0.25 * 100 + 0.25 * 100 + 2 * 0.5 * 0.5 * rho * 10 * 10);

// Rebalancing example: €50,000, target 60% stocks / 40% bonds, quarterly returns [stocks, bonds].
const QUARTERS = [[0.10, 0.0], [0.12, -0.01], [-0.15, 0.02], [0.06, 0.01]];
function run(mode) {
  let s = 30000;
  let b = 20000;
  const weights = [];
  const trades = [];
  QUARTERS.forEach(([rs, rb], i) => {
    s *= 1 + rs;
    b *= 1 + rb;
    const t = s + b;
    weights.push((s / t) * 100);
    const breach = s / t > 0.65 || s / t < 0.55;
    if ((mode === 'threshold' && breach) || (mode === 'calendar' && i === 3)) {
      trades.push({ quarter: i + 1, sell: s - 0.6 * t, bondsToAdd: s / 0.6 * 0.4 - b });
      s = 0.6 * t;
      b = 0.4 * t;
    }
  });
  return { weights, trades, end: s + b };
}
const cal = run('calendar');
const thr = run('threshold');

// Tax on the threshold sale: stocks cost €30,000 and were worth €36,960 before the sale.
const stocksBeforeSale = 30000 * 1.1 * 1.12;
const gainShare = (stocksBeforeSale - 30000) / stocksBeforeSale;
const realizedGain = thr.trades[0].sell * gainShare;

// Costs: €50,000 for 20 years at 5% gross.
const low = 50000 * (1 + 0.05 - 0.003) ** 20;
const high = 50000 * (1 + 0.05 - 0.015) ** 20;

export default [
  // Correlation table
  { id: 'corr-plus1', text: 'Correlation +1: volatility 10.0%', compute: () => vol5050(1), expected: 10.0, tolerance: 0.05 },
  { id: 'corr-plus05', text: 'Correlation +0.5: volatility 8.7%', compute: () => vol5050(0.5), expected: 8.7, tolerance: 0.05 },
  { id: 'corr-zero', text: 'Correlation 0: volatility 7.1%', compute: () => vol5050(0), expected: 7.1, tolerance: 0.05 },
  { id: 'corr-minus05', text: 'Correlation −0.5: volatility 5.0%', compute: () => vol5050(-0.5), expected: 5.0, tolerance: 0.05 },
  // Concentration
  { id: 'alpha-loss', text: 'Half of €40,000 in Alpha, shares fall 60%: loss of €12,000', compute: () => 20000 * 0.6, expected: 12000 },
  { id: 'alpha-loss-pct', text: '... which is 30% of the savings', compute: () => (20000 * 0.6) / 40000 * 100, expected: 30 },
  { id: 'fund-loss', text: 'Alpha at 2% of a fund: 60% × 2% = 1.2% of the fund', compute: () => 0.6 * 2, expected: 1.2 },
  // Rebalancing table
  { id: 'w-q1', text: 'Q1 stock weight: 62.3%', compute: () => cal.weights[0], expected: 62.3, tolerance: 0.05 },
  { id: 'w-q2', text: 'Q2 stock weight: 65.1%', compute: () => cal.weights[1], expected: 65.1, tolerance: 0.05 },
  { id: 'w-q3-cal', text: 'Q3 stock weight, calendar rule: 60.9%', compute: () => cal.weights[2], expected: 60.9, tolerance: 0.05 },
  { id: 'w-q3-thr', text: 'Q3 stock weight, threshold rule: 55.6%', compute: () => thr.weights[2], expected: 55.6, tolerance: 0.05 },
  { id: 'w-q4-cal', text: 'Q4 stock weight, calendar rule (before rebalancing): 62.0%', compute: () => cal.weights[3], expected: 62.0, tolerance: 0.05 },
  { id: 'w-q4-thr', text: 'Q4 stock weight, threshold rule: 56.7%', compute: () => thr.weights[3], expected: 56.7, tolerance: 0.05 },
  { id: 'thr-trigger', text: 'Threshold rule trades only after Q2', compute: () => thr.trades.length === 1 && thr.trades[0].quarter === 2 ? 1 : 0, expected: 1 },
  { id: 'end-cal', text: 'Year-end value, calendar rule: €53,698.92', compute: () => cal.end, expected: 53698.92 },
  { id: 'end-thr', text: 'Year-end value, threshold rule: €54,074.12', compute: () => thr.end, expected: 54074.12 },
  { id: 'sell-thr', text: 'Threshold rule sells €2,904 of stocks after Q2', compute: () => thr.trades[0].sell, expected: 2904 },
  { id: 'sell-cal', text: 'Calendar rule sells €1,081.61 of stocks at year-end', compute: () => cal.trades[0].sell, expected: 1081.61 },
  { id: 'gap', text: 'Threshold investor ends €375.20 ahead', compute: () => thr.end - cal.end, expected: 375.2 },
  { id: 'bonds-to-add', text: 'Adding €4,840 to bonds after Q2 restores 60/40', compute: () => thr.trades[0].bondsToAdd, expected: 4840 },
  // Tax on the sale
  { id: 'stocks-before', text: 'Stocks bought for €30,000 worth €36,960 after Q2', compute: () => stocksBeforeSale, expected: 36960 },
  { id: 'gain-share', text: 'About 18.8% of their value is unrealized gain', compute: () => gainShare * 100, expected: 18.8, tolerance: 0.05 },
  { id: 'realized-gain', text: 'Selling €2,904 realizes about €547 of gain', compute: () => realizedGain, expected: 547, tolerance: 0.5 },
  { id: 'tax', text: '26% tax on that gain: about €142', compute: () => realizedGain * 0.26, expected: 142, tolerance: 0.5 },
  // Costs
  { id: 'cost-low', text: '€50,000 at 5% − 0.3% for 20 years: about €125,286', compute: () => low, expected: 125286, tolerance: 0.5 },
  { id: 'cost-high', text: '€50,000 at 5% − 1.5% for 20 years: about €99,489', compute: () => high, expected: 99489, tolerance: 0.5 },
  { id: 'cost-gap', text: 'Difference: about €25,797', compute: () => low - high, expected: 25797, tolerance: 0.5 },
  { id: 'cost-gap-pct', text: '... or 20.6% less', compute: () => (1 - high / low) * 100, expected: 20.6, tolerance: 0.05 },
];

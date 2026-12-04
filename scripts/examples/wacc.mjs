// Numeric examples in the "Weighted Average Cost of Capital (WACC)" term (src/content/terms/wacc.mdx).
// Fictional company: Gamma Tools Ltd., the toolmaker used in the EBITDA and ROE entries (€ thousands).
// Illustrative assumptions, not market estimates: risk-free rate 3%, beta 1.2, equity risk premium 5%,
// pre-tax cost of new debt 5%, tax rate 25%. Market value of debt assumed equal to its book value.
const capm = (rf, beta, erp) => rf + beta * erp;
const wacc = (E, D, ke, kd, t) => (E / (D + E)) * ke + (D / (D + E)) * kd * (1 - t);
const E = 18000; // 1 million shares at €18
const D = 4000; // bank loans
const t = 0.25;
const ke = capm(3, 1.2, 5);
const base = wacc(E, D, ke, 5, t);

export default [
  { id: 'capm', text: 'Cost of equity: 3% + 1.2 × 5% = 9%', compute: () => ke, expected: 9 },
  { id: 'kd-after-tax', text: 'After-tax cost of debt: 5% × (1 − 25%) = 3.75%', compute: () => 5 * (1 - t), expected: 3.75 },
  { id: 'tax-saving', text: '€100 of interest saves €25 of tax at 25%', compute: () => 100 * t, expected: 25 },
  { id: 'kd-historical', text: 'Historical interest rate: 250 / 4,000 = 6.25%', compute: () => (250 / 4000) * 100, expected: 6.25 },
  { id: 'value', text: 'Total market value of capital: 18,000 + 4,000 = 22,000', compute: () => E + D, expected: 22000 },
  { id: 'w-equity', text: 'Equity weight: 18,000 / 22,000 = 81.8%', compute: () => (E / (E + D)) * 100, expected: 81.8, tolerance: 0.05 },
  { id: 'w-debt', text: 'Debt weight: 4,000 / 22,000 = 18.2%', compute: () => (D / (E + D)) * 100, expected: 18.2, tolerance: 0.05 },
  { id: 'contrib-equity', text: 'Equity contribution: 81.8% × 9% = 7.36 percentage points', compute: () => (E / (E + D)) * ke, expected: 7.36, tolerance: 0.005 },
  { id: 'contrib-debt', text: 'Debt contribution: 18.2% × 3.75% = 0.68 percentage points', compute: () => (D / (E + D)) * 3.75, expected: 0.68, tolerance: 0.005 },
  { id: 'wacc', text: 'WACC: 7.36 + 0.68, about 8.0%', compute: () => base, expected: 8.0, tolerance: 0.05 },
  // Book weights
  { id: 'book-w-equity', text: 'Book weights: equity 10,000 / 14,000 = 71.4%', compute: () => (10000 / 14000) * 100, expected: 71.4, tolerance: 0.05 },
  { id: 'wacc-book', text: 'WACC with book weights: 7.5%', compute: () => wacc(10000, D, ke, 5, t), expected: 7.5 },
  // No tax shield
  { id: 'wacc-no-shield', text: 'WACC if interest were not deductible: about 8.3%', compute: () => wacc(E, D, ke, 5, 0), expected: 8.3, tolerance: 0.05 },
  // Sensitivity
  { id: 'ke-beta-1', text: 'Cost of equity with beta 1.0: 8%', compute: () => capm(3, 1.0, 5), expected: 8 },
  { id: 'ke-beta-14', text: 'Cost of equity with beta 1.4: 10%', compute: () => capm(3, 1.4, 5), expected: 10 },
  { id: 'wacc-beta-1', text: 'WACC with beta 1.0: about 7.2%', compute: () => wacc(E, D, capm(3, 1.0, 5), 5, t), expected: 7.2, tolerance: 0.05 },
  { id: 'wacc-beta-14', text: 'WACC with beta 1.4: about 8.9%', compute: () => wacc(E, D, capm(3, 1.4, 5), 5, t), expected: 8.9, tolerance: 0.05 },
  { id: 'ke-erp-4', text: 'Cost of equity with a premium of 4%: 3% + 1.2 × 4% = 7.8%', compute: () => capm(3, 1.2, 4), expected: 7.8 },
  { id: 'ke-erp-6', text: 'Cost of equity with a premium of 6%: 3% + 1.2 × 6% = 10.2%', compute: () => capm(3, 1.2, 6), expected: 10.2 },
  { id: 'beta-12-amplifies', text: 'A beta of 1.2 moves about 20% more than the market', compute: () => (1.2 - 1) * 100, expected: 20 },
  { id: 'wacc-erp-4', text: 'WACC with an equity risk premium of 4%: about 7.1%', compute: () => wacc(E, D, capm(3, 1.2, 4), 5, t), expected: 7.1, tolerance: 0.05 },
  { id: 'wacc-erp-6', text: 'WACC with an equity risk premium of 6%: about 9.0%', compute: () => wacc(E, D, capm(3, 1.2, 6), 5, t), expected: 9.0, tolerance: 0.05 },
  // Value creation (ROIC from the ROE entry: 1,650 / 12,500)
  { id: 'roic', text: 'ROIC: 1,650 / (10,000 + 2,500) = 13.2%', compute: () => (1650 / 12500) * 100, expected: 13.2 },
  { id: 'capital-charge', text: 'Capital charge at the rounded WACC: 8.0% × 12,500 = 1,000', compute: () => (Math.round(base * 10) / 1000) * 12500, expected: 1000 },
  { id: 'economic-profit', text: 'Economic profit: 1,650 − 1,000 = 650', compute: () => 1650 - (Math.round(base * 10) / 1000) * 12500, expected: 650 },
  { id: 'spread', text: 'Spread of ROIC over WACC: 13.2% − 8.0% = 5.2 percentage points', compute: () => 13.2 - Math.round(base * 10) / 10, expected: 5.2 },
];

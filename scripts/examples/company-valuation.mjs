// Numeric examples in the guide "How to Value a Company: Multiples and Cash Flows"
// (src/content/guides/company-valuation.mdx).
// Fictional company: Altair Instruments Ltd. (€ millions, 10 million shares); fictional peers.
// Illustrative assumptions: tax rate 25%, WACC 9%, terminal growth 2%, year-end cash flows.
const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
const SHARES = 10;
const DEBT = 80;
const CASH = 20;
const ND = DEBT - CASH;
const REV0 = 200;
const EBITDA0 = 40;
const NI0 = 18;

// Peer multiples (fictional)
const EV_EBITDA = [7.0, 7.5, 8.5, 9.5];
const PE = [12, 13, 15, 16];
const EV_SALES = [1.2, 1.4, 1.6, 2.0];

// DCF forecast
const R = [210, 220, 230, 240, 250];
function dcf({ margin = 0.2, W = 0.09, g = 0.02 } = {}) {
  const F = R.map((r, i) => {
    const ebit = r * margin - 10; // D&A of 10 a year
    const nopat = ebit * 0.75;
    const dNWC = (r - (i ? R[i - 1] : REV0)) * 0.1;
    return nopat + 10 - 14 - dNWC; // capex of 14 a year
  });
  const pvF = F.map((f, i) => f / (1 + W) ** (i + 1));
  const sumPV = pvF.reduce((a, b) => a + b, 0);
  const tv = (F[4] * (1 + g)) / (W - g);
  const pvTV = tv / (1 + W) ** 5;
  const ev = sumPV + pvTV;
  return { F, pvF, sumPV, tv, pvTV, ev, equity: ev - ND, perShare: (ev - ND) / SHARES };
}
const base = dcf();

export default [
  // Starting figures
  { id: 'ebitda-margin', text: 'EBITDA margin: 40 / 200 = 20%', compute: () => (EBITDA0 / REV0) * 100, expected: 20 },
  { id: 'net-income', text: 'Net income: (30 − 6) × (1 − 25%) = 18', compute: () => (30 - 6) * 0.75, expected: NI0 },
  { id: 'net-debt', text: 'Net debt: 80 − 20 = 60', compute: () => ND, expected: 60 },
  // Relative valuation
  { id: 'median-ev-ebitda', text: 'Median peer EV/EBITDA: 8.0', compute: () => median(EV_EBITDA), expected: 8 },
  { id: 'mean-ev-ebitda', text: 'Average peer EV/EBITDA: about 8.1', compute: () => EV_EBITDA.reduce((a, b) => a + b) / 4, expected: 8.1, tolerance: 0.05 },
  { id: 'median-pe', text: 'Median peer P/E: 14', compute: () => median(PE), expected: 14 },
  { id: 'median-ev-sales', text: 'Median peer EV/Sales: 1.5', compute: () => median(EV_SALES), expected: 1.5 },
  { id: 'ev-from-ebitda', text: 'EV from EV/EBITDA: 8 × 40 = 320', compute: () => 8 * EBITDA0, expected: 320 },
  { id: 'eq-from-ebitda', text: 'Equity from EV/EBITDA: 320 − 60 = 260', compute: () => 8 * EBITDA0 - ND, expected: 260 },
  { id: 'ps-from-ebitda', text: 'Per share from EV/EBITDA: €26.00', compute: () => (8 * EBITDA0 - ND) / SHARES, expected: 26 },
  { id: 'eq-from-pe', text: 'Equity from P/E: 14 × 18 = 252', compute: () => 14 * NI0, expected: 252 },
  { id: 'ps-from-pe', text: 'Per share from P/E: €25.20', compute: () => (14 * NI0) / SHARES, expected: 25.2 },
  { id: 'ev-from-pe', text: 'Implied EV from P/E: 252 + 60 = 312', compute: () => 14 * NI0 + ND, expected: 312 },
  { id: 'ev-from-sales', text: 'EV from EV/Sales: 1.5 × 200 = 300', compute: () => 1.5 * REV0, expected: 300 },
  { id: 'eq-from-sales', text: 'Equity from EV/Sales: 300 − 60 = 240', compute: () => 1.5 * REV0 - ND, expected: 240 },
  { id: 'ps-from-sales', text: 'Per share from EV/Sales: €24.00', compute: () => (1.5 * REV0 - ND) / SHARES, expected: 24 },
  // WACC
  { id: 'ke', text: 'Cost of equity: 3% + 1.5 × 5% = 10.5%', compute: () => 3 + 1.5 * 5, expected: 10.5 },
  { id: 'kd', text: 'After-tax cost of debt: 4% × (1 − 25%) = 3%', compute: () => 4 * 0.75, expected: 3 },
  { id: 'wacc', text: 'WACC: 80% × 10.5% + 20% × 3% = 9.0%', compute: () => 0.8 * 10.5 + 0.2 * 3, expected: 9 },
  // Forecast table
  { id: 'ebitda-y1', text: 'EBITDA year 1: 20% × 210 = 42', compute: () => 0.2 * 210, expected: 42 },
  { id: 'ebitda-y5', text: 'EBITDA year 5: 20% × 250 = 50', compute: () => 0.2 * 250, expected: 50 },
  { id: 'tax-y0', text: 'Income tax: 25% × 24 = 6', compute: () => 0.25 * (30 - 6), expected: 6 },
  { id: 'ebit-row', text: 'EBIT years 1–5: 32, 34, 36, 38, 40 (sum 180)', compute: () => R.map((r) => r * 0.2 - 10).reduce((a, b) => a + b, 0), expected: 180 },
  { id: 'tax-row', text: 'Taxes on EBIT years 1–5: 8.0, 8.5, 9.0, 9.5, 10.0 (sum 45)', compute: () => R.map((r) => (r * 0.2 - 10) * 0.25).reduce((a, b) => a + b, 0), expected: 45 },
  { id: 'nopat-y1', text: 'Operating profit after tax year 1: (42 − 10) × 0.75 = 24', compute: () => (42 - 10) * 0.75, expected: 24 },
  { id: 'nopat-y5', text: 'Operating profit after tax year 5: (50 − 10) × 0.75 = 30', compute: () => (50 - 10) * 0.75, expected: 30 },
  { id: 'dnwc', text: 'Working capital increase: 10% × 10 = 1 a year', compute: () => 0.1 * (220 - 210), expected: 1 },
  { id: 'fcff-1', text: 'FCFF year 1: 19.0', compute: () => base.F[0], expected: 19 },
  { id: 'fcff-2', text: 'FCFF year 2: 20.5', compute: () => base.F[1], expected: 20.5 },
  { id: 'fcff-3', text: 'FCFF year 3: 22.0', compute: () => base.F[2], expected: 22 },
  { id: 'fcff-4', text: 'FCFF year 4: 23.5', compute: () => base.F[3], expected: 23.5 },
  { id: 'fcff-5', text: 'FCFF year 5: 25.0', compute: () => base.F[4], expected: 25 },
  { id: 'df-1', text: 'Discount factor year 1 at 9%: 0.917', compute: () => 1 / 1.09, expected: 0.917, tolerance: 0.0005 },
  { id: 'df-2', text: 'Discount factor year 2 at 9%: 0.842', compute: () => 1 / 1.09 ** 2, expected: 0.842, tolerance: 0.0005 },
  { id: 'df-3', text: 'Discount factor year 3 at 9%: 0.772', compute: () => 1 / 1.09 ** 3, expected: 0.772, tolerance: 0.0005 },
  { id: 'df-4', text: 'Discount factor year 4 at 9%: 0.708', compute: () => 1 / 1.09 ** 4, expected: 0.708, tolerance: 0.0005 },
  { id: 'df-5', text: 'Discount factor year 5 at 9%: 0.650', compute: () => 1 / 1.09 ** 5, expected: 0.65, tolerance: 0.0005 },
  { id: 'pv-1', text: 'PV of FCFF year 1: 17.43', compute: () => base.pvF[0], expected: 17.43 },
  { id: 'pv-2', text: 'PV of FCFF year 2: 17.25', compute: () => base.pvF[1], expected: 17.25 },
  { id: 'pv-3', text: 'PV of FCFF year 3: 16.99', compute: () => base.pvF[2], expected: 16.99 },
  { id: 'pv-4', text: 'PV of FCFF year 4: 16.65', compute: () => base.pvF[3], expected: 16.65 },
  { id: 'pv-5', text: 'PV of FCFF year 5: 16.25', compute: () => base.pvF[4], expected: 16.25 },
  { id: 'sum-pv', text: 'Sum of PVs, years 1–5: 84.57', compute: () => base.sumPV, expected: 84.57 },
  // Terminal value
  { id: 'fcff-6', text: 'FCFF year 6: 25 × 1.02 = 25.5', compute: () => base.F[4] * 1.02, expected: 25.5 },
  { id: 'tv', text: 'Terminal value: 25.5 / (9% − 2%) = 364.29', compute: () => base.tv, expected: 364.29 },
  { id: 'pv-tv', text: 'PV of terminal value: 364.29 / 1.09^5 = 236.76', compute: () => base.pvTV, expected: 236.76 },
  { id: 'tv-multiple', text: 'Terminal value is about 7.3 times year-5 EBITDA', compute: () => base.tv / 50, expected: 7.3, tolerance: 0.05 },
  { id: 'ev', text: 'Enterprise value: 84.57 + 236.76 = 321.33', compute: () => base.ev, expected: 321.33 },
  { id: 'tv-share', text: 'Terminal value share of EV: about 74%', compute: () => (base.pvTV / base.ev) * 100, expected: 74, tolerance: 0.5 },
  { id: 'equity', text: 'Equity value: 321.33 − 60 = 261.33', compute: () => base.equity, expected: 261.33 },
  { id: 'per-share', text: 'Value per share: €26.13', compute: () => base.perShare, expected: 26.13 },
  { id: 'implied-ev-ebitda', text: 'DCF value implies about 8.0 times current EBITDA', compute: () => base.ev / EBITDA0, expected: 8.0, tolerance: 0.05 },
  { id: 'debt-weight', text: 'Net debt is about 19% of the DCF enterprise value', compute: () => (ND / base.ev) * 100, expected: 19, tolerance: 0.5 },
  // Sensitivity table: value per share (€)
  { id: 's-8-15', text: 'WACC 8%, g 1.5%: €29.26', compute: () => dcf({ W: 0.08, g: 0.015 }).perShare, expected: 29.26 },
  { id: 's-8-20', text: 'WACC 8%, g 2.0%: €31.62', compute: () => dcf({ W: 0.08, g: 0.02 }).perShare, expected: 31.62 },
  { id: 's-8-25', text: 'WACC 8%, g 2.5%: €34.40', compute: () => dcf({ W: 0.08, g: 0.025 }).perShare, expected: 34.4 },
  { id: 's-9-15', text: 'WACC 9%, g 1.5%: €24.45', compute: () => dcf({ W: 0.09, g: 0.015 }).perShare, expected: 24.45 },
  { id: 's-9-25', text: 'WACC 9%, g 2.5%: €28.08', compute: () => dcf({ W: 0.09, g: 0.025 }).perShare, expected: 28.08 },
  { id: 's-10-15', text: 'WACC 10%, g 1.5%: €20.77', compute: () => dcf({ W: 0.1, g: 0.015 }).perShare, expected: 20.77 },
  { id: 's-10-20', text: 'WACC 10%, g 2.0%: €22.02', compute: () => dcf({ W: 0.1, g: 0.02 }).perShare, expected: 22.02 },
  { id: 's-10-25', text: 'WACC 10%, g 2.5%: €23.45', compute: () => dcf({ W: 0.1, g: 0.025 }).perShare, expected: 23.45 },
  { id: 's-range', text: 'Highest value is about 1.7 times the lowest', compute: () => dcf({ W: 0.08, g: 0.025 }).perShare / dcf({ W: 0.1, g: 0.015 }).perShare, expected: 1.7, tolerance: 0.05 },
  // Margin scenarios
  { id: 'margin-18', text: 'EBITDA margin of 18%: €21.25 per share', compute: () => dcf({ margin: 0.18 }).perShare, expected: 21.25 },
  { id: 'margin-22', text: 'EBITDA margin of 22%: €31.02 per share', compute: () => dcf({ margin: 0.22 }).perShare, expected: 31.02 },
];

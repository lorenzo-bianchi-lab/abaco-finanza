// Numeric examples in the "Net Present Value (NPV)" term (src/content/terms/net-present-value.mdx).
// Hypothetical figures: a fictional company, Delta Foods Ltd., and its packaging line.
// After-tax cash flows at year-end, constant discount rate, no inflation adjustment.
const npv = (r, cfs) => cfs.reduce((s, c, t) => s + c / (1 + r) ** t, 0);
const irr = (cfs) => {
  let lo = -0.99;
  let hi = 1;
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (npv(m, cfs) > 0) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
};
const P = [-500000, 120000, 150000, 160000, 140000, 100000];
const pv = (t, r = 0.08) => P[t] / (1 + r) ** t;

export default [
  // Present value basics
  { id: 'pv-1y', text: '€1,000 in one year at 5% is worth €952.38 today', compute: () => 1000 / 1.05, expected: 952.38 },
  { id: 'pv-3y', text: '€1,000 in three years at 5% is worth €863.84 today', compute: () => 1000 / 1.05 ** 3, expected: 863.84 },
  // Delta Foods table at 8%
  { id: 'df-1', text: 'Discount factor year 1 at 8%: 0.9259', compute: () => 1 / 1.08, expected: 0.9259, tolerance: 0.00005 },
  { id: 'df-2', text: 'Discount factor year 2 at 8%: 0.8573', compute: () => 1 / 1.08 ** 2, expected: 0.8573, tolerance: 0.00005 },
  { id: 'df-3', text: 'Discount factor year 3 at 8%: 0.7938', compute: () => 1 / 1.08 ** 3, expected: 0.7938, tolerance: 0.00005 },
  { id: 'df-4', text: 'Discount factor year 4 at 8%: 0.7350', compute: () => 1 / 1.08 ** 4, expected: 0.735, tolerance: 0.00005 },
  { id: 'df-5', text: 'Discount factor year 5 at 8%: 0.6806', compute: () => 1 / 1.08 ** 5, expected: 0.6806, tolerance: 0.00005 },
  { id: 'pv-y1', text: 'PV of €120,000 in year 1: €111,111', compute: () => pv(1), expected: 111111, tolerance: 0.5 },
  { id: 'pv-y2', text: 'PV of €150,000 in year 2: €128,601', compute: () => pv(2), expected: 128601, tolerance: 0.5 },
  { id: 'pv-y3', text: 'PV of €160,000 in year 3: €127,013', compute: () => pv(3), expected: 127013, tolerance: 0.5 },
  { id: 'pv-y4', text: 'PV of €140,000 in year 4: €102,904', compute: () => pv(4), expected: 102904, tolerance: 0.5 },
  { id: 'pv-y5', text: 'PV of €100,000 in year 5: €68,058', compute: () => pv(5), expected: 68058, tolerance: 0.5 },
  { id: 'inflows-nominal', text: 'Undiscounted inflows: €670,000', compute: () => P.slice(1).reduce((a, b) => a + b, 0), expected: 670000 },
  { id: 'inflows-gap', text: 'Undiscounted surplus over the €500,000 cost: €170,000', compute: () => P.reduce((a, b) => a + b, 0), expected: 170000 },
  { id: 'pv-inflows', text: 'Present value of inflows at 8%: €537,688', compute: () => npv(0.08, P) + 500000, expected: 537688, tolerance: 0.5 },
  { id: 'npv-8', text: 'NPV at 8%: €37,688', compute: () => npv(0.08, P), expected: 37688, tolerance: 0.5 },
  { id: 'pi-8', text: 'Profitability index at 8%: 537,688 / 500,000 = 1.08', compute: () => (npv(0.08, P) + 500000) / 500000, expected: 1.08, tolerance: 0.005 },
  // Sensitivity to the discount rate
  { id: 'npv-4', text: 'NPV at 4%: €98,173', compute: () => npv(0.04, P), expected: 98173, tolerance: 0.5 },
  { id: 'npv-6', text: 'NPV at 6%: €66,665', compute: () => npv(0.06, P), expected: 66665, tolerance: 0.5 },
  { id: 'npv-10', text: 'NPV at 10%: €10,982', compute: () => npv(0.1, P), expected: 10982, tolerance: 0.5 },
  { id: 'npv-12', text: 'NPV at 12%: −€13,678', compute: () => npv(0.12, P), expected: -13678, tolerance: 0.5 },
  { id: 'npv-14', text: 'NPV at 14%: −€36,493', compute: () => npv(0.14, P), expected: -36493, tolerance: 0.5 },
  { id: 'npv-10pct-lower', text: 'Every inflow 10% lower: NPV at 8% about −€16,081', compute: () => npv(0.08, P.map((c, t) => (t ? c * 0.9 : c))), expected: -16081, tolerance: 0.5 },
  { id: 'irr', text: 'IRR of the packaging line: about 10.9%', compute: () => irr(P) * 100, expected: 10.9, tolerance: 0.05 },
  { id: 'npv-at-irr', text: 'NPV at the IRR is zero', compute: () => npv(irr(P), P), expected: 0, tolerance: 0.01 },
  // NPV vs. IRR: projects of different size (one-year projects at 8%)
  { id: 'small-npv', text: 'Small project: €10,000 now, €13,000 in a year: NPV €2,037', compute: () => npv(0.08, [-10000, 13000]), expected: 2037, tolerance: 0.5 },
  { id: 'small-irr', text: 'Small project IRR: 30%', compute: () => irr([-10000, 13000]) * 100, expected: 30, tolerance: 0.01 },
  { id: 'large-npv', text: 'Large project: €100,000 now, €120,000 in a year: NPV €11,111', compute: () => npv(0.08, [-100000, 120000]), expected: 11111, tolerance: 0.5 },
  { id: 'large-irr', text: 'Large project IRR: 20%', compute: () => irr([-100000, 120000]) * 100, expected: 20, tolerance: 0.01 },
];

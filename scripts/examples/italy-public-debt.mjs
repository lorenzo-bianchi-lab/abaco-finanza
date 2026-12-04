// Numeric examples in "Italy's Public Debt Explained" (src/content/guides/italy-public-debt.mdx).
// Italy figures: Eurostat (October 21, 2026), Istat (September 22, 2026) and Bank of Italy
// (October 15, 2026). The 140% country is fictional (no stock-flow adjustments).
const debt = { 2022: 2764638, 2023: 2870273, 2024: 2967833, 2025: 3097093 }; // € million
const gdp = { 2022: 1998269, 2023: 2141761, 2024: 2210595, 2025: 2265003 }; // € million
const netBorrowing = { 2022: -161186, 2023: -151966, 2024: -74835, 2025: -69736 };
const primary = { 2022: -79579, 2023: -74193, 2024: 10640, 2025: 17422 };
const interest = (y) => primary[y] - netBorrowing[y];
const ratio = (y) => (debt[y] / gdp[y]) * 100;

// Bank of Italy, end-2025 (€ million)
const total25 = 3097093;
const holders25 = { boi: 574073, mfi: 617917, ofi: 392855, other: 449008, nonres: 1063240 };
const holders24 = { boi: 642130, mfi: 596640, ofi: 394655, other: 418394, nonres: 916014 };
const instr25 = { mlt: 2475650, cash: 170660, st: 130157, eu: 123417, loans: 110730, other: 86480 };
const share = (x, t = total25) => (x / t) * 100;

const step = (b, i, g, pb) => (b * (1 + i)) / (1 + g) - pb;
const path = (b, i, g, pb, n) => {
  let x = b;
  for (let t = 0; t < n; t++) x = step(x, i, g, pb);
  return x;
};

export default [
  // Size (table, in € billion and %)
  { id: 'debt-2025-bn', text: 'Debt at end-2025: €3,097.1 billion', compute: () => debt[2025] / 1000, expected: 3097.1, tolerance: 0.05 },
  { id: 'ratio-2022', text: '2022: 138.4%', compute: () => ratio(2022), expected: 138.4, tolerance: 0.05 },
  { id: 'ratio-2023', text: '2023: 134.0%', compute: () => ratio(2023), expected: 134.0, tolerance: 0.05 },
  { id: 'ratio-2024', text: '2024: 134.3%', compute: () => ratio(2024), expected: 134.3, tolerance: 0.05 },
  { id: 'ratio-2025', text: '2025: 136.7%', compute: () => ratio(2025), expected: 136.7, tolerance: 0.05 },
  { id: 'aug-2026', text: 'End-August 2026 (provisional): €3,200.8 billion', compute: () => 3200848 / 1000, expected: 3200.8, tolerance: 0.05 },
  // Instruments (end-2025)
  { id: 'instr-mlt', text: 'Medium- and long-term securities: 79.9%', compute: () => share(instr25.mlt), expected: 79.9, tolerance: 0.05 },
  { id: 'instr-cash', text: 'Currency and deposits: 5.5%', compute: () => share(instr25.cash), expected: 5.5, tolerance: 0.05 },
  { id: 'instr-st', text: 'Short-term securities: 4.2%', compute: () => share(instr25.st), expected: 4.2, tolerance: 0.05 },
  { id: 'instr-eu', text: 'Loans from European institutions: 4.0%', compute: () => share(instr25.eu), expected: 4.0, tolerance: 0.05 },
  { id: 'instr-loans', text: 'Bank loans: 3.6%', compute: () => share(instr25.loans), expected: 3.6, tolerance: 0.05 },
  { id: 'instr-other', text: 'Other liabilities: 2.8%', compute: () => share(instr25.other), expected: 2.8, tolerance: 0.05 },
  { id: 'central', text: 'Central government share: 3,016,756 / 3,097,093 = 97.4%', compute: () => share(3016756), expected: 97.4, tolerance: 0.05 },
  { id: 'short-maturity', text: 'Debt due within one year: 595,009 / 3,097,093 = 19.2% (about a fifth)', compute: () => share(595009), expected: 19.2, tolerance: 0.05 },
  // Holders
  { id: 'h25-boi', text: 'Bank of Italy, end-2025: 18.5%', compute: () => share(holders25.boi), expected: 18.5, tolerance: 0.05 },
  { id: 'h25-mfi', text: 'Banks and other MFIs, end-2025: 20.0%', compute: () => share(holders25.mfi), expected: 20.0, tolerance: 0.05 },
  { id: 'h25-ofi', text: 'Other financial institutions, end-2025: 12.7%', compute: () => share(holders25.ofi), expected: 12.7, tolerance: 0.05 },
  { id: 'h25-other', text: 'Other residents, end-2025: 14.5%', compute: () => share(holders25.other), expected: 14.5, tolerance: 0.05 },
  { id: 'h25-nonres', text: 'Non-residents, end-2025: 34.3%', compute: () => share(holders25.nonres), expected: 34.3, tolerance: 0.05 },
  { id: 'h25-sum', text: 'Holder categories add up to total debt', compute: () => Object.values(holders25).reduce((a, b) => a + b, 0), expected: total25 },
  { id: 'h25-residents', text: 'Italian residents, Bank of Italy included: about two thirds (65.7%)', compute: () => 100 - share(holders25.nonres), expected: 65.7, tolerance: 0.05 },
  { id: 'h24-boi', text: 'Bank of Italy, end-2024: 21.6%', compute: () => share(holders24.boi, debt[2024]), expected: 21.6, tolerance: 0.05 },
  { id: 'h24-mfi', text: 'Banks and other MFIs, end-2024: 20.1%', compute: () => share(holders24.mfi, debt[2024]), expected: 20.1, tolerance: 0.05 },
  { id: 'h24-ofi', text: 'Other financial institutions, end-2024: 13.3%', compute: () => share(holders24.ofi, debt[2024]), expected: 13.3, tolerance: 0.05 },
  { id: 'h24-other', text: 'Other residents, end-2024: 14.1%', compute: () => share(holders24.other, debt[2024]), expected: 14.1, tolerance: 0.05 },
  { id: 'h24-nonres', text: 'Non-residents, end-2024: 30.9%', compute: () => share(holders24.nonres, debt[2024]), expected: 30.9, tolerance: 0.05 },
  { id: 'boi-change', text: 'Bank of Italy holdings fell by about €68 billion in 2025', compute: () => (holders24.boi - holders25.boi) / 1000, expected: 68, tolerance: 0.5 },
  { id: 'nonres-change', text: 'Non-residents’ holdings rose by about €147 billion in 2025', compute: () => (holders25.nonres - holders24.nonres) / 1000, expected: 147, tolerance: 0.5 },
  // Interest (derived from Istat)
  { id: 'int-2022', text: '2022 interest: €81.6 billion', compute: () => interest(2022) / 1000, expected: 81.6, tolerance: 0.05 },
  { id: 'int-2022-gdp', text: '2022 interest: 4.1% of GDP', compute: () => share(interest(2022), gdp[2022]), expected: 4.1, tolerance: 0.05 },
  { id: 'int-2023', text: '2023 interest: €77.8 billion', compute: () => interest(2023) / 1000, expected: 77.8, tolerance: 0.05 },
  { id: 'int-2023-gdp', text: '2023 interest: 3.6% of GDP', compute: () => share(interest(2023), gdp[2023]), expected: 3.6, tolerance: 0.05 },
  { id: 'int-2024', text: '2024 interest: €85.5 billion', compute: () => interest(2024) / 1000, expected: 85.5, tolerance: 0.05 },
  { id: 'int-2024-gdp', text: '2024 interest: 3.9% of GDP', compute: () => share(interest(2024), gdp[2024]), expected: 3.9, tolerance: 0.05 },
  { id: 'int-2025', text: '2025 interest: €87.2 billion', compute: () => interest(2025) / 1000, expected: 87.2, tolerance: 0.05 },
  { id: 'int-2025-gdp', text: '2025 interest: 3.8% of GDP (close to 4%)', compute: () => share(interest(2025), gdp[2025]), expected: 3.8, tolerance: 0.05 },
  { id: 'implicit-rate', text: '2025 interest / end-2024 debt: about 2.9%', compute: () => share(interest(2025), debt[2024]), expected: 2.9, tolerance: 0.05 },
  // Recent years through the formula
  { id: 'fall-2023', text: '2023: ratio fell by 4.4 points (138.4 → 134.0)', compute: () => 138.4 - 134.0, expected: 4.4 },
  { id: 'gdp-g-2023', text: '2023 nominal GDP growth: about 7.2%', compute: () => (gdp[2023] / gdp[2022] - 1) * 100, expected: 7.2, tolerance: 0.05 },
  { id: 'price-part-2023', text: '2023: nominal 7.2% vs real 1.0% (Istat) → implied price rise about 6.1%, most of the increase', compute: () => ((gdp[2023] / gdp[2022]) / 1.01 - 1) * 100, expected: 6.1, tolerance: 0.05 },
  { id: 'debt-g-2023', text: '2023 debt growth: 3.8%', compute: () => (debt[2023] / debt[2022] - 1) * 100, expected: 3.8, tolerance: 0.05 },
  { id: 'rise-2025', text: '2025: ratio rose by 2.4 points (134.3 → 136.7)', compute: () => 136.7 - 134.3, expected: 2.4 },
  { id: 'gdp-g-2025', text: '2025 nominal GDP growth: about 2.5%', compute: () => (gdp[2025] / gdp[2024] - 1) * 100, expected: 2.5, tolerance: 0.05 },
  { id: 'debt-g-2025', text: '2025 debt growth: 4.4%', compute: () => (debt[2025] / debt[2024] - 1) * 100, expected: 4.4, tolerance: 0.05 },
  { id: 'debt-incr-2025', text: '2025 debt increase: €129.3 billion', compute: () => (debt[2025] - debt[2024]) / 1000, expected: 129.3, tolerance: 0.05 },
  { id: 'deficit-2025-bn', text: '2025 deficit: €69.7 billion', compute: () => -netBorrowing[2025] / 1000, expected: 69.7, tolerance: 0.05 },
  { id: 'sfa-2025', text: 'Stock-flow adjustment: about €59.5 billion', compute: () => (debt[2025] - debt[2024] + netBorrowing[2025]) / 1000, expected: 59.5, tolerance: 0.05 },
  // Fictional country: b = 140, i = 3%
  { id: 'fx-balanced', text: '140 × 1.03 / 1.035 = 139.32%', compute: () => step(140, 0.03, 0.035, 0), expected: 139.32 },
  { id: 'fx-surplus-1y', text: 'g = 3.5%, pb = 1: 138.32% after one year', compute: () => step(140, 0.03, 0.035, 1), expected: 138.32 },
  { id: 'fx-surplus-5y', text: 'g = 3.5%, pb = 1: about 131.7% after five years', compute: () => path(140, 0.03, 0.035, 1, 5), expected: 131.7, tolerance: 0.05 },
  { id: 'fx-lowg-1y', text: 'g = 2%, pb = 1: 140.37% after one year', compute: () => step(140, 0.03, 0.02, 1), expected: 140.37 },
  { id: 'fx-lowg-5y', text: 'g = 2%, pb = 1: about 141.9% after five years', compute: () => path(140, 0.03, 0.02, 1, 5), expected: 141.9, tolerance: 0.05 },
  { id: 'fx-stabilizing', text: 'Stabilizing surplus at 2% growth: 140 × 1% / 1.02 = 1.37% of GDP', compute: () => (140 * 0.01) / 1.02, expected: 1.37 },
];

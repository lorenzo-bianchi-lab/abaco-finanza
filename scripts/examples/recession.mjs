// Numeric examples in the "Recession" term (src/content/terms/recession.mdx).
// Two fictional economies; quarterly real GDP changes are hypothetical.
const path = (start, changes) => changes.reduce((levels, g) => [...levels, levels[levels.length - 1] * (1 + g)], [start]);
const A = path(100, [0.003, -0.002, -0.005, 0.001]); // [100, 100.3, 100.0994, 99.5989, 99.6985]
const B = path(100, [-0.015, 0.001, -0.012]);
const consecutiveDeclines = (changes) => changes.some((g, k) => k > 0 && g < 0 && changes[k - 1] < 0);

export default [
  { id: 'a-q1', text: 'Index after +0.3%: 100.3', compute: () => A[1], expected: 100.3 },
  { id: 'a-q2', text: 'Index after −0.2%: about 100.10', compute: () => A[2], expected: 100.1, tolerance: 0.005 },
  { id: 'a-q3', text: 'Index after −0.5%: about 99.60', compute: () => A[3], expected: 99.6, tolerance: 0.005 },
  { id: 'a-q4', text: 'Index after +0.1%: about 99.70', compute: () => A[4], expected: 99.7, tolerance: 0.005 },
  { id: 'a-technical', text: 'Economy A has two consecutive negative quarters (1 = yes)', compute: () => Number(consecutiveDeclines([0.003, -0.002, -0.005, 0.001])), expected: 1 },
  { id: 'a-peak-trough', text: 'Peak to trough, output fell by about 0.7%', compute: () => (A[3] / A[1] - 1) * 100, expected: -0.7, tolerance: 0.005 },
  { id: 'a-year', text: 'After four quarters, 0.3% below the starting level', compute: () => (A[4] / A[0] - 1) * 100, expected: -0.3, tolerance: 0.005 },
  { id: 'b-total', text: 'Economy B ends about 2.6% lower', compute: () => (B[3] / B[0] - 1) * 100, expected: -2.6, tolerance: 0.05 },
  { id: 'b-technical', text: 'Economy B has no two consecutive negative quarters (0 = no)', compute: () => Number(consecutiveDeclines([-0.015, 0.001, -0.012])), expected: 0 },
  { id: 'nber-2020', text: 'NBER 2020 recession: February peak to April trough = two months', compute: () => 4 - 2, expected: 2 },
];

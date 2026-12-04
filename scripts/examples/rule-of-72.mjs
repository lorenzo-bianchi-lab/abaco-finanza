// Numeric examples in the "Rule of 72" term (src/content/terms/rule-of-72.mdx).
// Hypothetical figures: constant annual rates, annual compounding unless stated, no taxes or costs.
const exact = (pct) => Math.log(2) / Math.log(1 + pct / 100); // exact doubling time, annual compounding
const errPct = (rule, pct) => ((rule / pct) / exact(pct) - 1) * 100; // error of a rule, in percent
const k = (pct) => pct * exact(pct); // constant that would make the rule exact at this rate

const table = [
  // [rate, rule of 72, rule of 70, exact, error of rule of 72 in %]
  [1, 72, 70, 69.66, 3.4],
  [2, 36, 35, 35.0, 2.8],
  [4, 18, 17.5, 17.67, 1.9],
  [6, 12, 11.67, 11.9, 0.9],
  [8, 9, 8.75, 9.01, -0.1],
  [10, 7.2, 7, 7.27, -1.0],
  [12, 6, 5.83, 6.12, -1.9],
  [20, 3.6, 3.5, 3.8, -5.3],
];

const checks = [];
for (const [r, r72, r70, ex, err] of table) {
  checks.push({ id: `r72-${r}`, text: `Rule of 72 at ${r}%: ${r72} years`, compute: () => 72 / r, expected: r72 });
  checks.push({ id: `r70-${r}`, text: `Rule of 70 at ${r}%: ${r70} years`, compute: () => 70 / r, expected: r70 });
  checks.push({ id: `exact-${r}`, text: `Exact doubling time at ${r}%: ${ex} years`, compute: () => exact(r), expected: ex });
  checks.push({ id: `err-${r}`, text: `Error of the rule of 72 at ${r}%: ${err}%`, compute: () => errPct(72, r), expected: err, tolerance: 0.05 });
}

export default [
  ...checks,
  // Why it works
  { id: 'ln2', text: 'ln 2 = 0.693', compute: () => Math.log(2), expected: 0.693, tolerance: 0.0005 },
  { id: 'k-2', text: 'Constant that makes the rule exact at 2%: about 70', compute: () => k(2), expected: 70, tolerance: 0.05 },
  { id: 'k-8', text: 'Constant that makes the rule exact at 8%: about 72', compute: () => k(8), expected: 72, tolerance: 0.1 },
  { id: 'k-20', text: 'Constant that makes the rule exact at 20%: about 76', compute: () => k(20), expected: 76, tolerance: 0.1 },
  {
    id: 'exact-at',
    text: 'The rule of 72 is exact at a rate of about 7.85%',
    compute: () => {
      let lo = 1, hi = 20;
      for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; if (k(m) < 72) lo = m; else hi = m; }
      return lo;
    },
    expected: 7.85,
  },
  {
    id: 'within-2pct',
    text: 'Between 4% and 12% the rule of 72 is within 2% of the exact answer (max abs error, %)',
    compute: () => { let m = 0; for (let r = 4; r <= 12.0001; r += 0.25) m = Math.max(m, Math.abs(errPct(72, r))); return m < 2 ? 1 : 0; },
    expected: 1,
  },
  { id: 'cont-6', text: 'Continuous compounding at 6%: 69.3 / 6 = 11.55 years (exact ln 2 / 0.06 = 11.55)', compute: () => Math.log(2) / 0.06, expected: 11.55 },
  { id: 'rule693-6', text: 'Rule of 69.3 at 6%: 11.55 years', compute: () => 69.3 / 6, expected: 11.55 },
  // Example: €10,000 at 6%
  { id: 'ex-rule', text: '€10,000 at 6%: rule gives 12 years', compute: () => 72 / 6, expected: 12 },
  { id: 'ex-value-12', text: '€10,000 at 6% for 12 years = €20,121.96', compute: () => 10000 * 1.06 ** 12, expected: 20121.96 },
  { id: 'ex-rate-10y', text: 'Rate to double in 10 years: rule 7.2%', compute: () => 72 / 10, expected: 7.2 },
  { id: 'ex-rate-10y-exact', text: 'Rate to double in 10 years: exact 7.18%', compute: () => (2 ** (1 / 10) - 1) * 100, expected: 7.18 },
  // Inflation
  { id: 'infl-rule', text: 'Prices double at 3% inflation in about 24 years', compute: () => 72 / 3, expected: 24 },
  { id: 'infl-exact', text: 'Exact at 3%: 23.45 years', compute: () => exact(3), expected: 23.45 },
  { id: 'infl-100', text: '€100 after 24 years of 3% inflation buys what €49.19 buys today', compute: () => 100 / 1.03 ** 24, expected: 49.19 },
  // Costs
  { id: 'cost-gross', text: '6% before costs: doubles in about 12 years', compute: () => 72 / 6, expected: 12 },
  { id: 'cost-net', text: '4% after 2 points of costs: doubles in about 18 years', compute: () => 72 / (6 - 2), expected: 18 },
  // Debt
  { id: 'debt-rule', text: 'A balance growing at 18% doubles in about 4 years', compute: () => 72 / 18, expected: 4 },
  { id: 'debt-monthly', text: '18% nominal charged monthly: doubles in 3.88 years', compute: () => Math.log(2) / Math.log(1 + 0.18 / 12) / 12, expected: 3.88 },
  // FAQ
  { id: 'simple-4', text: 'Simple interest at 4%: 100 / 4 = 25 years to double', compute: () => 100 / 4, expected: 25 },
  { id: 'quad-6', text: 'Quadrupling at 6%: 144 / 6 = 24 years', compute: () => 144 / 6, expected: 24 },
  { id: 'quad-6-exact', text: 'Quadrupling at 6%, exact: 23.79 years', compute: () => Math.log(4) / Math.log(1.06), expected: 23.79 },
];

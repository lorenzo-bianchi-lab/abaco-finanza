// Numeric examples in the "Euribor" term (src/content/terms/euribor.mdx).
// Panel contributions and mortgage rates are hypothetical. Market figures (ECB data) are noted where used.
const pmt = (P, annualRate, n) => {
  const i = annualRate / 12;
  return (P * i) / (1 - (1 + i) ** -n);
};

// Hypothetical three-month contributions from 20 panel banks (percent).
const low = [2.48, 2.53, 2.55];
const mid = [2.57, 2.575, 2.58, 2.59, 2.595, 2.6, 2.6, 2.6, 2.605, 2.61, 2.615, 2.62, 2.625, 2.63];
const high = [2.65, 2.7, 2.79];
const all = [...high, ...mid, ...low];

// Trim the highest and lowest 15% and average the rest (equal weights), rounded to three decimals.
function euribor(contribs) {
  const sorted = [...contribs].sort((a, b) => a - b);
  const k = Math.round(sorted.length * 0.15);
  const kept = sorted.slice(k, sorted.length - k);
  return kept.reduce((a, b) => a + b, 0) / kept.length;
}
const avg = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

const P = 150000;
const n = 240;
const spread = 0.012;

export default [
  // Trimmed average
  { id: 'panel-size', text: '20 hypothetical contributions', compute: () => all.length, expected: 20 },
  { id: 'trim-count', text: '15% of 20 = 3 discarded at each end', compute: () => 20 * 0.15, expected: 3 },
  { id: 'kept-count', text: '14 rates remain', compute: () => all.length - 2 * 3, expected: 14 },
  { id: 'trimmed-mean', text: 'Trimmed average: 2.601%', compute: () => euribor(all), expected: 2.601, tolerance: 0.0005 },
  { id: 'kept-range-min', text: 'Remaining rates start at 2.570%', compute: () => Math.min(...mid), expected: 2.57 },
  { id: 'kept-range-max', text: 'Remaining rates end at 2.630%', compute: () => Math.max(...mid), expected: 2.63 },
  { id: 'simple-mean', text: 'Simple average of all 20: 2.606%', compute: () => avg(all), expected: 2.606, tolerance: 0.0005 },
  // Mortgage reset on €150,000, 240 months, three-month Euribor + 1.20 points
  { id: 'rate-base', text: 'Euribor 2.50% + 1.20 = 3.70%', compute: () => (0.025 + spread) * 100, expected: 3.7 },
  { id: 'installment-base', text: 'Installment at 3.70%: €885.43', compute: () => pmt(P, 0.037, n), expected: 885.43 },
  { id: 'interest-first', text: 'First-month interest: €150,000 × 3.70% / 12 = €462.50', compute: () => (P * 0.037) / 12, expected: 462.5 },
  { id: 'rate-plus25', text: 'Euribor 2.75% + 1.20 = 3.95%', compute: () => (0.0275 + spread) * 100, expected: 3.95 },
  { id: 'installment-plus25', text: 'Installment at 3.95%: €905.02', compute: () => pmt(P, 0.0395, n), expected: 905.02 },
  { id: 'diff-plus25', text: '€19.59 more a month', compute: () => pmt(P, 0.0395, n) - pmt(P, 0.037, n), expected: 19.59 },
  { id: 'diff-plus25-year', text: 'About €235 more a year', compute: () => (pmt(P, 0.0395, n) - pmt(P, 0.037, n)) * 12, expected: 235, tolerance: 0.5 },
  { id: 'rate-plus100', text: 'Euribor 3.50% + 1.20 = 4.70%', compute: () => (0.035 + spread) * 100, expected: 4.7 },
  { id: 'installment-plus100', text: 'Installment at 4.70%: €965.24', compute: () => pmt(P, 0.047, n), expected: 965.24 },
  { id: 'pct-plus100', text: 'About 9.0% more', compute: () => (pmt(P, 0.047, n) / pmt(P, 0.037, n) - 1) * 100, expected: 9.0, tolerance: 0.05 },
  // Floor
  { id: 'negative-euribor-rate', text: 'Euribor −0.50% + 1.20 = 0.70%', compute: () => -0.5 + 1.2, expected: 0.7 },
  { id: 'floor-applies', text: 'With a 1.00% floor, the rate stays at 1.00%', compute: () => Math.max(-0.5 + 1.2, 1.0), expected: 1.0 },
  // Euribor vs. €STR (ECB data: 3M Euribor November 2026 average 2.7874762%; €STR 2.444% on December 1, 2026)
  { id: 'euribor-nov-rounded', text: 'Three-month Euribor averaged 2.79% in November 2026', compute: () => 2.7874762, expected: 2.79 },
  { id: 'euribor-estr-gap', text: 'Gap with €STR: about 0.34 percentage points', compute: () => 2.7874762 - 2.444, expected: 0.34, tolerance: 0.005 },
  { id: 'estr-volume', text: '€61,362 million of €STR volume = about €61 billion', compute: () => 61362 / 1000, expected: 61, tolerance: 0.5 },
];

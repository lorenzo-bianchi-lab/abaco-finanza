// Numeric examples in the "Phases of the Business Cycle" guide (src/content/guides/business-cycle.mdx).
// U.S. averages and durations are NBER figures; the ten-quarter economy is fictional.
const growth = [0.6, 0.5, 0.3, -0.4, -0.9, -0.3, 0.2, 0.5, 0.7, 0.6];
const index = (() => {
  let x = 100;
  return growth.map((g) => (x *= 1 + g / 100));
})();
const peak = Math.max(...index.slice(0, 4));
const trough = Math.min(...index);

export default [
  // NBER chronology (derived figures)
  { id: 'cycle-1945', text: 'Since 1945: 10.3 + 64.2 = 74.5 months from trough to trough', compute: () => 10.3 + 64.2, expected: 74.5 },
  { id: 'share-contraction', text: 'Contractions about 14% of the time since 1945', compute: () => (10.3 / (10.3 + 64.2)) * 100, expected: 14, tolerance: 0.5 },
  { id: 'long-expansion', text: '128 months = more than ten and a half years', compute: () => 128 / 12, expected: 10.67 },
  { id: 'months-2009-2020', text: 'June 2009 to February 2020 = 128 months', compute: () => (2020 - 2009) * 12 + (2 - 6), expected: 128 },
  { id: 'months-2007-2009', text: 'December 2007 to June 2009 = 18 months', compute: () => (2009 - 2007) * 12 + (6 - 12), expected: 18 },
  { id: 'months-1990-1991', text: 'July 1990 to March 1991 = 8 months', compute: () => (1991 - 1990) * 12 + (3 - 7), expected: 8 },
  { id: 'months-2001', text: 'March 2001 to November 2001 = 8 months', compute: () => 11 - 3, expected: 8 },
  { id: 'months-2020', text: 'February 2020 to April 2020 = 2 months', compute: () => 4 - 2, expected: 2 },
  // Fictional cycle: GDP index
  { id: 'q1', text: 'Quarter 1 index: 100.60', compute: () => index[0], expected: 100.6 },
  { id: 'q2', text: 'Quarter 2 index: 101.10', compute: () => index[1], expected: 101.1 },
  { id: 'q3', text: 'Quarter 3 index: 101.41 (peak)', compute: () => index[2], expected: 101.41 },
  { id: 'q4', text: 'Quarter 4 index: 101.00', compute: () => index[3], expected: 101.0 },
  { id: 'q5', text: 'Quarter 5 index: 100.09', compute: () => index[4], expected: 100.09 },
  { id: 'q6', text: 'Quarter 6 index: 99.79 (trough)', compute: () => index[5], expected: 99.79 },
  { id: 'q7', text: 'Quarter 7 index: 99.99', compute: () => index[6], expected: 99.99 },
  { id: 'q8', text: 'Quarter 8 index: 100.49', compute: () => index[7], expected: 100.49 },
  { id: 'q9', text: 'Quarter 9 index: 101.19', compute: () => index[8], expected: 101.19 },
  { id: 'q10', text: 'Quarter 10 index: 101.80', compute: () => index[9], expected: 101.8 },
  { id: 'peak-quarter', text: 'Peak in quarter 3', compute: () => index.indexOf(peak) + 1, expected: 3 },
  { id: 'trough-quarter', text: 'Trough in quarter 6', compute: () => index.indexOf(trough) + 1, expected: 6 },
  { id: 'decline', text: 'Peak-to-trough fall of about 1.6%', compute: () => (1 - trough / peak) * 100, expected: 1.6, tolerance: 0.05 },
  { id: 'regain', text: 'GDP first exceeds the previous peak in quarter 10', compute: () => index.findIndex((v, i) => i > 5 && v > peak) + 1, expected: 10 },
];

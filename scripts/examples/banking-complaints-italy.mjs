// Numeric examples in the "How Out-of-Court Banking Complaints Work in Italy" guide
// (src/content/guides/banking-complaints-italy.mdx). People, company, and amounts are fictional.
const day = (y, m, d) => Date.UTC(y, m - 1, d);
const DAY = 86400000;
const addDays = (t, n) => t + n * DAY;
const addMonths = (t, n) => {
  const d = new Date(t);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, d.getUTCDate());
};
const received = day(2027, 1, 11);
const ABF_LIMIT = 200000;
const ACF_LIMIT = 500000;

export default [
  // Giulia (ABF)
  { id: 'fee-total', text: '€12 a quarter for two years: 8 × €12 = €96', compute: () => 2 * 4 * 12, expected: 96 },
  { id: 'received-monday', text: 'January 11, 2027 is a Monday', compute: () => new Date(received).getUTCDay(), expected: 1 },
  { id: 'reply-deadline', text: '60 days after January 11, 2027 = March 12, 2027', compute: () => addDays(received, 60), expected: day(2027, 3, 12) },
  { id: 'reply-deadline-friday', text: 'March 12, 2027 is a Friday', compute: () => new Date(addDays(received, 60)).getUTCDay(), expected: 5 },
  { id: 'abf-window', text: 'Twelve months after the complaint: January 11, 2028', compute: () => addMonths(received, 12), expected: day(2028, 1, 11) },
  { id: 'giulia-within-limit', text: '€96 is within the ABF’s €200,000 limit', compute: () => Number(96 <= ABF_LIMIT), expected: 1 },
  // Paolo (ACF)
  { id: 'paolo-within-limit', text: '€40,000 is within the ACF’s €500,000 limit', compute: () => Number(40000 <= ACF_LIMIT), expected: 1 },
  // Delta Srl (court)
  { id: 'delta-excess', text: '€250,000 claim is €50,000 above the ABF limit', compute: () => 250000 - ABF_LIMIT, expected: 50000 },
  // ABF maximum decision time: 90 days plus up to 90 days of extensions
  { id: 'abf-max-decision', text: 'Decision within 90 days, extendable by up to 90 more: at most 180 days', compute: () => 90 + 90, expected: 180 },
];

// Numeric examples in the "SEPA and Instant Bank Transfers" guide (src/content/guides/sepa-instant-transfers.mdx).
// Business days = Monday to Friday; the example assumes no public holidays
// (the first TARGET holiday after March 6, 2027 is Good Friday, March 26, 2027).
const day = (y, m, d) => Date.UTC(y, m - 1, d);
const DAY = 86400000;
const isBusinessDay = (t) => ![0, 6].includes(new Date(t).getUTCDay());
const onOrAfter = (t) => {
  let x = t;
  while (!isBusinessDay(x)) x += DAY;
  return x;
};
const addBusinessDays = (t, n) => {
  let x = t;
  for (let k = 0; k < n; ) {
    x += DAY;
    if (isBusinessDay(x)) k++;
  }
  return x;
};
const addMonths = (t, n) => {
  const d = new Date(t);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, d.getUTCDate());
};

const sat = day(2027, 3, 6);
const received = onOrAfter(sat);
const deadline = addBusinessDays(received, 1);

export default [
  { id: 'sat-is-saturday', text: 'March 6, 2027 is a Saturday', compute: () => new Date(sat).getUTCDay(), expected: 6 },
  { id: 'received-monday', text: 'Order on Saturday counts as received on Monday, March 8', compute: () => received, expected: day(2027, 3, 8) },
  { id: 'deadline-tuesday', text: 'Must reach the payee’s bank by the end of Tuesday, March 9', compute: () => deadline, expected: day(2027, 3, 9) },
  { id: 'days-gained', text: 'Three days after pressing “send” (Saturday to Tuesday)', compute: () => (deadline - sat) / DAY, expected: 3 },
  { id: 'duplicate-recall', text: 'Duplicate executed Monday, March 8: recall within 10 banking business days, by Monday, March 22', compute: () => addBusinessDays(day(2027, 3, 8), 10), expected: day(2027, 3, 22) },
  { id: 'before-good-friday', text: 'The 10-day window ends before Good Friday (March 26, 2027), so no holiday falls inside it', compute: () => Number(addBusinessDays(day(2027, 3, 8), 10) < day(2027, 3, 26)), expected: 1 },
  { id: 'fraud-recall', text: 'Fraud recall: 13 months after March 8, 2027 = April 8, 2028', compute: () => addMonths(day(2027, 3, 8), 13), expected: day(2028, 4, 8) },
  { id: 'sepa-countries', text: 'SEPA: 27 EU + 3 EEA + 11 non-EEA countries = 41', compute: () => 27 + 3 + 11, expected: 41 },
  { id: 'non-eea-list', text: 'The non-EEA list names 11 countries', compute: () => ['Albania', 'Andorra', 'Moldova', 'Monaco', 'Montenegro', 'North Macedonia', 'San Marino', 'Serbia', 'Switzerland', 'United Kingdom', 'Vatican City State'].length, expected: 11 },
];

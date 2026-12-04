// Numeric examples in the "Bank Transfer" term (src/content/terms/bank-transfer.mdx).
// Fictional Alpha Bank: cut-off 4:00 p.m. for online orders, €0.50 online, €4 at a branch.
// Business days = Monday to Friday; the example assumes no public holidays.
const day = (y, m, d) => Date.UTC(y, m - 1, d);
const DAY = 86400000;
const isBusinessDay = (t) => {
  const w = new Date(t).getUTCDay();
  return w !== 0 && w !== 6;
};
// Next business day on or after t.
const onOrAfter = (t) => {
  let x = t;
  while (!isBusinessDay(x)) x += DAY;
  return x;
};
// Add n business days to t.
const addBusinessDays = (t, n) => {
  let x = t;
  let k = 0;
  while (k < n) {
    x += DAY;
    if (isBusinessDay(x)) k++;
  }
  return x;
};
// Day on which an order counts as received (hour in 24h format, cut-off at 16:00).
const received = (t, hour, cutoff = 16) => (isBusinessDay(t) && hour < cutoff ? t : onOrAfter(t + DAY));
// Deadline for the money to reach the payee's bank: end of the next business day (+1 for paper orders).
const deadline = (t, hour, paper = false) => addBusinessDays(received(t, hour), paper ? 2 : 1);

const thu = day(2027, 1, 14);
const fri = day(2027, 1, 15);

export default [
  { id: 'thu-is-thursday', text: 'January 14, 2027 is a Thursday', compute: () => new Date(thu).getUTCDay(), expected: 4 },
  { id: 'before-cutoff', text: 'Online at 3:00 p.m. Thursday: deadline end of Friday, January 15', compute: () => deadline(thu, 15), expected: day(2027, 1, 15) },
  { id: 'after-cutoff-received', text: 'Online at 6:30 p.m. Thursday: counts as received on Friday, January 15', compute: () => received(thu, 18.5), expected: day(2027, 1, 15) },
  { id: 'after-cutoff-deadline', text: 'Online at 6:30 p.m. Thursday: deadline end of Monday, January 18', compute: () => deadline(thu, 18.5), expected: day(2027, 1, 18) },
  { id: 'after-cutoff-delay', text: 'Missing the cut-off moves the deadline by three calendar days', compute: () => (deadline(thu, 18.5) - deadline(thu, 15)) / DAY, expected: 3 },
  { id: 'paper-friday', text: 'Paper order at the branch on Friday: deadline end of Tuesday, January 19', compute: () => deadline(fri, 10, true), expected: day(2027, 1, 19) },
  { id: 'fees-online', text: '12 online transfers × €0.50 = €6', compute: () => 12 * 0.5, expected: 6 },
  { id: 'fees-branch', text: '12 branch transfers × €4 = €48', compute: () => 12 * 4, expected: 48 },
  { id: 'fees-gap', text: 'Difference: €42 a year', compute: () => 12 * 4 - 12 * 0.5, expected: 42 },
];

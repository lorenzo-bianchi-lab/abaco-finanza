// Numeric examples in the "Current Account" term (src/content/terms/current-account.mdx).
// Alpha Package and Beta Basic are fictional accounts; €34.20 is the Italian annual stamp duty
// quoted by the Bank of Italy. Interest on the balance is ignored.
const alpha = () => 7 * 12;
const beta = (withdrawals) => withdrawals * 2;
const STAMP = 34.2;

export default [
  { id: 'alpha-year', text: 'Alpha Package: €7 a month = €84 a year', compute: () => alpha(), expected: 84 },
  { id: 'beta-light', text: 'Beta Basic, 12 withdrawals: 12 × €2 = €24', compute: () => beta(12), expected: 24 },
  { id: 'beta-heavy', text: 'Beta Basic, 48 withdrawals: €96', compute: () => beta(48), expected: 96 },
  { id: 'break-even', text: 'Break-even: €84 / €2 = 42 withdrawals a year', compute: () => alpha() / 2, expected: 42 },
  { id: 'alpha-stamp', text: 'Alpha Package with stamp duty: €118.20', compute: () => alpha() + STAMP, expected: 118.2 },
  { id: 'beta-light-stamp', text: 'Beta Basic, light use, with stamp duty: €58.20', compute: () => beta(12) + STAMP, expected: 58.2 },
  { id: 'beta-heavy-stamp', text: 'Beta Basic, heavy use, with stamp duty: €130.20', compute: () => beta(48) + STAMP, expected: 130.2 },
  { id: 'joint-account', text: 'Joint account of two holders: 2 × €100,000 = €200,000 covered', compute: () => 2 * 100000, expected: 200000 },
];

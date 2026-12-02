// Numeric examples in the guide "How to Choose a Bank Account" (src/content/guides/choose-a-bank-account.mdx).
// Lira Online and Fiorino Classic are fictional accounts; Sara and Davide are fictional customers.
// Interest and taxes (including Italy's stamp duty) are ignored.
// Lira Online: €3 a month, waived in months with a salary or pension credited; first 3 withdrawals
// a month free, then €2 each. Fiorino Classic: €6.50 a month, all-inclusive.
const lira = (monthsWithSalary, withdrawalsPerMonth) =>
  3 * (12 - monthsWithSalary) + Math.max(0, withdrawalsPerMonth - 3) * 2 * 12;
const fiorino = () => 6.5 * 12;

export default [
  { id: 'fiorino-year', text: 'Fiorino Classic: €6.50 a month = €78 a year', compute: () => fiorino(), expected: 78 },
  { id: 'sara-fees', text: 'Sara, Lira Online monthly fees: €0 (salary every month)', compute: () => 3 * (12 - 12), expected: 0 },
  { id: 'sara-withdrawals', text: 'Sara, paid withdrawals: 1 a month × €2 × 12 = €24', compute: () => (4 - 3) * 2 * 12, expected: 24 },
  { id: 'sara-lira', text: 'Sara, Lira Online total: €24', compute: () => lira(12, 4), expected: 24 },
  { id: 'davide-fees', text: 'Davide, Lira Online monthly fees: 12 × €3 = €36', compute: () => 3 * 12, expected: 36 },
  { id: 'davide-withdrawals', text: 'Davide, paid withdrawals: 3 a month × €2 × 12 = €72', compute: () => (6 - 3) * 2 * 12, expected: 72 },
  { id: 'davide-lira', text: 'Davide, Lira Online total: €108', compute: () => lira(0, 6), expected: 108 },
  { id: 'sara-gap', text: 'For Sara, Lira Online is €54 cheaper a year', compute: () => fiorino() - lira(12, 4), expected: 54 },
  { id: 'davide-gap', text: 'For Davide, Lira Online is €30 more expensive a year', compute: () => lira(0, 6) - fiorino(), expected: 30 },
  { id: 'davide-4', text: 'Davide with 4 withdrawals a month: Lira Online costs €60', compute: () => lira(0, 4), expected: 60 },
  { id: 'davide-4-cheaper', text: 'At €60, Lira Online is cheaper than Fiorino Classic (€78) for Davide', compute: () => Number(lira(0, 4) < fiorino()), expected: 1 },
  { id: 'joint-cover', text: 'Joint account of two holders: up to 2 × €100,000 = €200,000 covered', compute: () => 2 * 100000, expected: 200000 },
];

// Numeric examples in the term "MiCA Regulation" (src/content/terms/mica-regulation.mdx).
// Fictional crypto-asset Omega held with a fictional CASP, Delta Custody. No fees or taxes.
const units = 4;
const priceAtLoss = 500;
const laterPrice = 800;
const crashPrice = 200;
const cap = units * priceAtLoss; // Article 75(8): liability capped at market value when the loss occurred

export default [
  { id: 'holding', text: '4 units of Omega at €500 = €2,000', compute: () => units * priceAtLoss, expected: 2000 },
  { id: 'cap', text: 'Liability cap: 4 × €500 = €2,000', compute: () => cap, expected: 2000 },
  { id: 'later-value', text: 'At €800 the 4 units would be worth €3,200', compute: () => units * laterPrice, expected: 3200 },
  { id: 'not-owed', text: 'Extra €1,200 above the cap is not owed', compute: () => units * laterPrice - cap, expected: 1200 },
  { id: 'crash-value', text: 'Omega falls to €200: holding worth €800', compute: () => units * crashPrice, expected: 800 },
  { id: 'crash-loss', text: 'Crash: loss of €1,200', compute: () => units * priceAtLoss - units * crashPrice, expected: 1200 },
  { id: 'crash-pct', text: 'Crash: loss of 60%', compute: () => (1 - crashPrice / priceAtLoss) * 100, expected: 60 },
];

// Numeric examples in the "Deposit Insurance" term (src/content/terms/deposit-insurance.mdx).
// Aurora Bank, Giulia and Marco are fictional. Coverage level: €100,000 per depositor per bank
// (EU rule as of December 2026). Joint accounts split equally; no debts to the bank and no
// temporarily high balances.
const LIMIT = 100000;
const covered = (eligible) => Math.min(eligible, LIMIT);

const joint = 60000;
const jointShare = joint / 2;
const giulia = 35000 + 45000 + 20000 + jointShare;
const marco = 25000 + jointShare;
const allDeposits = 35000 + 45000 + 20000 + joint + 25000;

export default [
  { id: 'joint-two-holders', text: 'Joint account of two holders with no other deposits: covered up to €200,000', compute: () => 2 * covered(LIMIT), expected: 200000 },
  { id: 'joint-share', text: 'Half of the €60,000 joint account: €30,000 each', compute: () => jointShare, expected: 30000 },
  { id: 'giulia-total', text: 'Giulia: €35,000 + €45,000 + €20,000 + €30,000 = €130,000', compute: () => giulia, expected: 130000 },
  { id: 'giulia-covered', text: 'Giulia covered: €100,000', compute: () => covered(giulia), expected: 100000 },
  { id: 'giulia-uncovered', text: 'Giulia not covered: €30,000', compute: () => giulia - covered(giulia), expected: 30000 },
  { id: 'marco-total', text: 'Marco: €25,000 + €30,000 = €55,000', compute: () => marco, expected: 55000 },
  { id: 'marco-covered', text: 'Marco covered: €55,000 (not covered: €0)', compute: () => covered(marco), expected: 55000 },
  { id: 'couple-deposits', text: 'Couple’s deposits at Aurora Bank: €185,000', compute: () => allDeposits, expected: 185000 },
  { id: 'couple-covered', text: 'Repaid within seven working days: €155,000', compute: () => covered(giulia) + covered(marco), expected: 155000 },
  { id: 'couple-check', text: 'Covered + uncovered = all deposits (€155,000 + €30,000 = €185,000)', compute: () => covered(giulia) + covered(marco) + (giulia - covered(giulia)) + (marco - covered(marco)), expected: 185000 },
  { id: 'giulia-moved', text: 'With €30,000 at another bank, Giulia’s Aurora total is exactly €100,000 and fully covered', compute: () => (giulia - 30000) - covered(giulia - 30000), expected: 0 },
];

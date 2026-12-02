// Numeric examples in the "How Investments Are Taxed in Italy" guide
// (src/content/guides/investment-taxation-italy.mdx).
// Italian rules for tax year 2026: 26% on most financial income (Decree-Law 66/2014, art. 3);
// 12.5% on interest from Italian and white-list government bonds; gains on those bonds and the
// government-bond share of fund income counted at 48.08% (51.92% excluded).
// Stamp duty and IVAFE: 0.2% a year of value. Fictional securities; no commissions or other costs.
const RATE = 0.26;
const GOV_RATE = 0.125;
const GOV_SHARE = 0.4808;
const EXCLUDED = 0.5192;

// Fund example: fictional bond ETF Delta Bond, €2,000 gain, 40% average in government bonds.
const fundGain = 2000;
const govPart = fundGain * 0.4;
const excluded = govPart * EXCLUDED;
const fundTaxable = fundGain - excluded;
const fundTax = fundTaxable * RATE;

// Timing example: Alpha gain €4,000 (March 2026), Beta loss €2,500 (September 2026), Gamma gain €2,500 (2027).
const alpha = 4000;
const beta = 2500;
const gamma = 2500;
const adminTax2026 = alpha * RATE; // loss realized after the gain: no refund
const adminTax2027 = Math.max(0, gamma - beta) * RATE;
const declTax2026 = (alpha - beta) * RATE;
const declTax2027 = gamma * RATE;

export default [
  // Rates
  { id: 'gov-effective', text: '26% × 48.08% = 12.5%', compute: () => RATE * GOV_SHARE * 100, expected: 12.5 },
  { id: 'shares-complement', text: '48.08% counted means 51.92% excluded', compute: () => (1 - GOV_SHARE) * 100, expected: 51.92 },
  { id: 'coupon-corporate', text: '€1,000 of corporate bond coupons: €740 kept', compute: () => 1000 * (1 - RATE), expected: 740 },
  { id: 'coupon-btp', text: '€1,000 of BTP coupons: €875 kept', compute: () => 1000 * (1 - GOV_RATE), expected: 875 },
  // Fund example
  { id: 'fund-gov-part', text: 'Income attributable to government bonds: 40% × €2,000 = €800', compute: () => govPart, expected: 800 },
  { id: 'fund-excluded', text: 'Excluded: 51.92% × €800 = €415.36', compute: () => excluded, expected: 415.36 },
  { id: 'fund-taxable', text: 'Taxable: €2,000 − €415.36 = €1,584.64', compute: () => fundTaxable, expected: 1584.64 },
  { id: 'fund-tax', text: 'Tax at 26%: €412.01', compute: () => fundTax, expected: 412.01 },
  { id: 'fund-tax-full', text: 'Without the reduction: €520', compute: () => fundGain * RATE, expected: 520 },
  { id: 'fund-effective', text: 'Effective rate about 20.6%', compute: () => (fundTax / fundGain) * 100, expected: 20.6, tolerance: 0.05 },
  // Losses
  { id: 'loss-expiry', text: 'Loss realized in 2026 usable until tax year 2030', compute: () => 2026 + 4, expected: 2030 },
  { id: 'admin-2026', text: 'Administered: €1,040 withheld in March (26% of €4,000)', compute: () => adminTax2026, expected: 1040 },
  { id: 'admin-2027', text: 'Administered: stored loss cancels the 2027 gain, no tax', compute: () => adminTax2027, expected: 0 },
  { id: 'admin-total', text: 'Administered total: €1,040', compute: () => adminTax2026 + adminTax2027, expected: 1040 },
  { id: 'decl-net-2026', text: 'Declarative: 2026 net gain €1,500', compute: () => alpha - beta, expected: 1500 },
  { id: 'decl-2026', text: 'Declarative: tax on 2026 net gain €390', compute: () => declTax2026, expected: 390 },
  { id: 'decl-2027', text: 'Declarative: tax on 2027 gain €650', compute: () => declTax2027, expected: 650 },
  { id: 'decl-total', text: 'Declarative total: €1,040', compute: () => declTax2026 + declTax2027, expected: 1040 },
  { id: 'no-later-gain', text: 'Without a later gain, administered pays €650 more (€1,040 vs. €390)', compute: () => adminTax2026 - declTax2026, expected: 650 },
  // Stamp duty
  { id: 'stamp-year', text: '0.2% of €50,000 = €100 a year', compute: () => 50000 * 0.002, expected: 100 },
  { id: 'stamp-10y', text: '€1,000 over 10 years at constant value', compute: () => 50000 * 0.002 * 10, expected: 1000 },
];

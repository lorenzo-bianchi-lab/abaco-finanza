// Numeric examples in the "Tax Deductions vs. Tax Credits" guide (src/content/guides/deductions-vs-credits.mdx).
// 2026 IRPEF brackets: 23% up to €28,000, 33% from €28,000 to €50,000, 43% above €50,000.
// Gross tax only unless stated; regional and municipal surcharges ignored unless stated.
const grossIrpef = (y) =>
  0.23 * Math.min(y, 28000) + 0.33 * Math.max(0, Math.min(y, 50000) - 28000) + 0.43 * Math.max(0, y - 50000);
const saving = (y, d) => grossIrpef(y) - grossIrpef(y - d);
const CREDIT = 0.19 * 1000;

// Pension credit (TUIR art. 13(3)(b)) for total income between €8,500 and €28,000, full year.
const pensionCredit = (y) => 700 + (1255 * (28000 - y)) / 19500;
const bruno = 9000;
const brunoNet = Math.max(0, grossIrpef(bruno) - pensionCredit(bruno));

export default [
  // Comparison table: €1,000 deduction vs. €1,000 of expenses with a 19% credit
  { id: 'gross-20k', text: 'Gross IRPEF at €20,000: €4,600', compute: () => grossIrpef(20000), expected: 4600 },
  { id: 'ded-20k', text: '€1,000 deduction at €20,000 saves €230', compute: () => saving(20000, 1000), expected: 230 },
  { id: 'ded-40k', text: '€1,000 deduction at €40,000 saves €330', compute: () => saving(40000, 1000), expected: 330 },
  { id: 'ded-70k', text: '€1,000 deduction at €70,000 saves €430', compute: () => saving(70000, 1000), expected: 430 },
  { id: 'credit-19', text: '19% credit on €1,000 = €190', compute: () => CREDIT, expected: 190 },
  { id: 'gap-20k', text: 'Gap at €20,000: €40', compute: () => saving(20000, 1000) - CREDIT, expected: 40 },
  { id: 'gap-40k', text: 'Gap at €40,000: €140', compute: () => saving(40000, 1000) - CREDIT, expected: 140 },
  { id: 'gap-70k', text: 'Gap at €70,000: €240', compute: () => saving(70000, 1000) - CREDIT, expected: 240 },
  // Equivalent deduction
  { id: 'equiv-23', text: 'Deduction worth €190 at 23%: about €826', compute: () => 190 / 0.23, expected: 826, tolerance: 0.5 },
  { id: 'equiv-33', text: 'Deduction worth €190 at 33%: about €576', compute: () => 190 / 0.33, expected: 576, tolerance: 0.5 },
  { id: 'equiv-43', text: 'Deduction worth €190 at 43%: about €442', compute: () => 190 / 0.43, expected: 442, tolerance: 0.5 },
  // Surcharges
  { id: 'surcharge', text: 'At a hypothetical combined surcharge of 2.53%, a €1,000 deduction saves another €25.30', compute: () => 1000 * 0.0253, expected: 25.3 },
  // Insufficient tax: Bruno, pensioner with €9,000
  { id: 'bruno-gross', text: 'Bruno gross IRPEF: 23% × €9,000 = €2,070', compute: () => grossIrpef(bruno), expected: 2070 },
  { id: 'bruno-credit', text: 'Bruno pension credit: about €1,922.82', compute: () => pensionCredit(bruno), expected: 1922.82 },
  { id: 'bruno-net', text: 'Bruno net IRPEF: about €147.18', compute: () => brunoNet, expected: 147.18 },
  { id: 'bruno-medical-base', text: 'Medical expenses €1,129.11 minus €129.11 = €1,000', compute: () => 1129.11 - 129.11, expected: 1000 },
  { id: 'bruno-total-credits', text: 'Total credits: about €1,922.82 + €190 = €2,112.82', compute: () => pensionCredit(bruno) + CREDIT, expected: 2112.82 },
  { id: 'bruno-used', text: 'Credit actually used: about €147.18', compute: () => Math.min(CREDIT, brunoNet), expected: 147.18 },
  { id: 'bruno-lost', text: 'Credit lost: about €42.82', compute: () => CREDIT - Math.min(CREDIT, brunoNet), expected: 42.82 },
  { id: 'bruno-ded-gross', text: 'With a €1,000 deduction, gross tax €1,840, below the €1,922.82 credit', compute: () => grossIrpef(bruno - 1000), expected: 1840 },
  { id: 'bruno-ded-saving', text: 'The deduction saves about €147.18, not €230', compute: () => brunoNet - Math.max(0, grossIrpef(bruno - 1000) - pensionCredit(bruno)), expected: 147.18 },
  // Art. 16-ter cap
  { id: 'cap-75-100-0', text: '€75,000–€100,000, no children: €14,000 × 0.50 = €7,000', compute: () => 14000 * 0.5, expected: 7000 },
  { id: 'cap-75-100-1', text: 'One child: €14,000 × 0.70 = €9,800', compute: () => 14000 * 0.7, expected: 9800 },
  { id: 'cap-75-100-2', text: 'Two children: €14,000 × 0.85 = €11,900', compute: () => 14000 * 0.85, expected: 11900 },
  { id: 'cap-100-0', text: 'Above €100,000, no children: €8,000 × 0.50 = €4,000', compute: () => 8000 * 0.5, expected: 4000 },
  { id: 'cap-100-1', text: 'Above €100,000, one child: €5,600', compute: () => 8000 * 0.7, expected: 5600 },
  { id: 'cap-100-2', text: 'Above €100,000, two children: €6,800', compute: () => 8000 * 0.85, expected: 6800 },
  { id: 'cap-example-full', text: '19% of €9,000 = €1,710 without the cap', compute: () => 0.19 * 9000, expected: 1710 },
  { id: 'cap-example-capped', text: '19% of €7,000 = €1,330 with the cap', compute: () => 0.19 * 7000, expected: 1330 },
  { id: 'cap-example-lost', text: 'Credit lost to the cap: €380', compute: () => 0.19 * 9000 - 0.19 * 7000, expected: 380 },
  // Art. 15(3-bis) taper
  { id: 'taper-180k', text: 'At €180,000: (€240,000 − €180,000) ÷ €120,000 = 50%', compute: () => ((240000 - 180000) / 120000) * 100, expected: 50 },
  { id: 'taper-180k-credit', text: '€190 credit falls to €95', compute: () => CREDIT * ((240000 - 180000) / 120000), expected: 95 },
];

// Numeric examples in the "Filing Taxes in Italy: The 730 Return Explained" guide
// (src/content/guides/italy-730-tax-return.mdx).
// IRPEF brackets for tax year 2026: 23% up to €28,000, 33% from €28,000 to €50,000, 43% above €50,000.
// Employment credit is zero above €50,000 of total income (TUIR art. 13(1)).
// Medical expenses: 19% credit on the part above €129.11 (730/2026 instructions, Section E).
// Fictional employee; hypothetical combined surcharge rate of 2.53%.
const BRACKETS = [[28000, 0.23], [50000, 0.33], [Infinity, 0.43]];

function grossTax(income) {
  let total = 0;
  let lower = 0;
  for (const [upper, rate] of BRACKETS) {
    if (income > lower) total += (Math.min(income, upper) - lower) * rate;
    lower = upper;
  }
  return total;
}

const income = 55000;
const pension = 1000;
const medical = 1629.11;
const withheld = grossTax(income); // no credits above €50,000
const medicalCredit = 0.19 * (medical - 129.11);
const netAfter = grossTax(income - pension) - medicalCredit;

export default [
  { id: 'withheld', text: 'IRPEF withheld at €55,000: €15,850', compute: () => withheld, expected: 15850 },
  { id: 'withheld-parts', text: '23% × €28,000 + 33% × €22,000 + 43% × €5,000 = €15,850', compute: () => 28000 * 0.23 + 22000 * 0.33 + 5000 * 0.43, expected: 15850 },
  { id: 'gross-54k', text: 'Gross tax at €54,000: €15,420', compute: () => grossTax(income - pension), expected: 15420 },
  { id: 'deduction-saving', text: 'Deduction saves €430 at 43%', compute: () => grossTax(income) - grossTax(income - pension), expected: 430 },
  { id: 'medical-base', text: 'Medical expenses above €129.11: €1,500', compute: () => medical - 129.11, expected: 1500 },
  { id: 'medical-credit', text: '19% × €1,500 = €285', compute: () => medicalCredit, expected: 285 },
  { id: 'net-after', text: 'Net IRPEF after the 730: €15,135', compute: () => netAfter, expected: 15135 },
  { id: 'refund', text: 'Refund: €715', compute: () => withheld - netAfter, expected: 715 },
  { id: 'surcharge-saving', text: 'Surcharges fall by €25.30 at a combined 2.53%', compute: () => pension * 0.0253, expected: 25.3 },
];

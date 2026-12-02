// Numeric examples in the guide "How to Make a Household Budget" (src/content/guides/household-budget.mdx).
// Fictional household: Luca and Sara, one child, renting. Net monthly figures in euros; hypothetical.

const income = { luca: 2100, sara: 1700 };
const fixed = { rent: 950, utilities: 180, insurance: 60, phoneInternet: 50, childcare: 250, carLoan: 200 };
const variable = { groceries: 650, transport: 220, leisure: 250, clothing: 100, health: 80 };
// Sinking funds: annual bills divided by 12.
const annual = { carInsurance: 600, holidays: 1800, gifts: 600, carMaintenance: 480, school: 360, wasteTaxSubs: 360 };
const savings = { emergencyFund: 300, longTerm: 160 };

const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
const sinking = Object.fromEntries(Object.entries(annual).map(([k, v]) => [k, v / 12]));
const totIncome = sum(income);
const totFixed = sum(fixed);
const totVariable = sum(variable);
const totSinking = sum(sinking);
const totSpending = totFixed + totVariable + totSinking;
const totSavings = sum(savings);

// Percentage rule of thumb (50/30/20) classification of the same budget.
const needs = totFixed + variable.groceries + variable.transport + variable.health
  + sinking.carInsurance + sinking.carMaintenance + sinking.school + sinking.wasteTaxSubs;
const wants = variable.leisure + variable.clothing + sinking.holidays + sinking.gifts;
const pct = (x) => (x / totIncome) * 100;

export default [
  { id: 'income', text: 'Net monthly income: €2,100 + €1,700 = €3,800', compute: () => totIncome, expected: 3800 },
  { id: 'fixed', text: 'Fixed expenses: €1,690', compute: () => totFixed, expected: 1690 },
  { id: 'variable', text: 'Variable expenses: €1,300', compute: () => totVariable, expected: 1300 },
  { id: 'sf-car-ins', text: 'Car insurance €600 a year = €50 a month', compute: () => sinking.carInsurance, expected: 50 },
  { id: 'sf-holidays', text: 'Holidays €1,800 a year = €150 a month', compute: () => sinking.holidays, expected: 150 },
  { id: 'sf-gifts', text: 'Gifts €600 a year = €50 a month', compute: () => sinking.gifts, expected: 50 },
  { id: 'sf-maint', text: 'Car maintenance €480 a year = €40 a month', compute: () => sinking.carMaintenance, expected: 40 },
  { id: 'sf-school', text: 'School costs €360 a year = €30 a month', compute: () => sinking.school, expected: 30 },
  { id: 'sf-waste', text: 'Waste tax and subscriptions €360 a year = €30 a month', compute: () => sinking.wasteTaxSubs, expected: 30 },
  { id: 'sinking', text: 'Sinking funds: €350 a month', compute: () => totSinking, expected: 350 },
  { id: 'sinking-year', text: 'Sinking funds: €4,200 a year', compute: () => sum(annual), expected: 4200 },
  { id: 'spending', text: 'Total spending including sinking funds: €3,340', compute: () => totSpending, expected: 3340 },
  { id: 'left', text: 'Left for saving: €3,800 − €3,340 = €460', compute: () => totIncome - totSpending, expected: 460 },
  { id: 'zero-based', text: 'Zero-based: every euro assigned (income − spending − savings = 0)', compute: () => totIncome - totSpending - totSavings, expected: 0 },
  { id: 'savings-rate', text: 'Savings rate: €460 / €3,800 = 12.1%', compute: () => pct(totSavings), expected: 12.1, tolerance: 0.05 },
  { id: 'loan-share', text: 'Car loan payment: €200 / €3,800 = 5.3% of net income', compute: () => pct(fixed.carLoan), expected: 5.3, tolerance: 0.05 },
  // 50/30/20 comparison
  { id: 'r-needs', text: '50% target for needs: €1,900', compute: () => totIncome * 0.5, expected: 1900 },
  { id: 'r-wants', text: '30% target for wants: €1,140', compute: () => totIncome * 0.3, expected: 1140 },
  { id: 'r-save', text: '20% target for saving: €760', compute: () => totIncome * 0.2, expected: 760 },
  { id: 'needs', text: 'Needs in the actual budget: €2,790', compute: () => needs, expected: 2790 },
  { id: 'needs-pct', text: 'Needs: 73.4% of income', compute: () => pct(needs), expected: 73.4, tolerance: 0.05 },
  { id: 'wants', text: 'Wants in the actual budget: €550', compute: () => wants, expected: 550 },
  { id: 'wants-pct', text: 'Wants: 14.5% of income', compute: () => pct(wants), expected: 14.5, tolerance: 0.05 },
  { id: 'check-100', text: 'Needs + wants + saving = €3,800', compute: () => needs + wants + totSavings, expected: 3800 },
  // Review
  { id: 'groceries-over', text: 'Groceries: €710 actual vs. €650 planned = €60 over', compute: () => 710 - 650, expected: 60 },
  { id: 'groceries-over-pct', text: 'Overspend of 9.2%', compute: () => ((710 - 650) / 650) * 100, expected: 9.2, tolerance: 0.05 },
  // Emergency fund link
  { id: 'ef-target', text: 'Three months of needs: 3 × €2,790 = €8,370', compute: () => 3 * needs, expected: 8370 },
  { id: 'ef-months', text: '€300 a month reaches €8,370 in 28 months', compute: () => Math.ceil((3 * needs) / savings.emergencyFund), expected: 28 },
];

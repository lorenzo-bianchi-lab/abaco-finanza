// Numeric examples in the "Withholding Tax" term (src/content/terms/withholding-tax.mdx).
// Italian rates verified for 2026: 26% final withholding on dividends and bank interest paid to resident
// individuals (DPR 600/1973 art. 27; Decree-Law 66/2014 art. 3); 20% advance withholding on professional fees
// (DPR 600/1973 art. 25). On foreign dividends collected through an Italian intermediary, the Italian 26% is
// applied to the amount net of the foreign withholding (DPR 600/1973 art. 27(4-bis)).
// Country A, its 30% domestic rate, its 15% treaty rate and Gamma Inc. are HYPOTHETICAL.
const IT = 0.26;
const GROSS = 1000;
const TREATY = 0.15; // hypothetical treaty cap
const DOMESTIC = 0.3; // hypothetical domestic rate in Country A

const net = (sourceRate) => GROSS * (1 - sourceRate) * (1 - IT);
const italianTax = (sourceRate) => GROSS * (1 - sourceRate) * IT;

export default [
  // Final withholding: bank interest
  { id: 'interest-tax', text: '€500 of bank interest: €130 withheld at 26%', compute: () => 500 * IT, expected: 130 },
  { id: 'interest-net', text: 'Net interest: €370', compute: () => 500 * (1 - IT), expected: 370 },
  // Advance withholding: professional fees (hypothetical final bill)
  { id: 'fees-withheld', text: '€10,000 of fees: €2,000 withheld at 20%', compute: () => 10000 * 0.2, expected: 2000 },
  { id: 'fees-received', text: 'Professional receives €8,000', compute: () => 10000 * 0.8, expected: 8000 },
  { id: 'fees-balance', text: 'Final bill of €2,600: €600 still to pay', compute: () => 2600 - 10000 * 0.2, expected: 600 },
  { id: 'fees-credit', text: 'Final bill of €1,500: €500 credit', compute: () => 10000 * 0.2 - 1500, expected: 500 },
  // Domestic dividend
  { id: 'domestic-tax', text: 'Italian dividend of €1,000: €260 withheld', compute: () => GROSS * IT, expected: 260 },
  { id: 'domestic-net', text: 'Net Italian dividend: €740', compute: () => GROSS * (1 - IT), expected: 740 },
  // Case 1: treaty rate applied at source
  { id: 'c1-foreign', text: 'Treaty rate 15%: €150 withheld in Country A', compute: () => GROSS * TREATY, expected: 150 },
  { id: 'c1-arrives', text: '€850 reaches the Italian intermediary', compute: () => GROSS * (1 - TREATY), expected: 850 },
  { id: 'c1-italy', text: 'Italian 26% on €850 = €221', compute: () => italianTax(TREATY), expected: 221 },
  { id: 'c1-net', text: 'Net dividend: €629', compute: () => net(TREATY), expected: 629 },
  { id: 'c1-total', text: 'Total tax: €371', compute: () => GROSS - net(TREATY), expected: 371 },
  { id: 'c1-rate', text: 'Combined rate: 37.1%', compute: () => (1 - (1 - TREATY) * (1 - IT)) * 100, expected: 37.1 },
  // Case 2: domestic rate applied at source
  { id: 'c2-foreign', text: 'Domestic rate 30%: €300 withheld in Country A', compute: () => GROSS * DOMESTIC, expected: 300 },
  { id: 'c2-italy', text: 'Italian 26% on €700 = €182', compute: () => italianTax(DOMESTIC), expected: 182 },
  { id: 'c2-net', text: 'Net dividend: €518', compute: () => net(DOMESTIC), expected: 518 },
  { id: 'c2-total', text: 'Total tax: €482', compute: () => GROSS - net(DOMESTIC), expected: 482 },
  { id: 'c2-rate', text: 'Combined rate: 48.2%', compute: () => (1 - (1 - DOMESTIC) * (1 - IT)) * 100, expected: 48.2 },
  { id: 'c2-excess', text: 'Excess over the treaty rate, reclaimable from Country A: €150', compute: () => GROSS * (DOMESTIC - TREATY), expected: 150 },
  { id: 'gap-vs-domestic', text: 'Case 1 leaves €111 less than an Italian dividend', compute: () => GROSS * (1 - IT) - net(TREATY), expected: 111 },
  // Generic full credit method (hypothetical residence country taxing dividends at 26% within income)
  { id: 'credit-home', text: 'Credit method: €260 home tax minus €150 credit = €110', compute: () => GROSS * IT - GROSS * TREATY, expected: 110 },
  { id: 'credit-total', text: 'Total tax with a full credit: €260', compute: () => GROSS * TREATY + (GROSS * IT - GROSS * TREATY), expected: 260 },
  { id: 'credit-net', text: 'Net dividend with a full credit: €740', compute: () => GROSS - GROSS * IT, expected: 740 },
];

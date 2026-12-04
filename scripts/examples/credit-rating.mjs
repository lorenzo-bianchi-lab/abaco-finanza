// Numeric examples in the "Credit Rating" term (src/content/terms/credit-rating.mdx).
// Expected loss: probability of default (PD) taken at the Eurosystem's one-year ceilings for each
// credit quality step (ECB, ECAF page, consulted December 4, 2026) as illustrative values, with an
// assumed 40% recovery (60% loss given default). Downgrade: fictional Beta Corp. bond, €1,000 face
// value, 4% annual coupon, five years to maturity, bought at par; its yield jumps from 4% to 5.5%.
const LGD = 0.6;
const amount = 10000;
const price = (coupon, face, rate, years) => {
  let p = 0;
  for (let t = 1; t <= years; t++) p += coupon / (1 + rate) ** t;
  return p + face / (1 + rate) ** years;
};

export default [
  { id: 'el-step2-pct', text: 'Step 2: 0.10% × 60% = 0.06% a year', compute: () => 0.1 * LGD, expected: 0.06 },
  { id: 'el-step2-eur', text: 'Step 2 on €10,000: about €6 a year', compute: () => amount * 0.001 * LGD, expected: 6 },
  { id: 'el-step3-pct', text: 'Step 3: 0.40% × 60% = 0.24% a year', compute: () => 0.4 * LGD, expected: 0.24 },
  { id: 'el-step3-eur', text: 'Step 3 on €10,000: about €24 a year', compute: () => amount * 0.004 * LGD, expected: 24 },
  { id: 'el-step5-pct', text: 'Step 5: 1.50% × 60% = 0.90% a year', compute: () => 1.5 * LGD, expected: 0.9 },
  { id: 'el-step5-eur', text: 'Step 5 on €10,000: about €90 a year', compute: () => amount * 0.015 * LGD, expected: 90 },
  { id: 'el-ratio', text: 'Expected loss at step 5 is 15 times that at step 2', compute: () => (0.015 * LGD) / (0.001 * LGD), expected: 15 },
  { id: 'par', text: 'Beta bond at a 4% yield: €1,000', compute: () => price(40, 1000, 0.04, 5), expected: 1000 },
  { id: 'downgrade-price', text: 'After the downgrade, at a 5.5% yield: about €935.95', compute: () => price(40, 1000, 0.055, 5), expected: 935.95 },
  { id: 'downgrade-loss', text: 'Paper loss of about 6.4%', compute: () => (1 - price(40, 1000, 0.055, 5) / 1000) * 100, expected: 6.4, tolerance: 0.05 },
  { id: 'downgrade-loss-eur', text: 'On €10,000 of face value: about €640.54', compute: () => 10 * (1000 - price(40, 1000, 0.055, 5)), expected: 640.54 },
  { id: 'spread-bp', text: 'Yield from 4% to 5.5%: 150 basis points', compute: () => (5.5 - 4) * 100, expected: 150 },
];

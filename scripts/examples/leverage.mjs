// Numeric examples in the "Leverage" term (src/content/terms/leverage.mdx).
// Hypothetical: €10,000 of own money, €10,000 borrowed at 5% a year for one year; no fees or taxes.
const own = 10000;
const loan = 10000;
const interest = loan * 0.05;
const position = own + loan;

// Return on own money after one year for a given price change (decimal).
const levered = (change) => ((position * (1 + change) - loan - interest) / own - 1) * 100;
const unlevered = (change) => change * 100;

export default [
  { id: 'exposure', text: 'Position: €10,000 own + €10,000 borrowed = €20,000', compute: () => position, expected: 20000 },
  { id: 'leverage-ratio', text: 'Leverage ratio: €20,000 / €10,000 = 2', compute: () => position / own, expected: 2 },
  { id: 'interest', text: 'Interest: 5% of €10,000 = €500', compute: () => interest, expected: 500 },
  // Up 10%
  { id: 'up10-value', text: 'Up 10%: position worth €22,000', compute: () => position * 1.1, expected: 22000 },
  { id: 'up10-equity', text: 'Up 10%: €22,000 − €10,500 = €11,500 left', compute: () => position * 1.1 - loan - interest, expected: 11500 },
  { id: 'up10-levered', text: 'Up 10%: +15% on own money', compute: () => levered(0.1), expected: 15 },
  { id: 'up10-plain', text: 'Up 10% without borrowing: +10%', compute: () => unlevered(0.1), expected: 10 },
  // Down 10%
  { id: 'down10-equity', text: 'Down 10%: €18,000 − €10,500 = €7,500 left', compute: () => position * 0.9 - loan - interest, expected: 7500 },
  { id: 'down10-levered', text: 'Down 10%: −25% on own money', compute: () => levered(-0.1), expected: -25 },
  // Down 50%
  { id: 'down50-equity', text: 'Down 50%: €10,000 − €10,500 = −€500 (owes €500)', compute: () => position * 0.5 - loan - interest, expected: -500 },
  { id: 'down50-levered', text: 'Down 50%: −105% on own money', compute: () => levered(-0.5), expected: -105 },
  { id: 'down50-plain', text: 'Down 50% without borrowing: −50%', compute: () => unlevered(-0.5), expected: -50 },
  // Break-even: the price must rise enough to cover the interest
  { id: 'breakeven', text: 'Break-even: position must rise 2.5% to cover €500 of interest', compute: () => interest / position * 100, expected: 2.5 },
  // Margin call with a 30% maintenance requirement (interest ignored)
  { id: 'margin-call-value', text: 'Margin call when the position falls below about €14,286', compute: () => loan / (1 - 0.3), expected: 14286, tolerance: 0.5 },
  { id: 'margin-call-drop', text: 'That is a fall of about 28.6%', compute: () => (1 - loan / 0.7 / position) * 100, expected: 28.6, tolerance: 0.05 },
  { id: 'margin-call-equity', text: 'Equity at that point: about €4,286 (30% of the position)', compute: () => loan / 0.7 - loan, expected: 4286, tolerance: 0.5 },
  // CFD on a single share: 5:1 cap, €1,000 margin
  { id: 'cfd-share-exposure', text: 'CFD on a share at 5:1: €1,000 margin controls €5,000', compute: () => 1000 * 5, expected: 5000 },
  { id: 'cfd-closeout-threshold', text: 'Margin close-out at 50% of €1,000 = €500', compute: () => 1000 * 0.5, expected: 500 },
  { id: 'cfd-share-move', text: 'A 10% adverse move on €5,000 loses €500 and triggers close-out', compute: () => 500 / 5000 * 100, expected: 10 },
  // CFD on a major index: 20:1 cap
  { id: 'cfd-index-exposure', text: 'CFD on a major index at 20:1: €1,000 controls €20,000', compute: () => 1000 * 20, expected: 20000 },
  { id: 'cfd-index-move', text: 'A 2.5% adverse move on €20,000 loses €500', compute: () => 500 / 20000 * 100, expected: 2.5 },
  // Price gap: negative balance protection
  { id: 'cfd-gap-loss', text: 'A 30% overnight gap on €5,000 would mean a €1,500 loss', compute: () => 5000 * 0.3, expected: 1500 },
  { id: 'cfd-gap-capped', text: 'Negative balance protection caps the loss at the €1,000 deposited', compute: () => Math.min(5000 * 0.3, 1000), expected: 1000 },
  // Rules of thumb
  { id: 'rule-5x', text: 'With 5:1 leverage, a 20% fall wipes out the stake: 5 × 20% = 100%', compute: () => 5 * 20, expected: 100 },
  { id: 'rule-10x', text: 'With 10:1 leverage, a 1% move changes capital by about 10%', compute: () => 10 * 1, expected: 10 },
  { id: 'rule-10x-wipeout', text: 'With 10:1 leverage, a 10% adverse move wipes out the capital', compute: () => 10 * 10, expected: 100 },
  // Corporate leverage
  { id: 'debt-to-equity', text: 'Debt-to-equity: €60 million / €40 million = 1.5', compute: () => 60 / 40, expected: 1.5 },
];

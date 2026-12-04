// Numeric examples in the "Stagflation" term (src/content/terms/stagflation.mdx).
// Hypothetical economy: prices rise 7% in a year; real values from the Fisher-type relation.
const real = (nominal, inflation) => ((1 + nominal) / (1 + inflation) - 1) * 100;
const PI = 0.07;

export default [
  { id: 'real-gdp', text: 'Nominal GDP +6%, prices +7%: real GDP 1.06 ÷ 1.07 − 1 = −0.9%', compute: () => real(0.06, PI), expected: -0.9, tolerance: 0.05 },
  { id: 'real-wage', text: 'Pay +3%, prices +7%: real pay 1.03 ÷ 1.07 − 1 = −3.7%', compute: () => real(0.03, PI), expected: -3.7, tolerance: 0.05 },
  { id: 'real-policy-25', text: 'Policy rate 2.5%, inflation 7%: real rate 1.025 ÷ 1.07 − 1 = −4.2%', compute: () => real(0.025, PI), expected: -4.2, tolerance: 0.05 },
  { id: 'real-policy-5', text: 'Policy rate 5%, inflation 7%: real rate −1.9%', compute: () => real(0.05, PI), expected: -1.9, tolerance: 0.05 },
  { id: 'real-policy-7', text: 'A nominal rate of 7% gives a real rate of 0%, so a positive real rate needs more than 7%', compute: () => real(0.07, PI), expected: 0 },
  { id: 'bp', text: '25 basis points = 0.25 percentage points', compute: () => 25 / 100, expected: 0.25 },
];

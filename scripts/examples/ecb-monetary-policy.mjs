// Numeric checks for the guide "How ECB Monetary Policy Works".
// Hypothetical variable-rate mortgage: outstanding balance €150,000, 25 years (300 monthly
// payments) left, rate = three-month Euribor + 1.00 percentage point spread.
// French-style amortization: P = L × r / (1 − (1 + r)^−n), with r = annual rate / 12.
// ECB rate history (deposit facility rate, effective dates) from the ECB "Key ECB interest rates" table.

const balance = 150000;
const months = 25 * 12;
const spread = 0.01;

const payment = (annualRate) => {
  const r = annualRate / 12;
  return (balance * r) / (1 - Math.pow(1 + r, -months));
};

const base = payment(0.025 + spread);
const diff = (euribor) => payment(euribor + spread) - base;

// Deposit facility rate hikes July 2022 – September 2023 (percentage points per move).
const hikes2022to2023 = [0.5, 0.75, 0.75, 0.5, 0.5, 0.5, 0.25, 0.25, 0.25, 0.25];
// Deposit facility rate cuts June 2024 – June 2025.
const cuts2024to2025 = [0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25];

export default [
  { id: 'months', text: '25 years = 300 monthly payments', compute: () => months, expected: 300 },
  { id: 'rate-base', text: 'Euribor 2.50% + 1.00 spread = 3.50%', compute: () => (0.025 + spread) * 100, expected: 3.5 },
  { id: 'payment-base', text: 'Payment at 3.50%: €750.94', compute: () => base, expected: 750.94 },
  { id: 'payment-300', text: 'Payment at 3.00% (Euribor 2.00%): €711.32', compute: () => payment(0.03), expected: 711.32 },
  { id: 'payment-375', text: 'Payment at 3.75% (Euribor 2.75%): €771.20', compute: () => payment(0.0375), expected: 771.2 },
  { id: 'payment-400', text: 'Payment at 4.00% (Euribor 3.00%): €791.76', compute: () => payment(0.04), expected: 791.76 },
  { id: 'diff-m-200', text: 'Euribor 2.00%: −€39.62 per month', compute: () => diff(0.02), expected: -39.62 },
  { id: 'diff-y-200', text: 'Euribor 2.00%: −€475.42 per year', compute: () => diff(0.02) * 12, expected: -475.42 },
  { id: 'diff-m-275', text: 'Euribor 2.75%: +€20.26 per month', compute: () => diff(0.0275), expected: 20.26 },
  { id: 'diff-y-275', text: 'Euribor 2.75%: +€243.14 per year', compute: () => diff(0.0275) * 12, expected: 243.14 },
  { id: 'diff-m-300', text: 'Euribor 3.00%: +€40.82 per month', compute: () => diff(0.03), expected: 40.82 },
  { id: 'diff-y-300', text: 'Euribor 3.00%: +€489.84 per year', compute: () => diff(0.03) * 12, expected: 489.84 },
  { id: 'approx-20', text: 'A 0.25-point rise costs about €20 a month', compute: () => diff(0.0275), expected: 20, tolerance: 0.5 },
  { id: 'approx-240', text: '... a little over €240 a year', compute: () => diff(0.0275) * 12, expected: 243, tolerance: 3.5 },
  { id: 'hikes-count', text: 'Tenth consecutive hike in September 2023', compute: () => hikes2022to2023.length, expected: 10 },
  { id: 'hikes-total', text: 'Deposit rate from −0.50% to 4.00%: +4.50 points', compute: () => hikes2022to2023.reduce((a, b) => a + b, 0), expected: 4.5 },
  { id: 'hikes-level', text: 'Deposit rate after the hikes: −0.50% + 4.50 = 4.00%', compute: () => -0.5 + hikes2022to2023.reduce((a, b) => a + b, 0), expected: 4 },
  { id: 'cuts-count', text: 'Eighth consecutive cut in June 2025', compute: () => cuts2024to2025.length, expected: 8 },
  { id: 'cuts-total', text: 'Deposit rate from 4.00% to 2.00%: −2 points', compute: () => 4 - cuts2024to2025.reduce((a, b) => a + b, 0), expected: 2 },
  { id: 'hikes-2026', text: 'Two 0.25-point hikes in 2026: 2.00% → 2.50%', compute: () => 2 + 0.25 + 0.25, expected: 2.5 },
  { id: 'spread-mro', text: 'MRO minus deposit rate: 2.65% − 2.50% = 15 basis points', compute: () => Math.round((2.65 - 2.5) * 100), expected: 15 },
  { id: 'spread-mlf', text: 'Marginal lending minus MRO: 2.90% − 2.65% = 25 basis points', compute: () => Math.round((2.9 - 2.65) * 100), expected: 25 },
  { id: 'estr-gap', text: '€STR 2.445% vs deposit rate 2.50%: 5.5 basis points below', compute: () => (2.5 - 2.445) * 100, expected: 5.5 },
];

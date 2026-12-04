// Numeric examples in the "Futures Contract" term (src/content/terms/futures.mdx).
// Hypothetical: one long contract on a fictional index (Alpha 100) bought at 2,000 points, €10 per point;
// initial margin €2,000, maintenance level €1,500 (top up to €2,000); no costs or interest.
const M = 10;
const entry = 2000;
const IM = 2000;
const MAINT = 1500;
const prices = [2000, 2040, 1980, 1920, 1950];

// Replays the account day by day; returns balances, variation margins and deposits.
function replay() {
  let balance = IM;
  let deposited = IM;
  const vm = [];
  const balances = [balance];
  const calls = [];
  for (let d = 1; d < prices.length; d++) {
    const v = (prices[d] - prices[d - 1]) * M;
    vm.push(v);
    balance += v;
    let call = 0;
    // A margin call is paid before the next day's settlement.
    if (balance < MAINT) call = IM - balance;
    calls.push(call);
    balances.push(balance);
    if (call) {
      deposited += call;
      balance += call;
    }
  }
  return { vm, balances, calls, deposited, final: balance };
}
const r = replay();
const pnl = (price) => (price - entry) * M;

export default [
  // FTSE MIB illustration (€5 per point, hypothetical level of 40,000 points)
  { id: 'ftsemib-notional', text: '40,000 points × €5 = €200,000 of exposure', compute: () => 40000 * 5, expected: 200000 },
  // Alpha 100 contract
  { id: 'notional', text: 'Notional value: 2,000 × €10 = €20,000', compute: () => entry * M, expected: 20000 },
  { id: 'day1-vm', text: 'Day 1: +40 points = +€400', compute: () => r.vm[0], expected: 400 },
  { id: 'day1-bal', text: 'Day 1 balance: €2,400', compute: () => r.balances[1], expected: 2400 },
  { id: 'day2-vm', text: 'Day 2: −60 points = −€600', compute: () => r.vm[1], expected: -600 },
  { id: 'day2-bal', text: 'Day 2 balance: €1,800', compute: () => r.balances[2], expected: 1800 },
  { id: 'day3-vm', text: 'Day 3: −60 points = −€600', compute: () => r.vm[2], expected: -600 },
  { id: 'day3-bal', text: 'Day 3 balance: €1,200 (below €1,500)', compute: () => r.balances[3], expected: 1200 },
  { id: 'day3-call', text: 'Margin call of €800 to restore €2,000', compute: () => r.calls[2], expected: 800 },
  { id: 'day4-vm', text: 'Day 4: +30 points = +€300', compute: () => r.vm[3], expected: 300 },
  { id: 'day4-bal', text: 'Day 4 balance after the deposit: €2,300', compute: () => r.final, expected: 2300 },
  { id: 'deposited', text: 'Total deposited: €2,000 + €800 = €2,800', compute: () => r.deposited, expected: 2800 },
  { id: 'loss', text: 'Loss: €2,800 − €2,300 = €500', compute: () => r.deposited - r.final, expected: 500 },
  { id: 'loss-direct', text: 'Same loss from prices: (1,950 − 2,000) × €10 = −€500', compute: () => pnl(1950), expected: -500 },
  { id: 'index-move', text: 'Index down 2.5% (2,000 → 1,950)', compute: () => (1950 / entry - 1) * 100, expected: -2.5 },
  { id: 'loss-on-margin', text: 'Loss = 25% of the initial margin', compute: () => 500 / IM * 100, expected: 25 },
  { id: 'multiple', text: 'Ten times the index’s percentage move', compute: () => (500 / IM) / (50 / entry), expected: 10 },
  { id: 'fall-10', text: 'A 10% fall to 1,800 costs €2,000, the whole margin', compute: () => -pnl(entry * 0.9), expected: 2000 },
  { id: 'fall-15', text: 'A 15% fall to 1,700 costs €3,000', compute: () => -pnl(entry * 0.85), expected: 3000 },
  // Hedge: €100,000 of shares, five contracts sold at 2,000
  { id: 'hedge-notional', text: 'Five contracts × €20,000 = €100,000 notional', compute: () => 5 * entry * M, expected: 100000 },
  { id: 'hedge-shares-down', text: 'Index −10%: shares lose €10,000', compute: () => 100000 * -0.1, expected: -10000 },
  { id: 'hedge-futures-down', text: 'Index −10%: short futures gain €10,000', compute: () => -(1800 - entry) * M * 5, expected: 10000 },
  { id: 'hedge-futures-up', text: 'Index +10%: short futures lose €10,000', compute: () => -(2200 - entry) * M * 5, expected: -10000 },
];

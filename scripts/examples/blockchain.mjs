// Numeric examples in the "Blockchain" term (src/content/terms/blockchain.mdx).
// Block intervals are averages: in proof of work, the time between blocks is random.
// Attacker probabilities use the formula in section 11 of the Bitcoin white paper (2008).
const MINUTES_PER_DAY = 24 * 60;
const blocksPerDay = (intervalMinutes) => MINUTES_PER_DAY / intervalMinutes;

// Probability that an attacker with share q of computing power ever overtakes the honest
// chain once the recipient has waited for z blocks (white paper, section 11).
function attackerSuccess(q, z) {
  const p = 1 - q;
  const lambda = z * (q / p);
  let sum = 1;
  for (let k = 0; k <= z; k++) {
    let poisson = Math.exp(-lambda);
    for (let i = 1; i <= k; i++) poisson *= lambda / i;
    sum -= poisson * (1 - (q / p) ** (z - k));
  }
  return sum;
}

export default [
  // Blocks per day and per year at a 10-minute average interval
  { id: 'blocks-per-hour', text: '10-minute blocks: 60 / 10 = 6 blocks per hour', compute: () => 60 / 10, expected: 6 },
  { id: 'blocks-per-day', text: '10-minute blocks: 1,440 / 10 = 144 blocks per day', compute: () => blocksPerDay(10), expected: 144 },
  { id: 'blocks-per-year', text: '144 blocks a day × 365 = 52,560 blocks per year', compute: () => blocksPerDay(10) * 365, expected: 52560 },
  { id: 'six-confirmations', text: 'Six confirmations at 10 minutes each: about 60 minutes on average', compute: () => 6 * 10, expected: 60 },
  // Fictional faster network (Beta Chain, one block every 15 seconds)
  { id: 'beta-blocks-per-day', text: 'Beta Chain, one block every 15 seconds: 5,760 blocks per day', compute: () => blocksPerDay(15 / 60), expected: 5760 },
  { id: 'beta-six-blocks', text: 'Beta Chain, six blocks: 6 × 15 seconds = 90 seconds (1.5 minutes)', compute: () => (6 * 15) / 60, expected: 1.5 },
  // Throughput: about four transactions per second (BIS, 2022)
  { id: 'tx-per-day', text: '4 transactions per second × 86,400 seconds = 345,600 transactions per day', compute: () => 4 * 86400, expected: 345600 },
  // Attacker probabilities (white paper formula)
  { id: 'attack-10pct-1', text: 'Attacker with 10% of computing power, 1 block: about 20.5%', compute: () => attackerSuccess(0.1, 1) * 100, expected: 20.5, tolerance: 0.05 },
  { id: 'attack-10pct-6', text: 'Attacker with 10% of computing power, 6 blocks: about 0.024%', compute: () => attackerSuccess(0.1, 6) * 100, expected: 0.024, tolerance: 0.0005 },
  { id: 'attack-10pct-6-odds', text: '0.024% is about 1 chance in 4,100', compute: () => 1 / attackerSuccess(0.1, 6), expected: 4100, tolerance: 50 },
  { id: 'attack-30pct-6', text: 'Attacker with 30% of computing power, 6 blocks: about 13.2%', compute: () => attackerSuccess(0.3, 6) * 100, expected: 13.2, tolerance: 0.05 },
  { id: 'attack-30pct-24', text: 'Attacker with 30%, 24 blocks: below 0.1% (about 0.08%)', compute: () => attackerSuccess(0.3, 24) * 100, expected: 0.08, tolerance: 0.005 },
  { id: 'attack-30pct-24-hours', text: '24 blocks at 10 minutes each: about 4 hours', compute: () => (24 * 10) / 60, expected: 4 },
];

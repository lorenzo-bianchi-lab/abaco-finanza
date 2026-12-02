// Numeric examples in the "Bitcoin" term (src/content/terms/bitcoin.mdx).
// Issuance schedule: the block subsidy starts at 50 BTC and halves every 210,000 blocks
// (bitcoin.org). Blocks are assumed to arrive every 10 minutes on average (144 a day);
// in practice they often arrive slightly faster, so dates are approximate.
const BLOCKS_PER_HALVING = 210000;
const INITIAL_SUBSIDY = 50;
const subsidy = (era) => INITIAL_SUBSIDY / 2 ** era;
const issuedInEra = (era) => BLOCKS_PER_HALVING * subsidy(era);
const cumulative = (eras) => Array.from({ length: eras }, (_, e) => issuedInEra(e)).reduce((a, b) => a + b, 0);

// Exact cap in satoshis (1 BTC = 100,000,000 satoshis): the subsidy is halved with integer
// division, so it reaches zero after a finite number of halvings.
function satoshiSchedule() {
  let sat = INITIAL_SUBSIDY * 1e8;
  let total = 0;
  let periods = 0;
  while (sat > 0) {
    total += sat * BLOCKS_PER_HALVING;
    periods++;
    sat = Math.floor(sat / 2);
  }
  return { totalBtc: total / 1e8, periods };
}

export default [
  // Subsidy per period
  { id: 'subsidy-1', text: 'First halving (block 210,000): 25 BTC', compute: () => subsidy(1), expected: 25 },
  { id: 'subsidy-2', text: 'Second halving (block 420,000): 12.5 BTC', compute: () => subsidy(2), expected: 12.5 },
  { id: 'subsidy-3', text: 'Third halving (block 630,000): 6.25 BTC', compute: () => subsidy(3), expected: 6.25 },
  { id: 'subsidy-4', text: 'Fourth halving (block 840,000): 3.125 BTC', compute: () => subsidy(4), expected: 3.125 },
  { id: 'subsidy-5', text: 'Fifth halving (block 1,050,000): 1.5625 BTC', compute: () => subsidy(5), expected: 1.5625 },
  { id: 'block-840k', text: 'Fourth halving at block 4 × 210,000 = 840,000', compute: () => 4 * BLOCKS_PER_HALVING, expected: 840000 },
  // Coins created per period (table)
  { id: 'era-0', text: '210,000 × 50 = 10,500,000 BTC', compute: () => issuedInEra(0), expected: 10500000 },
  { id: 'era-1', text: '210,000 × 25 = 5,250,000 BTC', compute: () => issuedInEra(1), expected: 5250000 },
  { id: 'era-2', text: '210,000 × 12.5 = 2,625,000 BTC', compute: () => issuedInEra(2), expected: 2625000 },
  { id: 'era-3', text: '210,000 × 6.25 = 1,312,500 BTC', compute: () => issuedInEra(3), expected: 1312500 },
  { id: 'era-4', text: '210,000 × 3.125 = 656,250 BTC', compute: () => issuedInEra(4), expected: 656250 },
  // Cumulative supply and share of 21 million
  { id: 'cum-1', text: 'Cumulative after period 1: 10,500,000 (50%)', compute: () => cumulative(1) / 21e6 * 100, expected: 50 },
  { id: 'cum-2', text: 'Cumulative after period 2: 15,750,000 (75%)', compute: () => cumulative(2), expected: 15750000 },
  { id: 'cum-2-pct', text: '15,750,000 / 21,000,000 = 75%', compute: () => cumulative(2) / 21e6 * 100, expected: 75 },
  { id: 'cum-3', text: 'Cumulative after period 3: 18,375,000', compute: () => cumulative(3), expected: 18375000 },
  { id: 'cum-3-pct', text: '18,375,000 / 21,000,000 = 87.5%', compute: () => cumulative(3) / 21e6 * 100, expected: 87.5 },
  { id: 'cum-4', text: 'Cumulative by block 840,000: 19,687,500', compute: () => cumulative(4), expected: 19687500 },
  { id: 'cum-4-pct', text: '19,687,500 / 21,000,000 = 93.75%', compute: () => cumulative(4) / 21e6 * 100, expected: 93.75 },
  { id: 'cum-5', text: 'Cumulative by block 1,050,000: 20,343,750', compute: () => cumulative(5), expected: 20343750 },
  { id: 'cum-5-pct', text: '20,343,750 / 21,000,000 = 96.875%', compute: () => cumulative(5) / 21e6 * 100, expected: 96.875 },
  // Geometric series
  { id: 'series-sum', text: 'Sum of 1 + 1/2 + 1/4 + ... = 2', compute: () => 1 / (1 - 0.5), expected: 2 },
  { id: 'cap', text: '210,000 × 50 × 2 = 21,000,000 BTC', compute: () => BLOCKS_PER_HALVING * INITIAL_SUBSIDY * (1 / (1 - 0.5)), expected: 21000000 },
  { id: 'cap-satoshi', text: 'With whole satoshis, the theoretical cap is about 20,999,999.9769 BTC', compute: () => satoshiSchedule().totalBtc, expected: 20999999.9769, tolerance: 0.00005 },
  { id: 'periods', text: 'The subsidy stays above zero for 33 periods of 210,000 blocks', compute: () => satoshiSchedule().periods, expected: 33 },
  { id: 'last-block', text: '33 × 210,000 = 6,930,000 blocks', compute: () => satoshiSchedule().periods * BLOCKS_PER_HALVING, expected: 6930000 },
  { id: 'year-2140', text: '6,930,000 blocks at 10 minutes from 2009: around 2140', compute: () => 2009 + (6930000 * 10) / (60 * 24 * 365.25), expected: 2140, tolerance: 1 },
  // Daily and annual issuance
  { id: 'daily-now', text: '144 blocks × 3.125 BTC = 450 BTC per day', compute: () => 144 * subsidy(4), expected: 450 },
  { id: 'daily-before', text: '144 blocks × 6.25 BTC = 900 BTC per day before April 2024', compute: () => 144 * subsidy(3), expected: 900 },
  { id: 'annual-now', text: '450 BTC × 365 = 164,250 BTC per year', compute: () => 144 * subsidy(4) * 365, expected: 164250 },
  { id: 'growth-now', text: '164,250 / 19,687,500 = about 0.83% a year', compute: () => (144 * subsidy(4) * 365) / cumulative(4) * 100, expected: 0.83, tolerance: 0.005 },
  { id: 'daily-next', text: 'After the next halving: 144 × 1.5625 = 225 BTC per day', compute: () => 144 * subsidy(5), expected: 225 },
  { id: 'remaining-after-840k', text: 'Left to mine after block 840,000: 1,312,500 BTC', compute: () => 21e6 - cumulative(4), expected: 1312500 },
];

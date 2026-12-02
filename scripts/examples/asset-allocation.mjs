// Numerical checks for the term "Asset Allocation" (src/content/terms/asset-allocation.mdx).
// Hypothetical 50/40/10 portfolio of €20,000; one-year returns: stocks +24%, bonds −2.5%, cash +2%.
// Costs and taxes ignored. Mixes are illustrations, not recommendations.
const start = 20000;
const stocks = start * 0.5 * 1.24;
const bonds = start * 0.4 * 0.975;
const cash = start * 0.1 * 1.02;
const total = stocks + bonds + cash;
const w = (v) => (v / total) * 100;
const mixReturn = (s, b, c) => s * -30 + b * 2 + c * 1;

export default [
  { id: 'start-stocks', text: '50% of €20,000 = €10,000 in stocks', compute: () => start * 0.5, expected: 10000 },
  { id: 'start-bonds', text: '40% of €20,000 = €8,000 in bonds', compute: () => start * 0.4, expected: 8000 },
  { id: 'start-cash', text: '10% of €20,000 = €2,000 in cash', compute: () => start * 0.1, expected: 2000 },
  { id: 'stocks-after', text: 'Stocks +24%: €12,400', compute: () => stocks, expected: 12400 },
  { id: 'bonds-after', text: 'Bonds −2.5%: €7,800', compute: () => bonds, expected: 7800 },
  { id: 'cash-after', text: 'Cash +2%: €2,040', compute: () => cash, expected: 2040 },
  { id: 'total-after', text: 'Portfolio worth €22,240', compute: () => total, expected: 22240 },
  { id: 'w-stocks', text: 'Stock weight about 55.8%', compute: () => w(stocks), expected: 55.8, tolerance: 0.05 },
  { id: 'w-bonds', text: 'Bond weight about 35.1%', compute: () => w(bonds), expected: 35.1, tolerance: 0.05 },
  { id: 'w-cash', text: 'Cash weight about 9.2%', compute: () => w(cash), expected: 9.2, tolerance: 0.05 },
  { id: 'target-stocks', text: 'Target stocks: 50% × €22,240 = €11,120', compute: () => total * 0.5, expected: 11120 },
  { id: 'target-bonds', text: 'Target bonds: 40% × €22,240 = €8,896', compute: () => total * 0.4, expected: 8896 },
  { id: 'target-cash', text: 'Target cash: 10% × €22,240 = €2,224', compute: () => total * 0.1, expected: 2224 },
  { id: 'sell-stocks', text: 'Sell €1,280 of stocks', compute: () => stocks - total * 0.5, expected: 1280 },
  { id: 'buy-bonds', text: 'Buy €1,096 of bonds', compute: () => total * 0.4 - bonds, expected: 1096 },
  { id: 'add-cash', text: 'Add €184 to cash', compute: () => total * 0.1 - cash, expected: 184 },
  { id: 'trades-balance', text: 'Sales equal purchases: €1,280 = €1,096 + €184', compute: () => (stocks - total * 0.5) - (total * 0.4 - bonds) - (total * 0.1 - cash), expected: 0 },
  { id: 'drift', text: 'Stock drift of about 5.8 percentage points, beyond a 5-point band', compute: () => w(stocks) - 50, expected: 5.8, tolerance: 0.05 },
  { id: 'cautious', text: '20/70/10 mix in the bad year: −4.5%', compute: () => mixReturn(0.2, 0.7, 0.1), expected: -4.5 },
  { id: 'cautious-eur', text: '20/70/10 mix: −€450 on €10,000', compute: () => 10000 * mixReturn(0.2, 0.7, 0.1) / 100, expected: -450 },
  { id: 'growth', text: '80/20/0 mix in the bad year: −23.6%', compute: () => mixReturn(0.8, 0.2, 0), expected: -23.6 },
  { id: 'growth-eur', text: '80/20/0 mix: −€2,360 on €10,000', compute: () => 10000 * mixReturn(0.8, 0.2, 0) / 100, expected: -2360 },
];

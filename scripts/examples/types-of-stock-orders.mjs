// Numeric examples in the guide "Types of Stock Orders" (src/content/guides/types-of-stock-orders.mdx).
// Fictional companies Lambda Corp. (auction), Sigma Corp. (slippage) and Omega Corp. (price gap).
// Commissions and taxes ignored.

// Opening auction: price that maximizes the number of shares traded.
const buys = [
  { price: 10.1, qty: 300 },
  { price: 10.05, qty: 400 },
  { price: 10.0, qty: 500 },
];
const sells = [
  { price: 9.95, qty: 200 },
  { price: 10.0, qty: 300 },
  { price: 10.05, qty: 400 },
  { price: 10.1, qty: 300 },
];
const demand = (p) => buys.filter((b) => b.price >= p - 1e-9).reduce((s, b) => s + b.qty, 0);
const supply = (p) => sells.filter((x) => x.price <= p + 1e-9).reduce((s, x) => s + x.qty, 0);
const volume = (p) => Math.min(demand(p), supply(p));
const prices = [9.95, 10.0, 10.05, 10.1];
const auctionPrice = prices.reduce((best, p) => (volume(p) > volume(best) ? p : best), prices[0]);

// Sigma Corp. sell side of the book.
const asks = [
  { price: 8.0, qty: 1000 },
  { price: 8.02, qty: 1500 },
  { price: 8.05, qty: 2000 },
];
function buy(qty, limit = Infinity) {
  let left = qty;
  let cost = 0;
  for (const a of asks) {
    if (a.price > limit || left === 0) break;
    const take = Math.min(left, a.qty);
    cost += take * a.price;
    left -= take;
  }
  return { filled: qty - left, cost, left };
}
const mkt = buy(3000);
const lim = buy(3000, 8.02);

// Omega Corp.: 400 shares bought at €50, sell stop at €45, first trade at €41.
const N = 400;

export default [
  // Auction
  { id: 'vol-995', text: 'At €9.95: demand 1,200, supply 200, 200 shares', compute: () => volume(9.95), expected: 200 },
  { id: 'demand-995', text: 'Demand at €9.95: 1,200', compute: () => demand(9.95), expected: 1200 },
  { id: 'vol-1000', text: 'At €10.00: demand 1,200, supply 500, 500 shares', compute: () => volume(10.0), expected: 500 },
  { id: 'supply-1000', text: 'Supply at €10.00: 500', compute: () => supply(10.0), expected: 500 },
  { id: 'vol-1005', text: 'At €10.05: demand 700, supply 900, 700 shares', compute: () => volume(10.05), expected: 700 },
  { id: 'demand-1005', text: 'Demand at €10.05: 700', compute: () => demand(10.05), expected: 700 },
  { id: 'supply-1005', text: 'Supply at €10.05: 900', compute: () => supply(10.05), expected: 900 },
  { id: 'vol-1010', text: 'At €10.10: demand 300, supply 1,200, 300 shares', compute: () => volume(10.1), expected: 300 },
  { id: 'supply-1010', text: 'Supply at €10.10: 1,200', compute: () => supply(10.1), expected: 1200 },
  { id: 'auction-price', text: 'Auction price: €10.05', compute: () => auctionPrice, expected: 10.05 },
  { id: 'unfilled-1005', text: 'Of 400 shares offered at €10.05, 200 trade: 700 − 200 − 300', compute: () => volume(10.05) - 200 - 300, expected: 200 },
  // Slippage
  { id: 'market-cost', text: 'Market order for 3,000 Sigma shares: €24,055', compute: () => mkt.cost, expected: 24055 },
  { id: 'market-avg', text: 'Average price about €8.02', compute: () => mkt.cost / mkt.filled, expected: 8.02 },
  { id: 'expected-cost', text: 'Expected at €8.00: €24,000', compute: () => 3000 * 8.0, expected: 24000 },
  { id: 'slippage', text: 'Slippage: €55', compute: () => mkt.cost - 3000 * 8.0, expected: 55 },
  { id: 'slippage-pct', text: 'Slippage about 0.23%', compute: () => ((mkt.cost - 24000) / 24000) * 100, expected: 0.23 },
  { id: 'last-fill', text: 'Last 500 shares filled at €8.05', compute: () => 3000 - 1000 - 1500, expected: 500 },
  { id: 'limit-filled', text: 'Buy limit at €8.02: 2,500 shares', compute: () => lim.filled, expected: 2500 },
  { id: 'limit-cost', text: 'Buy limit at €8.02: €20,030', compute: () => lim.cost, expected: 20030 },
  { id: 'limit-avg', text: 'Average €8.012', compute: () => lim.cost / lim.filled, expected: 8.012, tolerance: 0.0005 },
  { id: 'limit-left', text: '500 shares wait in the book', compute: () => lim.left, expected: 500 },
  // Price gap
  { id: 'purchase', text: '400 shares at €50 = €20,000', compute: () => N * 50, expected: 20000 },
  { id: 'stop-proceeds', text: 'Stop order fills at €41: €16,400', compute: () => N * 41, expected: 16400 },
  { id: 'gap-cost', text: '€1,600 less than at the €45 stop price', compute: () => N * 45 - N * 41, expected: 1600 },
  { id: 'gap-per-share', text: '€4 per share below the stop', compute: () => 45 - 41, expected: 4 },
  { id: 'gap-pct', text: 'About 8.9% below the stop price', compute: () => ((45 - 41) / 45) * 100, expected: 8.9, tolerance: 0.05 },
  { id: 'loss', text: 'Loss of €3,600 on the purchase price', compute: () => N * 50 - N * 41, expected: 3600 },
  { id: 'loss-pct', text: 'Loss of 18%', compute: () => ((N * 50 - N * 41) / (N * 50)) * 100, expected: 18 },
  { id: 'value-38', text: 'At €38 the position is worth €15,200', compute: () => N * 38, expected: 15200 },
  { id: 'value-47', text: 'At €47 the position is worth €18,800', compute: () => N * 47, expected: 18800 },
];

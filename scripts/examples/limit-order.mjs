// Numeric examples in the "Limit Order" term (src/content/terms/limit-order.mdx).
// Fictional company Gamma Corp.; order book as in the article; commissions ignored.
const asks = [
  { price: 15.2, qty: 300 },
  { price: 15.25, qty: 400 },
  { price: 15.3, qty: 600 },
];
const bids = [
  { price: 15.15, qty: 500 },
  { price: 15.1, qty: 800 },
  { price: 15.05, qty: 1000 },
];

// Buy `qty` shares against the asks, never above `limit` (Infinity = market order).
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

const lim = buy(1000, 15.25);
const mkt = buy(1000);

export default [
  { id: 'spread', text: 'Best ask €15.20 − best bid €15.15 = €0.05', compute: () => asks[0].price - bids[0].price, expected: 0.05 },
  { id: 'fill-1', text: '300 shares at €15.20 = €4,560', compute: () => 300 * 15.2, expected: 4560 },
  { id: 'fill-2', text: '400 shares at €15.25 = €6,100', compute: () => 400 * 15.25, expected: 6100 },
  { id: 'limit-filled', text: 'Buy limit at €15.25: 700 shares filled', compute: () => lim.filled, expected: 700 },
  { id: 'limit-cost', text: 'Buy limit at €15.25: €10,660 paid', compute: () => lim.cost, expected: 10660 },
  { id: 'limit-avg', text: 'Average price about €15.23', compute: () => lim.cost / lim.filled, expected: 15.23 },
  { id: 'limit-rest', text: '300 shares rest in the book at €15.25', compute: () => lim.left, expected: 300 },
  { id: 'new-spread', text: 'New best ask €15.30 vs. new best bid €15.25', compute: () => 15.3 - 15.25, expected: 0.05 },
  { id: 'market-cost', text: 'Market order for 1,000 shares: €15,250', compute: () => mkt.cost, expected: 15250 },
  { id: 'market-avg', text: 'Market order average price: €15.25', compute: () => mkt.cost / mkt.filled, expected: 15.25 },
  { id: 'market-extra', text: 'Last 300 shares cost €0.10 more than the best ask (€15.30 − €15.20)', compute: () => 15.3 - 15.2, expected: 0.1 },
  { id: 'resting-fill', text: 'Resting buy at €15.10 after a 2,000-share market sell: 2,000 − 500 − 800 = 700 filled', compute: () => 2000 - bids[0].qty - bids[1].qty, expected: 700 },
  { id: 'resting-left', text: 'Resting order: 300 shares still waiting', compute: () => 1000 - (2000 - bids[0].qty - bids[1].qty), expected: 300 },
];

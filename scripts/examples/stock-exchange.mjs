// Numeric examples in the "Stock Exchange" term (src/content/terms/stock-exchange.mdx).
// Hypothetical order book for a fictional company, Alpha Corp. No fees.
const asks = [
  { price: 10.02, qty: 200 },
  { price: 10.03, qty: 500 },
  { price: 10.04, qty: 300 },
];
const bestBid = 10.0;

// Walk the sell side of the book with a buy market order: returns [total cost, shares filled, remaining at last level].
function buyMarket(qty) {
  let left = qty;
  let cost = 0;
  let remainingAtLevel = 0;
  for (const level of asks) {
    const take = Math.min(left, level.qty);
    cost += take * level.price;
    left -= take;
    if (left === 0) {
      remainingAtLevel = level.qty - take;
      break;
    }
  }
  return [cost, qty - left, remainingAtLevel];
}

export default [
  { id: 'initial-spread', text: 'Best ask €10.02 − best bid €10.00 = €0.02', compute: () => asks[0].price - bestBid, expected: 0.02 },
  { id: 'fill-first-level', text: '200 shares × €10.02 = €2,004', compute: () => 200 * 10.02, expected: 2004 },
  { id: 'fill-second-level', text: '400 shares × €10.03 = €4,012', compute: () => 400 * 10.03, expected: 4012 },
  { id: 'market-order-total', text: 'Market order for 600 shares costs €6,016 in total', compute: () => buyMarket(600)[0], expected: 6016 },
  { id: 'market-order-average', text: 'Average price about €10.03 per share (€6,016 / 600)', compute: () => buyMarket(600)[0] / 600, expected: 10.03 },
  { id: 'left-at-1003', text: '100 shares remain offered at €10.03', compute: () => buyMarket(600)[2], expected: 100 },
  { id: 'new-spread', text: 'New spread: €10.03 − €10.00 = €0.03', compute: () => 10.03 - bestBid, expected: 0.03 },
  { id: 'limit-resting', text: 'Limit order for 600 at €10.02: 200 filled, 400 rest in the book', compute: () => 600 - asks[0].qty, expected: 400 },
  { id: 'limit-spread', text: 'After the limit order: best bid €10.02, best ask €10.03, spread €0.01', compute: () => 10.03 - 10.02, expected: 0.01 },
];

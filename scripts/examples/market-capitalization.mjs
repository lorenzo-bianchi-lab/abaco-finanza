// Numeric examples in the "Market Capitalization" term (src/content/terms/market-capitalization.mdx).
// Fictional companies; amounts in millions of euros unless stated.
const shares = 50; // million shares outstanding, Vela Industries
const price = 24; // € per share
const familyStake = 0.3; // fraction held by the founding family (not free float)
const mcap = shares * price;
const floatShares = shares * (1 - familyStake);
const floatCap = floatShares * price;
const debt = 300;
const cash = 100;

// Fictional three-company index, float-adjusted market caps (€ million).
const caps = { vela: floatCap, corvo: 2400, lira: 760 };
const total = caps.vela + caps.corvo + caps.lira;
const w = (k) => caps[k] / total;

export default [
  { id: 'intro', text: 'Intro: 100 million shares × €10 = €1 billion (€1,000 million)', compute: () => 100 * 10, expected: 1000 },
  { id: 'mcap',text: '50 million shares × €24 = €1,200 million', compute: () => mcap, expected: 1200 },
  { id: 'float-shares', text: 'Free float: 70% of 50 million = 35 million shares', compute: () => floatShares, expected: 35 },
  { id: 'float-cap', text: 'Float-adjusted market cap: 35 million × €24 = €840 million', compute: () => floatCap, expected: 840 },
  { id: 'price-up', text: 'Share price +10%: €24 × 1.10 = €26.40', compute: () => price * 1.1, expected: 26.4 },
  { id: 'mcap-up', text: 'New market cap: 50 million × €26.40 = €1,320 million', compute: () => shares * price * 1.1, expected: 1320 },
  { id: 'mcap-gain', text: 'Market cap rises by €120 million', compute: () => shares * price * 1.1 - mcap, expected: 120 },
  // Enterprise value
  { id: 'net-debt', text: 'Net debt: €300 million − €100 million = €200 million', compute: () => debt - cash, expected: 200 },
  { id: 'ev', text: 'Enterprise value: €1,200 million + €200 million = €1,400 million', compute: () => mcap + debt - cash, expected: 1400 },
  // Index weights
  { id: 'index-total', text: 'Index total: €840 + €2,400 + €760 = €4,000 million', compute: () => total, expected: 4000 },
  { id: 'w-vela', text: 'Vela weight: 21%', compute: () => w('vela') * 100, expected: 21 },
  { id: 'w-corvo', text: 'Corvo weight: 60%', compute: () => w('corvo') * 100, expected: 60 },
  { id: 'w-lira', text: 'Lira weight: 19%', compute: () => w('lira') * 100, expected: 19 },
  { id: 'corvo-up', text: 'Corvo +5%, others flat: index +3.0%', compute: () => w('corvo') * 5, expected: 3.0 },
  { id: 'vela-up', text: 'Vela +10%, others flat: index +2.1%', compute: () => w('vela') * 10, expected: 2.1 },
  { id: 'equal-corvo', text: 'Equal-weighted index, Corvo +5%: about +1.7%', compute: () => 5 / 3, expected: 1.7, tolerance: 0.05 },
];

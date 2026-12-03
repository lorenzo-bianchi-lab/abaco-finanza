/**
 * Photo registry: lead images for articles, keyed by content slug.
 * Every photo is free to use under the Unsplash License (https://unsplash.com/license)
 * and is credited on the page and in docs/CREDITS.md. Files live in src/assets/photos/
 * and are optimized by Astro at build time (AVIF/WebP, responsive sizes).
 */
import type { ImageMetadata } from 'astro';

export interface Photo {
  src: ImageMetadata;
  alt: string;
  author: string;
  authorUrl: string;
  sourceUrl: string;
}

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.jpg', { eager: true });
const file = (slug: string) => {
  const f = files[`/src/assets/photos/${slug}.jpg`];
  if (!f) throw new Error(`Missing photo file for ${slug}`);
  return f.default;
};

const credit = (slug: string, alt: string, author: string, username: string, id: string): [string, Photo] => [
  slug,
  {
    src: file(slug),
    alt,
    author,
    authorUrl: `https://unsplash.com/@${username}`,
    sourceUrl: `https://unsplash.com/photos/${id}`,
  },
];

export const PHOTOS = new Map<string, Photo>([
  credit('price-to-earnings-ratio', 'Candlestick price chart and index quotes on a trading screen', 'Tötös Ádám', 'toti1996', '3r8rcSy0Ffg'),
  credit('etf', 'Financial market data displayed on a large screen', 'Daniel', 'format_', 'EuIqk6LpUU0'),
  credit('bond', 'Person signing a printed document with a fountain pen', 'Cytonn Photography', 'cytonn_photography', 'GJao3ZTX9gU'),
  credit('inflation', 'Supermarket aisle with shelves full of packaged food', 'Jack Lee', 'jack19992011', 'IH65r4HEQWQ'),
  credit('compound-interest', 'Coins dropping into a ceramic piggy bank on a dark background', 'Townsend Walton', 'twalton', 'yrc-9m995-0'),
  credit('diversification', 'A woven basket full of brown and white eggs on the grass', 'Holly Spangler', 'h_spangler', '3f7L6KpjIPc'),
  credit('stocks-vs-bonds', 'Electronic stock ticker showing prices and an upward trend line', 'Tyler Prahm', 'tprahm', 'lmV3gJSAgbo'),
  credit('how-to-read-financial-statements', 'Calculator and pen resting on a printed financial document', 'Aaron Lefler', 'alefler', 'Vs6ip7fsld8'),
  credit('ecb-monetary-policy', 'European Union flag on the glass facade of a modern building', 'Fabian Kleiser', 'fabiankleiser', 'PvjMWiOOCkw'),
  credit('pension-funds-italy', 'Older couple sitting on a bench facing the sea', 'Matt Bennett', 'mbennettphoto', '78hTqvjYMS4'),
  // Phase 1 (approved by the owner on December 2, 2026).
  credit('stock', 'Person checking a stock chart on a smartphone in front of a laptop', 'Austin Distel', 'austindistel', 'EMPZ7yRZoGw'),
  credit('dividend', 'Green seedling growing out of a pile of coins', 'micheile henderson', 'micheile', 'lZ_4nPFKcV8'),
  credit('mutual-fund', 'Two people in suits reviewing charts on a laptop in an office', 'Vitaly Gariev', 'silverkblack', 'YR4zsA7QwRk'),
  credit('rate-of-return', 'Hand-drawn line chart on paper with a metal ruler and pens', 'Isaac Smith', 'isaacmsmith', '6EnTPvPPL6I'),
  credit('asset-allocation', 'Printed report with bar and pie charts next to office folders', 'Cht Gsml', 'karepesinde', 'q21XvpB7uQU'),
  credit('emergency-fund', 'Person holding a glass jar of coins labeled savings', 'Towfiqu barbhuiya', 'towfiqu999999', '0ITvgXAU5Oo'),
  credit('mortgage', 'Small model house and a set of keys on a wooden table', 'Tierra Mallorca', 'tierramallorca', 'rgJ1J8SDEAY'),
  credit('apr', 'Person holding a payment card while shopping on a laptop', 'rupixen', 'rupixen', 'Q59HmzK38eQ'),
  credit('tfr', 'Man standing in an office holding a cardboard box', 'Tim van der Kuip', 'timmykp', 's-aRz4D_b5I'),
  credit('gdp', 'Container port with cranes and stacked shipping containers at night', 'Timelab', 'timelabpro', 'sWOvgOOFk1g'),
  credit('interest-rate', 'White percent sign mounted on a brick wall', 'Declan Sun', 'declansun', 'kdbe0_1kSDU'),
  credit('recession', 'Closed sign hanging on a glass shop door', 'Tim Mossholder', 'timmossholder', '4TsDHnlUfqc'),
  credit('public-debt', 'Semicircular legislative chamber in Rome with rows of red seats', 'Marco Oriolesi', 'marcooriolesi', 'wqLGlhjr6Og'),
  credit('current-account', 'Payment card held over a card terminal on an orange background', 'Towfiqu barbhuiya', 'towfiqu999999', 'HNPrWOH2Z8U'),
  credit('iban', 'Person viewing an online banking dashboard on a laptop', 'Austin Distel', 'austindistel', '744oGeqpxPQ'),
  credit('stock-exchange', 'London Stock Exchange Group sign on a stone building wall', 'Oliver Hale', '4themorningshoot', 'coRz43dDXC4'),
  credit('stock-market-index', 'Financial newspaper pages showing stock price charts', 'Markus Spiske', 'markusspiske', 'XrIfY_4cK1w'),
  credit('leverage', 'Yellow and blue seesaw in a park', 'Markus Winkler', 'markuswinkler', 'kXjBMw_wHx8'),
  credit('bid-ask-spread', 'Aerial view of an open-air market with many stalls', 'paws and prints', 'paws_and_prints', 'y7t1xsahSaE'),
  credit('blockchain', 'Close-up of a steel chain against a blue background', 'JJ Ying', 'jjying', 'PDxYfXVlK2M'),
  credit('bitcoin', 'Gold-colored bitcoin coin on a table', 'Kanchanara', 'kanchanara', '7E3QGntO66M'),
  credit('stablecoin', 'Customer paying with a smartphone at a card terminal', 'Vagaro', 'vagaro', 'Iingrw2ZVYs'),
  credit('marginal-tax-rate', 'Person climbing a blue staircase', 'Lindsay Henwood', 'lindsayhenwood', '7_kRuX1hSXM'),
  credit('capital-gains-tax', 'Calculator on a desk next to a laptop and papers', 'Jakub Żerdzicki', 'jakubzerdzicki', '8wLZi9OhsWU'),
  credit('withholding-tax', 'Euro banknotes spread on a wooden surface', 'Markus Spiske', 'markusspiske', 'ms6N-gBtbCQ'),
  credit('tax-deduction', 'Hand holding a printed receipt with a barcode', 'Am', 'mahathirr', 'fK3R3T5KmIs'),
  credit('balance-sheet', 'Vintage balance scale on a table', 'Piret Ilver', 'saltsup', '98MbUldcDJY'),
  credit('income-statement', 'Person reviewing financial documents with a calculator and laptop', 'Kelly Sikkema', 'kellysikkema', '0oZpRxG5Hkk'),
  credit('ebitda', 'Orange industrial robots on a factory production line', 'Simon Kadula', 'simonkadula', '8gr6bObQLOI'),
  credit('return-on-equity', 'Empty boardroom with a long conference table and chairs', 'Benjamin Child', 'bchild311', 'GWe0dlVD9e0'),
  credit('how-to-start-investing', 'Black notebook labeled PLAN and a pen on a yellow background', 'Volodymyr Hryshchenko', 'lunarts', 'x_OKGbxB3fA'),
  credit('household-budget', 'Household bills, a calculator and a laptop on a desk', 'Giorgio Tomassetti', 'gtomassetti', 'LtU_A0NHHtU'),
  credit('fixed-vs-variable-mortgage', 'Apartment building facade with green shutters and balconies in Verbania, Italy', 'Tobias Arweiler', 'tarweiler', 'LwfHZQzgHKg'),
  credit('how-the-stock-market-works', 'Facade of the New York Stock Exchange with American flags', 'David Vives', 'davidvives', 'xnzSgqyP8Hs'),
  credit('online-financial-scams', 'Fishing hook hanging against a pale background', 'Kasia Derenda', 'kasiade', 'Fl3Rf_t8dMs'),
  credit('cryptocurrency-risks', 'Smartphone held in front of a screen showing a volatile price chart', 'Adam Śmigielski', 'smigielski', 'K5mPtONmpHM'),
  // Phase 1 close (approved by the owner on December 3, 2026).
  credit('volatility', 'Roller coaster track with loops against a blue sky', 'Somruthai Keawjan', 'deuxsong', 'IU50vDwlhEc'),
  credit('market-capitalization', 'Office towers seen from street level against the sky', 'Nadine E', 'nadineshaabana', 'cLApANkwwO0'),
  credit('expense-ratio', 'Glass hourglass with sand running on a gray surface', 'Alexandar Todov', 'alexandar_todov', 'AMzC2RVurO4'),
  credit('risk-and-return', 'Person balancing on a slackline between two rock formations', 'Gintel Gee', 'gintel', 'dC6Y9rzrvFE'),
  credit('how-to-choose-an-etf', 'Magnifying glass on a light blue background', 'Markus Winkler', 'markuswinkler', 'afW1hht0NSs'),
  credit('mica-regulation', 'Row of European Union flags in front of a modern building in Brussels', 'Guillaume Périgois', 'guillaumeperigois', '0NRkVddA2fw'),
  credit('euribor', 'Frankfurt skyline at dusk seen across the river', 'Raja Sen', 'rajasen', 'nN863yJtfTo'),
  credit('yield-spread', 'Forest path splitting into two diverging trails', 'Jens Lelie', 'madebyjens', 'u0vgcIOQG08'),
  credit('how-inflation-is-measured', 'Close-up of a printed price label showing 6,67', 'Denis Bayer', 'denisbayer', 'PAeZ-9qvoRw'),
  credit('choose-a-bank-account', 'Open leather wallet with payment cards on a wooden table', 'Hamed Taha', 'hamedtaha', '8aWTzz0Vs0Y'),
  credit('deposit-insurance', 'Rows of numbered metal safe deposit boxes in a bank', 'Tim Evans', 'tjevans', 'Uf-c4u1usFQ'),
  credit('supplementary-pension', 'Two blue deck chairs on a sandy beach facing the sea', 'Aaron Burden', 'aaronburden', 'cEukkv42O40'),
  credit('irpef', 'Italian flag hanging from a building wall in Rome', 'Jametlene Reskp', 'reskp', 'uoAs88xAnT8'),
  credit('investment-taxation-italy', 'Milan skyline with modern towers and historic buildings', 'Rich Martello', 'rmarte', 'NyxHoiDqzd0'),
  credit('italy-730-tax-return', 'Hand writing on a paper form with a pencil', 'Mohamed Marey', 'abushihabmarey', 'zwX_YHrJrpU'),
]);

export const photoFor = (slug: string): Photo | undefined => PHOTOS.get(slug);

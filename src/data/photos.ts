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
]);

export const photoFor = (slug: string): Photo | undefined => PHOTOS.get(slug);

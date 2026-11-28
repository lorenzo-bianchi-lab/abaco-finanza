/**
 * Builds an internal URL that respects Astro's `base` (GitHub Pages serves the
 * site under /abaco-finanza/). Adds a trailing slash to pages, not to files
 * (e.g. rss.xml, favicon.svg, site.webmanifest).
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  const [pathname, hash = ''] = path.split('#');
  let clean = '/' + pathname.replace(/^\/+/, '');
  const isFile = /\.[a-z0-9]{2,12}$/i.test(clean);
  if (!isFile && !clean.endsWith('/')) clean += '/';
  return BASE + clean + (hash ? `#${hash}` : '');
}

/** Absolute URL (canonical, Open Graph, JSON-LD, RSS). */
export function absoluteUrl(path: string, site: URL | undefined): string {
  const origin = site ? site.origin : 'http://localhost:4321';
  return new URL(url(path), origin).toString();
}

export const termPath = (slug: string) => `/terms/${slug}/`;
export const guidePath = (category: string, slug: string) => `/${category}/${slug}/`;
export const categoryPath = (category: string, page = 1) =>
  page <= 1 ? `/${category}/` : `/${category}/page/${page}/`;
export const letterPath = (letter: string) => `/dictionary/${letter.toLowerCase()}/`;
export const authorPath = (slug: string) => `/author/${slug}/`;

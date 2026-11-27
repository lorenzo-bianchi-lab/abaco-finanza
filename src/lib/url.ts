/**
 * Costruisce un URL interno rispettando il `base` di Astro (GitHub Pages
 * pubblica il sito sotto /abaco-finanza/). Aggiunge lo slash finale alle
 * pagine, non ai file (es. rss.xml, favicon.svg).
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  const [pathname, hash = ''] = path.split('#');
  let clean = '/' + pathname.replace(/^\/+/, '');
  const isFile = /\.[a-z0-9]{2,12}$/i.test(clean);
  if (!isFile && !clean.endsWith('/')) clean += '/';
  return BASE + clean + (hash ? `#${hash}` : '');
}

/** URL assoluto (per canonical, Open Graph, JSON-LD, RSS). */
export function absoluteUrl(path: string, site: URL | undefined): string {
  const origin = site ? site.origin : 'http://localhost:4321';
  return new URL(url(path), origin).toString();
}

export const termPath = (slug: string) => `/termini/${slug}/`;
export const guidePath = (category: string, slug: string) => `/${category}/${slug}/`;
export const categoryPath = (category: string, page = 1) =>
  page <= 1 ? `/${category}/` : `/${category}/pagina/${page}/`;
export const letterPath = (letter: string) => `/dizionario/${letter.toLowerCase()}/`;
export const authorPath = (slug: string) => `/autore/${slug}/`;

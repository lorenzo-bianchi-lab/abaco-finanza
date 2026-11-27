import type { APIRoute } from 'astro';
import { url } from '@/lib/url';

/**
 * Nota: su GitHub Pages "di progetto" il file è servito sotto /abaco-finanza/robots.txt.
 * I crawler leggono solo il robots.txt alla radice del dominio, quindi questo file
 * diventa effettivo con un dominio dedicato (vedi docs/ROADMAP.md).
 */
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(url('/sitemap-index.xml'), site).toString();
  const body = ['User-agent: *', 'Allow: /', `Disallow: ${url('/cerca/')}`, '', `Sitemap: ${sitemap}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

import type { APIRoute } from 'astro';
import { url } from '@/lib/url';

/**
 * Note: on a GitHub Pages *project* site this file is served at /abaco-finanza/robots.txt.
 * Crawlers only read robots.txt at the domain root, so it becomes effective with a
 * dedicated domain (see docs/ROADMAP.md).
 */
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(url('/sitemap-index.xml'), site).toString();
  const body = ['User-agent: *', 'Allow: /', `Disallow: ${url('/search/')}`, '', `Sitemap: ${sitemap}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

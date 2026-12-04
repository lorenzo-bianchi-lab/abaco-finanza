import type { APIRoute } from 'astro';
import { url } from '@/lib/url';

/**
 * Crawlers only read robots.txt at the domain root: on the GitHub Pages project site it
 * is served under the base path and has no effect; on a custom domain (SITE_BASE=/) it
 * becomes effective. See docs/DEPLOY.md.
 */
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(url('/sitemap-index.xml'), site).toString();
  const body = ['User-agent: *', 'Allow: /', `Disallow: ${url('/search/')}`, '', `Sitemap: ${sitemap}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

/**
 * Deployment settings, read from environment variables so that the same code builds
 * for GitHub Pages (the default) and for Cloudflare Pages on a custom domain.
 * See docs/DEPLOY.md.
 *
 *   SITE_URL   origin of the site, e.g. https://www.example.com (no path)
 *   SITE_BASE  sub-path the site is served from: "/" at the root of a domain
 *   HOSTING    "github-pages" or "cloudflare-pages": selects the hosting text in the
 *              privacy and cookie policies
 */
const env = globalThis.process?.env ?? {};

export const HOSTS = ['github-pages', 'cloudflare-pages'];

/** Origin without a trailing slash. */
export const SITE_URL = (env.SITE_URL || 'https://lorenzo-bianchi-lab.github.io').replace(/\/+$/, '');

/** Astro `base`: "/" or "/sub-path". */
export const BASE = normalizeBase(env.SITE_BASE ?? '/abaco-finanza');

/** Base as a path prefix: "" at the domain root, "/sub-path" otherwise. */
export const BASE_PATH = BASE === '/' ? '' : BASE;

export const HOSTING = env.HOSTING || 'github-pages';

if (!/^https?:\/\/[^/]+$/.test(SITE_URL)) {
  throw new Error(`SITE_URL must be an origin such as https://www.example.com (got "${SITE_URL}")`);
}
if (!HOSTS.includes(HOSTING)) {
  throw new Error(`HOSTING must be one of ${HOSTS.join(', ')} (got "${HOSTING}")`);
}

function normalizeBase(value) {
  const trimmed = String(value).trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '/';
}

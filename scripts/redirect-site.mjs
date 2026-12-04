#!/usr/bin/env node
/**
 * Turns a GitHub Pages build (dist/) into a set of redirects to the site's new address,
 * so that links to the old https://<user>.github.io/<repo>/ pages keep working after
 * the move to a custom domain. Run by the GitHub workflow when the repository
 * variable NEW_SITE_URL is set (docs/DEPLOY.md).
 *
 * Usage: node scripts/redirect-site.mjs https://www.example.com [--dist path]
 *
 * - every page becomes a small HTML file that sends the reader to the same path on the
 *   new site (meta refresh, canonical link and a visible link);
 * - 404.html sends any other old path to the same path on the new site;
 * - rss.xml is kept, with its links rewritten, so existing feed subscriptions keep working;
 * - everything else (assets, search index, sitemaps) is removed.
 */
import { readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { BASE_PATH, SITE_URL } from '../deploy.config.mjs';

const args = process.argv.slice(2);
const target = (args.find((a) => !a.startsWith('--')) ?? '').replace(/\/+$/, '');
const distArg = args.indexOf('--dist');
const DIST = distArg >= 0 ? args[distArg + 1] : new URL('../dist/', import.meta.url).pathname;

if (!/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(target)) {
  console.error('Usage: node scripts/redirect-site.mjs https://www.example.com  (an https origin, no path)');
  process.exit(1);
}
const oldOrigin = SITE_URL + BASE_PATH;
if (target === oldOrigin) {
  console.error('The new address is the same as the current one: nothing to do.');
  process.exit(1);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const page = (to) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Abaco is now Abacists</title>
<link rel="canonical" href="${esc(to)}">
<meta http-equiv="refresh" content="0; url=${esc(to)}">
<script>location.replace(${JSON.stringify(to)} + location.hash);</script>
</head>
<body style="font-family: system-ui, sans-serif; margin: 2rem; line-height: 1.5">
<p>Abaco is now Abacists, at a new address: <a href="${esc(to)}">${esc(to)}</a>.</p>
</body>
</html>
`;
const notFound = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Abaco is now Abacists</title>
<script>
  var base = ${JSON.stringify(BASE_PATH)};
  var path = location.pathname;
  if (base && path.indexOf(base) === 0) path = path.slice(base.length);
  location.replace(${JSON.stringify(target)} + (path || '/') + location.search + location.hash);
</script>
</head>
<body style="font-family: system-ui, sans-serif; margin: 2rem; line-height: 1.5">
<p>Abaco is now Abacists, at a new address: <a href="${esc(target)}/">${esc(target)}/</a>.</p>
</body>
</html>
`;

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

let pages = 0;
let removed = 0;
for (const file of walk(DIST)) {
  const rel = relative(DIST, file).split(sep).join('/');
  if (rel === '404.html') {
    writeFileSync(file, notFound);
  } else if (rel.endsWith('.html')) {
    const path = '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '/');
    writeFileSync(file, page(target + path));
    pages++;
  } else if (rel === 'rss.xml') {
    writeFileSync(file, readFileSync(file, 'utf8').split(oldOrigin).join(target));
  } else if (rel === 'robots.txt') {
    writeFileSync(file, 'User-agent: *\nAllow: /\n');
  } else {
    rmSync(file);
    removed++;
  }
}
// Remove the directories left empty.
for (const dir of readdirSync(DIST)) {
  const p = join(DIST, dir);
  if (statSync(p).isDirectory() && walk(p).length === 0) rmSync(p, { recursive: true });
}
console.log(`${pages} pages now redirect to ${target}; 404.html maps any other path; ${removed} other files removed.`);

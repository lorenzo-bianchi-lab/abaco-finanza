#!/usr/bin/env node
/**
 * Controlla i link interni del sito generato (dist/): pagine, file e ancore (#id).
 * Uso: npm run build && node scripts/check-links.mjs
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE = '/abaco-finanza';

if (!existsSync(DIST)) {
  console.error('Cartella dist/ assente: esegui prima `npm run build`.');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));
const idCache = new Map();
const idsOf = (file) => {
  if (!idCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
};

const resolveTarget = (pathname) => {
  let p = decodeURIComponent(pathname);
  if (!p.startsWith(BASE + '/') && p !== BASE) return { outside: true };
  p = p.slice(BASE.length) || '/';
  const candidates = p.endsWith('/') ? [join(DIST, p, 'index.html')] : [join(DIST, p), join(DIST, p, 'index.html')];
  const file = candidates.find((c) => existsSync(c) && statSync(c).isFile());
  return { file, missingSlash: !p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p) };
};

let broken = 0;
let checked = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const page = '/' + relative(DIST, file).replace(/index\.html$/, '');
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1].replaceAll('&amp;', '&'));
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(ref)) continue;
    if (ref.includes('/pagefind/')) continue; // generato da Pagefind dopo la build
    checked++;
    const u = new URL(ref, `http://x${BASE}${page}`);
    const target = u.pathname === `${BASE}${page}` && ref.startsWith('#') ? { file } : resolveTarget(u.pathname);
    let problem = null;
    if (target.outside) problem = 'fuori dal base path';
    else if (!target.file) problem = 'pagina o file inesistente';
    else if (target.missingSlash) problem = 'manca lo slash finale';
    else if (u.hash && !idsOf(target.file).has(decodeURIComponent(u.hash.slice(1)))) problem = `ancora ${u.hash} inesistente`;
    if (problem) {
      broken++;
      console.log(`✗ ${page} → ${ref} (${problem})`);
    }
  }
}
console.log(`\n${htmlFiles.length} pagine, ${checked} link interni controllati, ${broken} problemi.`);
if (broken) process.exit(1);

// Utility condivise dagli script di controllo: legge i file di contenuto e il frontmatter.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse } from 'yaml';

export const ROOT = new URL('../..', import.meta.url).pathname;
export const CONTENT_DIRS = { term: 'src/content/termini', guide: 'src/content/guide' };

function walk(dir) {
  let out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out = out.concat(walk(p));
    else if (/\.mdx?$/.test(name)) out.push(p);
  }
  return out;
}

export function readContentFiles() {
  const files = [];
  for (const [type, dir] of Object.entries(CONTENT_DIRS)) {
    let paths = [];
    try {
      paths = walk(join(ROOT, dir));
    } catch {
      continue;
    }
    for (const p of paths) {
      const raw = readFileSync(p, 'utf8');
      const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
      if (!m) throw new Error(`Frontmatter mancante: ${p}`);
      const data = parse(m[1]);
      const slug = relative(join(ROOT, dir), p).replace(/\.mdx?$/, '');
      files.push({ type, slug, path: relative(ROOT, p), data, body: m[2] });
    }
  }
  return files;
}

/** Conta le parole del testo (stessa logica di src/lib/format.ts). */
export function countWords(body = '') {
  const text = body
    .replace(/^import .*$/gm, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/[#>*_`|[\]()-]/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ');
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

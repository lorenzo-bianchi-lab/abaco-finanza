#!/usr/bin/env node
/**
 * Verifies the numeric examples published in articles.
 * Each file in scripts/examples/<slug>.mjs exports an array of checks:
 *   export default [
 *     { id: 'pe-basic', text: 'P/E = 50 / 4 = 12.5', compute: () => 50 / 4, expected: 12.5, tolerance: 0.01 },
 *   ];
 * `expected` is the value WRITTEN in the text (already rounded); `tolerance` is
 * the absolute error allowed for rounding (default 0.005).
 * Usage: node scripts/verify-examples.mjs [slug ...]   (exit code 1 if any check fails)
 * With slugs, only scripts/examples/<slug>.mjs for those slugs are run.
 */
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const dir = new URL('./examples/', import.meta.url).pathname;
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const files = readdirSync(dir)
  .filter((f) => f.endsWith('.mjs'))
  .filter((f) => !only.length || only.includes(f.replace(/\.mjs$/, '')))
  .sort();
let failed = 0;
let total = 0;

for (const file of files) {
  const { default: checks } = await import(pathToFileURL(join(dir, file)).href);
  console.log(`\n▸ ${file}`);
  for (const c of checks) {
    total++;
    const actual = c.compute();
    const tol = c.tolerance ?? 0.005;
    const ok = Number.isFinite(actual) && Math.abs(actual - c.expected) <= tol;
    if (!ok) failed++;
    console.log(`  ${ok ? '✓' : '✗'} ${c.id}: ${c.text} → computed ${actual.toFixed(4)}, in text ${c.expected}${ok ? '' : '  ← MISMATCH'}`);
  }
}

console.log(`\n${total - failed}/${total} checks passed in ${files.length} files.`);
if (failed) process.exit(1);

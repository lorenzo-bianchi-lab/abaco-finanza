#!/usr/bin/env node
/**
 * Verifica degli esempi numerici pubblicati negli articoli.
 * Ogni file in scripts/examples/<slug>.mjs esporta un array di controlli:
 *   export default [
 *     { id: 'pe-base', text: 'P/E = 50 / 4 = 12,5', compute: () => 50 / 4, expected: 12.5, tolerance: 0.01 },
 *   ];
 * `expected` è il valore SCRITTO nel testo (già arrotondato); `tolerance` è
 * l'errore assoluto ammesso per l'arrotondamento (default 0,005).
 * Uso: node scripts/verify-examples.mjs   (codice di uscita 1 se un controllo fallisce)
 */
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const dir = new URL('./examples/', import.meta.url).pathname;
const files = readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort();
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
    console.log(`  ${ok ? '✓' : '✗'} ${c.id}: ${c.text} → calcolato ${actual.toFixed(4)}, nel testo ${c.expected}${ok ? '' : '  ← NON CORRISPONDE'}`);
  }
}

console.log(`\n${total - failed}/${total} controlli superati in ${files.length} file.`);
if (failed) process.exit(1);

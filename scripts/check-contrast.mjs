#!/usr/bin/env node
/**
 * Verifica i rapporti di contrasto WCAG 2.1 delle coppie di colori usate nel sito.
 * Soglie: 4,5:1 testo normale, 3:1 testo grande (≥ 24px o ≥ 18,66px bold) e componenti UI.
 * Uso: node scripts/check-contrast.mjs
 */
const hex = (h) => h.replace('#', '').match(/.{2}/g).map((x) => parseInt(x, 16) / 255);
const lum = (h) => {
  const [r, g, b] = hex(h).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const T = {
  ink: '#1d1a1b', inkSoft: '#4a4446', inkFaint: '#665f61', paper: '#ffffff', cream: '#faf7f3', line: '#cfc6c1',
  b50: '#fbf3f5', b700: '#7a1f3d', b800: '#621832', b900: '#45102a', b950: '#2a0d19',
  brass50: '#fbf5e9', brass300: '#e2c48a', brass500: '#b7832f', brass800: '#5f410e',
  slate50: '#f1f4f6', slate700: '#364a53', warn50: '#fff4e2', warn600: '#b45309', warn800: '#7a3606',
};

// [descrizione, primo piano, sfondo, soglia]
const PAIRS = [
  ['Testo principale', T.ink, T.paper, 4.5],
  ['Testo secondario', T.inkSoft, T.paper, 4.5],
  ['Testo terziario (date, meta)', T.inkFaint, T.paper, 4.5],
  ['Testo terziario su crema', T.inkFaint, T.cream, 4.5],
  ['Link e accenti bordeaux', T.b700, T.paper, 4.5],
  ['Bordeaux su crema', T.b700, T.cream, 4.5],
  ['Bordeaux su rosa (chip, callout definizione)', T.b700, T.b50, 4.5],
  ['Bordeaux 800 su rosa (etichetta callout)', T.b800, T.b50, 4.5],
  ['Bianco su bordeaux (pulsanti)', T.paper, T.b700, 4.5],
  ['Bianco su bordeaux 800 (termine del giorno)', T.paper, T.b800, 4.5],
  ['Testo chiaro su bordeaux 800', '#e5d4d9', T.b800, 4.5],
  ['Testo footer su bordeaux 950', '#d9c9ce', T.b950, 4.5],
  ['Link footer su bordeaux 950', '#f6eef0', T.b950, 4.5],
  ['Titoli footer ottone su bordeaux 950', T.brass300, T.b950, 4.5],
  ['Etichetta callout nota (ottone scuro)', T.brass800, T.brass50, 4.5],
  ['Etichetta callout esempio (ardesia)', T.slate700, T.slate50, 4.5],
  ['Etichetta callout attenzione', T.warn800, T.warn50, 4.5],
  ['Testo su avviso fact-check', T.ink, T.warn50, 4.5],
  ['Focus outline bordeaux su bianco (UI)', T.b700, T.paper, 3],
  ['Focus outline ottone su bordeaux 950 (UI)', T.brass300, T.b950, 3],
  ['Bordo campi di input su bianco (UI)', '#877d80', T.paper, 3],
  ['Bordo campi di input su crema (UI)', '#877d80', T.cream, 3],
];

let fail = 0;
for (const [label, fg, bg, min] of PAIRS) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) fail++;
  console.log(`${ok ? '✓' : '✗'} ${r.toFixed(2).padStart(5)}:1 (min ${min}) ${label} — ${fg} su ${bg}`);
}
console.log(`\n${PAIRS.length - fail}/${PAIRS.length} coppie conformi.`);
if (fail) process.exit(1);

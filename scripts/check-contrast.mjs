#!/usr/bin/env node
/**
 * Verifies WCAG 2.1 contrast ratios for the color pairs used on the site.
 * Thresholds: 4.5:1 normal text, 3:1 large text (≥ 24px or ≥ 18.66px bold) and UI components.
 * Usage: node scripts/check-contrast.mjs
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
  ink: '#0d0d0d', inkSoft: '#4d4d4d', inkFaint: '#595959', paper: '#ffffff', cream: '#f5f5f6', line: '#c7c7c7',
  b50: '#eef3fb', b700: '#0758a7', b800: '#333e8b', b900: '#262f6b', b950: '#323a56',
  brass50: '#fff4f0', brass300: '#ffb39e', brass500: '#ff8c6c', brass800: '#8f3016',
  slate50: '#f1f4f6', slate700: '#364a53', warn50: '#fff4e2', warn600: '#b45309', warn800: '#7a3606',
};

// [description, foreground, background, threshold]
const PAIRS = [
  ['Body text', T.ink, T.paper, 4.5],
  ['Secondary text', T.inkSoft, T.paper, 4.5],
  ['Tertiary text (dates, dek, captions)', T.inkFaint, T.paper, 4.5],
  ['Tertiary text on light gray', T.inkFaint, T.cream, 4.5],
  ['Blue links', T.b700, T.paper, 4.5],
  ['Blue links on light gray', T.b700, T.cream, 4.5],
  ['Blue links on light blue', T.b700, T.b50, 4.5],
  ['Dark-blue text on light blue (icons, labels)', T.b800, T.b50, 4.5],
  ['White on dark blue (buttons, CTA)', T.paper, T.b800, 4.5],
  ['White on dark blue hover', T.paper, T.b900, 4.5],
  ['White on navy (footer, Term of the Day)', T.paper, T.b950, 4.5],
  ['Light text on navy', '#dfe3ee', T.b950, 4.5],
  ['Footer secondary text on navy', '#d5d9e6', T.b950, 4.5],
  ['Coral labels on navy', T.brass300, T.b950, 4.5],
  ['Navy text on coral (follow box button)', T.b950, T.brass300, 4.5],
  ['Dark-blue A–Z letters on white', T.b800, T.paper, 4.5],
  ['Inactive letters on navy (decorative, aria-hidden)', '#8d93ad', T.b950, 3],
  ['Body text on light gray (example callout, rail box)', T.ink, T.cream, 4.5],
  ['Text on fact-check notice', T.ink, T.warn50, 4.5],
  ['Warning label', T.warn800, T.warn50, 4.5],
  ['Coral corner rules (decorative, non-text)', T.brass500, T.paper, 1],
  ['Pros icons (green) on pros background (UI)', '#1d6b43', '#eef7f1', 3],
  ['Cons icons (red) on cons background (UI)', '#a1302b', '#fcf0ef', 3],
  ['Text on pros background', T.ink, '#eef7f1', 4.5],
  ['Text on cons background', T.ink, '#fcf0ef', 4.5],
  ['Dark-blue focus outline on white (UI)', T.b800, T.paper, 3],
  ['Coral focus outline on navy (UI)', T.brass300, T.b950, 3],
  ['Input field border on white (UI)', '#767676', T.paper, 3],
  ['Input field border on light gray (UI)', '#767676', T.cream, 3],
];

let fail = 0;
for (const [label, fg, bg, min] of PAIRS) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) fail++;
  console.log(`${ok ? '✓' : '✗'} ${r.toFixed(2).padStart(5)}:1 (min ${min}) ${label} — ${fg} on ${bg}`);
}
console.log(`\n${PAIRS.length - fail}/${PAIRS.length} pairs pass.`);
if (fail) process.exit(1);

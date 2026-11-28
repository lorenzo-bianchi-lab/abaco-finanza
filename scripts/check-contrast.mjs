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
  ink: '#1d1a1b', inkSoft: '#4a4446', inkFaint: '#665f61', paper: '#ffffff', cream: '#faf7f3', line: '#cfc6c1',
  b50: '#fbf3f5', b700: '#7a1f3d', b800: '#621832', b900: '#45102a', b950: '#2a0d19',
  brass50: '#fbf5e9', brass300: '#e2c48a', brass500: '#b7832f', brass800: '#5f410e',
  slate50: '#f1f4f6', slate700: '#364a53', warn50: '#fff4e2', warn600: '#b45309', warn800: '#7a3606',
};

// [description, foreground, background, threshold]
const PAIRS = [
  ['Body text', T.ink, T.paper, 4.5],
  ['Article body text', '#262223', T.paper, 4.5],
  ['Secondary text', T.inkSoft, T.paper, 4.5],
  ['Tertiary text (dates, meta)', T.inkFaint, T.paper, 4.5],
  ['Tertiary text on cream', T.inkFaint, T.cream, 4.5],
  ['Bordeaux links and accents', T.b700, T.paper, 4.5],
  ['Bordeaux on cream', T.b700, T.cream, 4.5],
  ['Bordeaux on blush (Key Takeaways, definition callout)', T.b700, T.b50, 4.5],
  ['Body text on blush (Key Takeaways)', T.ink, T.b50, 4.5],
  ['Bordeaux 800 on blush (callout label)', T.b800, T.b50, 4.5],
  ['White on bordeaux (buttons)', T.paper, T.b700, 4.5],
  ['White on bordeaux 950 (Term of the Day)', T.paper, T.b950, 4.5],
  ['Bordeaux 800 on white (A–Z letters)', T.b800, T.paper, 4.5],
  ['Light text on bordeaux 950', '#e5d4d9', T.b950, 4.5],
  ['Inactive letters on bordeaux 950 (decorative, aria-hidden)', '#8f7781', T.b950, 3],
  ['Footer text on bordeaux 950', '#d9c9ce', T.b950, 4.5],
  ['Footer links on bordeaux 950', '#f6eef0', T.b950, 4.5],
  ['Brass headings on bordeaux 950', T.brass300, T.b950, 4.5],
  ['Bordeaux 950 on brass (newsletter button)', T.b950, T.brass300, 4.5],
  ['Tip callout label (dark brass)', T.brass800, T.brass50, 4.5],
  ['Example callout label (slate)', T.slate700, T.slate50, 4.5],
  ['Warning callout label', T.warn800, T.warn50, 4.5],
  ['Text on fact-check notice', T.ink, T.warn50, 4.5],
  ['Pros icons (green) on pros background (UI)', '#1d6b43', '#eef7f1', 3],
  ['Cons icons (red) on cons background (UI)', '#a1302b', '#fcf0ef', 3],
  ['Text on pros background', T.ink, '#eef7f1', 4.5],
  ['Text on cons background', T.ink, '#fcf0ef', 4.5],
  ['Bordeaux focus outline on white (UI)', T.b700, T.paper, 3],
  ['Brass focus outline on bordeaux 950 (UI)', T.brass300, T.b950, 3],
  ['Input field border on white (UI)', '#877d80', T.paper, 3],
  ['Input field border on cream (UI)', '#877d80', T.cream, 3],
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

#!/usr/bin/env node
/**
 * Genera gli asset del brand a partire da SVG originali (vedi docs/BRAND.md):
 * public/favicon.svg, favicon-32.png, apple-touch-icon.png, icon-512.png,
 * og-default.png (1200×630) e docs/assets/logo.svg.
 * Uso: node scripts/gen-brand-assets.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const ROOT = new URL('..', import.meta.url).pathname;
const C = { bordeaux: '#7a1f3d', bordeaux950: '#2a0d19', blush: '#f5e3e8', brass: '#e2c48a', cream: '#faf7f3', ink: '#1d1a1b' };

const mark = (size = 32, { bg = C.bordeaux, rod = C.blush, bead = C.brass } = {}) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}">
  <rect width="32" height="32" rx="7" fill="${bg}"/>
  <g stroke="${rod}" stroke-width="1.4" stroke-linecap="round" opacity="0.9">
    <line x1="6" y1="10" x2="26" y2="10"/><line x1="6" y1="16" x2="26" y2="16"/><line x1="6" y1="22" x2="26" y2="22"/>
  </g>
  <g fill="${bead}">
    <circle cx="9.5" cy="10" r="2.5"/><circle cx="14.5" cy="10" r="2.5"/><circle cx="22.5" cy="10" r="2.5"/>
    <circle cx="9.5" cy="16" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/><circle cx="22.5" cy="16" r="2.5"/>
    <circle cx="9.5" cy="22" r="2.5"/><circle cx="14.5" cy="22" r="2.5"/><circle cx="19.5" cy="22" r="2.5"/>
  </g>
</svg>`.trim();

// Favicon semplificato per 16-32 px: due grani per asta, tratti più spessi.
const favicon = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="${C.bordeaux}"/>
  <g stroke="${C.blush}" stroke-width="2" stroke-linecap="round"><line x1="5" y1="9" x2="27" y2="9"/><line x1="5" y1="16" x2="27" y2="16"/><line x1="5" y1="23" x2="27" y2="23"/></g>
  <g fill="${C.brass}"><circle cx="9.5" cy="9" r="3.2"/><circle cx="22.5" cy="9" r="3.2"/><circle cx="9.5" cy="16" r="3.2"/><circle cx="16" cy="16" r="3.2"/><circle cx="22.5" cy="23" r="3.2"/><circle cx="16" cy="23" r="3.2"/></g>
</svg>`.trim();

const logo = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 48" width="220" height="48" role="img" aria-label="Abaco">
  <g transform="translate(0 4) scale(1.25)">${mark(32).replace(/<\/?svg[^>]*>/g, '')}</g>
  <text x="52" y="35" font-family="'Source Serif 4', Georgia, serif" font-size="34" font-weight="650" letter-spacing="-0.6" fill="${C.bordeaux}">abaco</text>
</svg>`.trim();

const og = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="${C.cream}"/>
  <circle cx="1080" cy="-40" r="380" fill="${C.blush}"/>
  <g fill="#e9c3cd" opacity="0.9">${Array.from({ length: 10 }, (_, i) => `<rect x="${700 + i * 48}" y="${630 - (90 + ((i * 53) % 170))}" width="30" height="${90 + ((i * 53) % 170)}" rx="5"/>`).join('')}</g>
  <g transform="translate(96 110) scale(3.2)">${mark(32).replace(/<\/?svg[^>]*>/g, '')}</g>
  <text x="230" y="186" font-family="Georgia, 'Times New Roman', serif" font-size="88" font-weight="700" fill="${C.bordeaux}">abaco</text>
  <text x="96" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="58" font-weight="700" fill="${C.ink}">Capire la finanza,</text>
  <text x="96" y="400" font-family="Georgia, 'Times New Roman', serif" font-size="58" font-weight="700" fill="${C.bordeaux}">un concetto alla volta</text>
  <text x="96" y="500" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#4a4446">Dizionario e guide di educazione finanziaria</text>
  <rect x="96" y="540" width="120" height="6" rx="3" fill="#b7832f"/>
</svg>`.trim();

mkdirSync(`${ROOT}public`, { recursive: true });
mkdirSync(`${ROOT}docs/assets`, { recursive: true });
writeFileSync(`${ROOT}public/favicon.svg`, favicon);
writeFileSync(`${ROOT}docs/assets/logo.svg`, logo);
writeFileSync(`${ROOT}docs/assets/mark.svg`, mark(256));
writeFileSync(`${ROOT}docs/assets/og-default.svg`, og);

await sharp(Buffer.from(favicon), { density: 300 }).resize(32, 32).png().toFile(`${ROOT}public/favicon-32.png`);
await sharp(Buffer.from(mark(180)), { density: 300 }).resize(180, 180).flatten({ background: C.bordeaux }).png().toFile(`${ROOT}public/apple-touch-icon.png`);
await sharp(Buffer.from(mark(512)), { density: 300 }).resize(512, 512).png().toFile(`${ROOT}public/icon-512.png`);
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(`${ROOT}public/og-default.png`);
console.log('Asset del brand generati.');

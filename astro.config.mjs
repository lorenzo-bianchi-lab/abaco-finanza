// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { baseLinksPlugin } from './src/lib/base-links-plugin.mjs';

// GitHub Pages: https://lorenzo-bianchi-lab.github.io/abaco-finanza/
const SITE_URL = 'https://lorenzo-bianchi-lab.github.io';
const BASE = '/abaco-finanza';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  base: BASE,
  trailingSlash: 'always',
  // Astro 7 usa di default le regole JSX sugli spazi (rimuove gli spazi a capo tra testo e tag):
  // i template sono scritti con la semantica HTML, quindi usiamo la compressione HTML senza perdita.
  compressHTML: true,
  build: { format: 'directory' },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  markdown: {
    // Sätteri è il motore Markdown nativo di Astro 7.
    processor: satteri({
      hastPlugins: [baseLinksPlugin(BASE)],
      features: { smartPunctuation: true, gfm: true },
    }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

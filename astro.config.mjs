// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { baseLinksPlugin } from './src/lib/base-links-plugin.mjs';

// Site address, base path and host come from environment variables (deploy.config.mjs):
// GitHub Pages by default, Cloudflare Pages on a custom domain (docs/DEPLOY.md).
import { BASE, HOSTING, SITE_URL } from './deploy.config.mjs';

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
    // Lets the policies name the right hosting provider (src/site.config.ts).
    define: { __ABACO_HOSTING__: JSON.stringify(HOSTING) },
  },
});

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './data/categories';
import { SITE } from './site.config';

/**
 * Schema dei contenuti editoriali (vedi docs/STYLE_GUIDE.md).
 * Due collection con schema comune: `termini` (voci di dizionario) e `guide`.
 */

const source = z.object({
  /** Titolo del documento o della pagina citata. */
  title: z.string().min(3),
  /** Ente che pubblica (es. "Banca d'Italia"). Solo fonti primarie. */
  publisher: z.string().min(2),
  /** URL verificato manualmente: non inventare mai un URL. */
  url: z.url(),
  /** Data di consultazione (YYYY-MM-DD). */
  accessedAt: z.coerce.date(),
});

const faqItem = z.object({
  question: z.string().min(5),
  answer: z.string().min(20),
});

const base = z.object({
  title: z.string().min(2).max(110),
  description: z.string().min(50).max(160),
  category: z.enum(CATEGORY_SLUGS),
  subcategory: z.string().optional(),
  tags: z.array(z.string()).default([]),
  author: z.string().default(SITE.author.name),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date().optional(),
  keyTakeaways: z.array(z.string().min(10)).min(3).max(5),
  /** Paragrafo di chiusura "In sintesi" (testo semplice). */
  bottomLine: z.string().min(80),
  sources: z.array(source).min(1),
  relatedTerms: z.array(z.string()).default([]),
  needsFactCheck: z.boolean().default(false),
  /** Note interne per il fact-check (non pubblicate). */
  factCheckNotes: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
});

const termini = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/termini' }),
  schema: base.extend({
    type: z.literal('term'),
    /** Sigle o sinonimi mostrati nel dizionario (es. "P/E", "PE ratio"). */
    aka: z.array(z.string()).default([]),
    faq: z.array(faqItem).min(3).max(5),
  }),
});

const guide = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guide' }),
  schema: base.extend({
    type: z.literal('guide'),
    faq: z.array(faqItem).max(8).default([]),
  }),
});

export const collections = { termini, guide };

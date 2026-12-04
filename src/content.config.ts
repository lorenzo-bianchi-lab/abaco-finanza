import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './data/categories';
import { SITE } from './site.config';

/**
 * Editorial content schema (see docs/STYLE_GUIDE.md).
 * Two collections share one base schema: `terms` (dictionary entries) and `guides`.
 */

const source = z.object({
  /** Real title of the cited page or document. */
  title: z.string().min(3),
  /** Publishing institution (e.g. "European Central Bank"). Primary sources only. */
  publisher: z.string().min(2),
  /** Manually verified URL: never invent a URL. */
  url: z.url(),
  /** Date the page was consulted (YYYY-MM-DD). */
  accessedAt: z.coerce.date(),
  /** Language of the source when it is not English (e.g. "it"). */
  language: z.string().length(2).optional(),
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
  /** Date the author reviewed and approved the article (shown under the byline). */
  reviewedAt: z.coerce.date().optional(),
  keyTakeaways: z.array(z.string().min(10)).min(3).max(5),
  /** "The Bottom Line" closing paragraph (plain text). */
  bottomLine: z.string().min(80),
  sources: z.array(source).min(1),
  relatedTerms: z.array(z.string()).default([]),
  needsFactCheck: z.boolean().default(false),
  /** Internal fact-check notes (never published). */
  factCheckNotes: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
});

const terms = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/terms' }),
  schema: base.extend({
    type: z.literal('term'),
    /** Acronyms or synonyms shown in the dictionary (e.g. "P/E ratio"). */
    aka: z.array(z.string()).default([]),
    faq: z.array(faqItem).min(3).max(5),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: base.extend({
    type: z.literal('guide'),
    faq: z.array(faqItem).max(8).default([]),
  }),
});

export const collections = { terms, guides };

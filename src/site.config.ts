/**
 * Central site configuration. Every "registry" detail of the project
 * (name, author, URLs, repository) is edited ONLY here.
 */
export const SITE = {
  name: 'Abaco',
  tagline: 'Finance, explained one concept at a time',
  description:
    'Abaco is an independent financial education site: a dictionary of financial terms and practical guides on investing, saving, the economy and taxes, explained clearly.',
  locale: 'en-US',
  lang: 'en',
  ogLocale: 'en_US',
  author: {
    name: 'Lorenzo Bianchi',
    slug: 'lorenzo-bianchi',
  },
  /** Standard byline: never invent authors or reviewers. */
  byline: 'By Lorenzo Bianchi · Abaco Editorial',
  repoUrl: 'https://github.com/lorenzo-bianchi-lab/abaco-finanza',
  issuesUrl: 'https://github.com/lorenzo-bianchi-lab/abaco-finanza/issues',
  /** Editorial contact email: to be defined by the site owner. null = no mailto link. */
  contactEmail: null as string | null,
  /** Year the project started (copyright line). */
  startYear: 2026,
  disclaimer:
    'This content is for educational and informational purposes only and does not constitute financial, legal or tax advice, nor a solicitation to invest.',
} as const;

export type Site = typeof SITE;

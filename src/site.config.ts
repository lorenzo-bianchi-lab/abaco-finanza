/**
 * Central site configuration. Every "registry" detail of the project
 * (name, author, URLs, repository) is edited ONLY here.
 */
export const SITE = {
  name: 'Abacists',
  tagline: 'Finance, explained one concept at a time',
  description:
    'Abacists is an independent financial education site: a dictionary of financial terms and practical guides on investing, saving, the economy and taxes, explained clearly.',
  locale: 'en-US',
  lang: 'en',
  ogLocale: 'en_US',
  author: {
    name: 'Lorenzo Bianchi',
    slug: 'lorenzo-bianchi',
  },
  /** Standard byline: never invent authors or reviewers. */
  byline: 'By Lorenzo Bianchi · Abacists Editorial',
  repoUrl: 'https://github.com/lorenzo-bianchi-lab/abaco-finanza',
  issuesUrl: 'https://github.com/lorenzo-bianchi-lab/abaco-finanza/issues',
  /**
   * Editorial contact email. The owner chose GitHub issues as the only contact channel
   * (December 3, 2026). To publish an address, set it here together with `emailProviders`:
   * the contact page and the privacy policy pick both up (see docs/DEPLOY.md).
   */
  contactEmail: null as string | null,
  /** Services that receive and store the emails, named and linked in the privacy policy (e.g. a forwarding service and a mailbox provider). */
  emailProviders: [] as { name: string; privacyUrl: string }[],
  /** Hosting provider, from the HOSTING build variable (deploy.config.mjs). */
  hosting: __ABACO_HOSTING__,
  /** Licenses chosen by the owner on December 3, 2026. */
  license: {
    content: {
      name: 'Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)',
      short: 'CC BY-NC-SA 4.0',
      url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    },
    code: {
      name: 'MIT License',
      short: 'MIT',
      url: 'https://github.com/lorenzo-bianchi-lab/abaco-finanza/blob/main/LICENSE',
    },
  },
  /** Year the project started (copyright line). */
  startYear: 2026,
  disclaimer:
    'This content is for educational and informational purposes only and does not constitute financial, legal or tax advice, nor a solicitation to invest.',
} as const;

export type Site = typeof SITE;

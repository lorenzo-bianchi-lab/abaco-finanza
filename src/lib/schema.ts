/**
 * JSON-LD structured data generators (schema.org).
 */
import { SITE } from '@/site.config';
import { absoluteUrl, authorPath } from './url';

export interface Crumb {
  name: string;
  path: string;
}

type Site = URL | undefined;

export function organizationLd(site: Site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': absoluteUrl('/', site) + '#organization',
    name: SITE.name,
    url: absoluteUrl('/', site),
    logo: absoluteUrl('/apple-touch-icon.png', site),
    description: SITE.description,
    founder: { '@id': absoluteUrl(authorPath(SITE.author.slug), site) + '#person' },
  };
}

export function websiteLd(site: Site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/', site) + '#website',
    name: SITE.name,
    url: absoluteUrl('/', site),
    inLanguage: SITE.locale,
    publisher: { '@id': absoluteUrl('/', site) + '#organization' },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: absoluteUrl('/search/', site) + '?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function personLd(site: Site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': absoluteUrl(authorPath(SITE.author.slug), site) + '#person',
    name: SITE.author.name,
    url: absoluteUrl(authorPath(SITE.author.slug), site),
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Bocconi University' },
      { '@type': 'CollegeOrUniversity', name: 'ESCP Business School' },
    ],
  };
}

export function breadcrumbLd(crumbs: Crumb[], site: Site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path, site),
    })),
  };
}

interface ArticleInput {
  title: string;
  description: string;
  path: string;
  publishedAt: Date;
  updatedAt?: Date;
  section: string;
  keywords: string[];
  wordCount: number;
}

export function articleLd(a: ArticleInput, site: Site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    url: absoluteUrl(a.path, site),
    mainEntityOfPage: absoluteUrl(a.path, site),
    datePublished: a.publishedAt.toISOString(),
    dateModified: (a.updatedAt ?? a.publishedAt).toISOString(),
    inLanguage: SITE.locale,
    articleSection: a.section,
    keywords: a.keywords.join(', '),
    wordCount: a.wordCount,
    image: absoluteUrl('/og-default.png', site),
    isAccessibleForFree: true,
    author: { '@type': 'Person', name: SITE.author.name, url: absoluteUrl(authorPath(SITE.author.slug), site) },
    publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: absoluteUrl('/apple-touch-icon.png', site) } },
  };
}

export function definedTermLd(t: { name: string; description: string; path: string; aka: string[] }, site: Site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: t.name,
    description: t.description,
    url: absoluteUrl(t.path, site),
    ...(t.aka.length ? { alternateName: t.aka } : {}),
    inDefinedTermSet: {
      '@type': 'DefinedTermSet',
      name: `${SITE.name} Financial Dictionary`,
      url: absoluteUrl('/dictionary/', site),
    },
  };
}

export function faqLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

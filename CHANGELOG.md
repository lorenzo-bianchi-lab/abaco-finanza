# Changelog

All notable changes to the project. Format inspired by
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/).

## [0.1.0] — 2026-11-28 · Phase 0: foundation

### Added
- Astro 7 project with TypeScript, Tailwind CSS 4, MDX (Sätteri Markdown engine) and
  content collections with a zod schema for `terms` and `guides`.
- "Abaco" brand: original name, logo and favicon, "Bordeaux & Brass" palette (3 options
  in `docs/BRAND.md`), self-hosted Inter and Source Serif 4 fonts.
- Page anatomy of a large finance-reference portal: two-tier sticky header with topic
  dropdowns, lead illustrations, Key Takeaways, Pros and Cons, callouts (definition,
  example, important, tip, warning), KaTeX formulas, FAQ accordion, The Bottom Line,
  collapsible Article Sources, Related Terms, Related Articles, sticky table of contents.
- Pages: home (top stories, Term of the Day, latest, topics), 8 topic pages with
  pagination and topic sections, A–Z dictionary with letter pages and synonym
  cross-references, guides index, author page, Pagefind search, About, Editorial
  Guidelines, Contact, Newsletter, Privacy Policy, Cookie Policy, Terms of Use,
  Financial Disclaimer, Accessibility Statement, HTML site map, 404.
- SEO: sitemap, RSS feed, robots.txt, canonical URLs, Open Graph, JSON-LD (WebSite,
  Organization, Person, Article, DefinedTerm, BreadcrumbList, FAQPage).
- 100-item editorial plan (`src/data/content-plan.json` → `docs/CONTENT_PLAN.md`).
- 10 pilot articles in English (6 terms, 4 guides) with 206 verified numeric checks.
- Quality scripts: numeric examples, content structure, sources, internal links,
  WCAG contrast; brand asset generation.
- Automatic deployment to GitHub Pages with CI checks.
- Documentation: CLAUDE.md, README, BRAND, STYLE_GUIDE, ROADMAP, CREDITS, phase report.

### Changed
- Site language switched from Italian to American English, and the visual style moved
  much closer to the conventions of large finance-reference portals (decision of
  November 28, 2026). URLs, taxonomy, content and documentation were translated.

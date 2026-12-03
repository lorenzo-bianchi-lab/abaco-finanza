# Changelog

All notable changes to the project. Format inspired by
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/).

## [0.4.0] — 2026-12-03 · Phase 1 close: launch readiness

### Added
- 15 new articles (9 terms, 6 guides), completing the high-priority items of the
  editorial plan: volatility, market capitalization, expense ratio, MiCA, yield spread,
  Euribor, deposit insurance, supplementary pension, IRPEF; guides on risk and return,
  choosing an ETF, how inflation is measured, choosing a bank account, how investments
  are taxed in Italy and the 730 tax return. 61 articles in total; 74 new primary sources
  and 265 new example checks.
- Licenses: `LICENSE` (MIT, code) and `LICENSE-CONTENT.md` (CC BY-NC-SA 4.0, texts),
  shown in the footer, terms of use, About page and README.
- `emmi-benchmarks.eu` (Euribor administrator) allowed as a source domain.
- 15 lead photos for the new articles (Unsplash License), approved by the owner before
  download; all 61 articles now have a photo.

### Changed
- Privacy policy, terms of use, disclaimer, cookie policy, accessibility statement,
  contact and author pages completed: no placeholders or draft banners remain. Contact
  goes through the public GitHub issue tracker only.
- Metric-matched fallback fonts remove the layout shift while web fonts load (CLS on the
  Volatility page from 0.224 to 0.001).
- Marginal Tax Rate: note on the Law 207/2024 credit taper; ECB guide: Euribor note
  settled.

## [0.3.0] — 2026-12-02 · Phase 1: content expansion and calculators

### Added
- 36 new articles (30 dictionary terms, 6 guides) across all eight categories, chosen from
  the editorial plan's high-priority items: stock, dividend, mutual fund, rate of return,
  asset allocation, emergency fund, mortgage, APR, TFR, GDP, interest rate, recession,
  public debt, current account, IBAN, stock exchange, stock market index, leverage,
  bid-ask spread, blockchain, bitcoin, stablecoin, marginal tax rate, capital gains tax,
  withholding tax, tax deduction, balance sheet, income statement, EBITDA, return on
  equity; guides on starting to invest, household budgets, fixed vs. variable mortgages,
  how the stock market works, online scams and crypto risks. 161 primary sources; every
  derived number verified by script (891 checks in total).
- 36 lead photos for the new articles, freely licensed (Unsplash License) and
  downloaded after the owner approved the proposed set; credited in each caption,
  registered in `src/data/photos.ts` and listed in `docs/CREDITS.md`.
- Six in-browser calculators under `/tools/` (compound interest, mortgage, savings goal,
  inflation, investment return, emergency fund), with formulas, worked examples and
  assumptions; nothing typed is sent or stored. Linked from the header ("Calculators"),
  mobile menu, footer, home page, site map and the right rail of related articles.
- Check scripts accept slugs to check a subset of articles; more official domains are
  allowed as sources (IRS, NBER, CEPR, Euronext, ISO, SWIFT, EPC, Italian Finance
  Department and Parliament, FSB, IOSCO, the Bitcoin white paper on bitcoin.org).

### Changed
- The editorial plan labels published items by phase (Phase 0 pilot / Phase 1).

## [0.2.0] — 2026-12-02 · Phase 0: visual alignment with the reference

### Changed
- Owner decision: the visual design now replicates the reference finance portal.
  Fonts switched to Source Sans Pro (body) and Cabin semi-bold (headings), both OFL;
  palette switched to near-black text, blue links (#0758A7), dark-blue buttons
  (#333E8B), navy footer (#323A56), light grays and coral corner rules.
- Header: brand bar with search icon, Newsletters link and DICTIONARY button; uppercase
  topic bar with dropdowns; "Top Stories" strip.
- Articles: three-column layout (table of contents, 596 px text column, right rail),
  48 px headline with dek, uppercase byline, "Abaco / Illustration" caption, Key
  Takeaways and callouts with coral corner brackets, topic chips at the end.
- Brand assets regenerated in the new palette; contrast checks updated (29/29 pass).
- Lead and card images: 10 freely licensed Unsplash photos (downloaded with the owner's
  approval, credited in captions and `docs/CREDITS.md`), optimized to AVIF/WebP.

### Unchanged by design
- Name, logo, texts and images remain original; no text, photo or illustration from the
  reference site is used.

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

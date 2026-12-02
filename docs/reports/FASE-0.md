# Phase 0 Report — Project Foundation

- **Project:** Abaco — financial education site (dictionary + guides)
- **Author:** Lorenzo Bianchi · **Repository:** https://github.com/lorenzo-bianchi-lab/abaco-finanza
- **Site:** https://lorenzo-bianchi-lab.github.io/abaco-finanza/
- **Phase closed on:** November 28, 2026 · **Version:** 0.1.0

## 1. Summary

Phase 0 delivers a complete, deployable static site with an original brand, the page
anatomy of a large finance-reference portal, every required institutional and legal page,
a 100-item editorial plan and 10 pilot articles that set the style for future content.
Every check requested by the brief passes (build, internal links, responsive layout,
Lighthouse ≥ 90).

**Important change during the phase.** The brief asked for an Italian site. Midway through
the phase the project owner asked for **everything in English** and for a visual style
**much closer to the reference site**. The site, URLs, taxonomy, 10 pilot articles,
editorial plan and documentation were therefore converted to American English, and the
layout was redesigned (see §3.2). The Italian drafts were discarded; the git history shows
both stages.

## 2. What was done

### Technical base
- Astro 7.4 (static output), TypeScript (strict), Tailwind CSS 4, MDX, content
  collections `terms` and `guides` with a zod schema (`src/content.config.ts`).
- Pagefind static search (in-browser, no external calls), KaTeX formulas rendered at build
  time with a MathML version for screen readers.
- SEO: XML sitemap, RSS feed, robots.txt, canonical URLs, Open Graph/Twitter cards, JSON-LD
  (WebSite + SearchAction, Organization, Person, Article, DefinedTerm, DefinedTermSet,
  BreadcrumbList, FAQPage).
- GitHub Actions workflow (`.github/workflows/deploy.yml`): editorial checks → build →
  link check → GitHub Pages deployment.
- No trackers, analytics, cookies or third-party requests: fonts are self-hosted.

### Design system
- Brand "Abaco" with original logo (stylized abacus) and favicon; three palettes evaluated
  in `docs/BRAND.md`, "Bordeaux & Brass" chosen.
- Components: two-tier sticky header with per-topic dropdowns, mobile menu, breadcrumb,
  multi-column footer, ArticleHeader (headline, byline, date, reading time), lead
  illustration (generated SVG), KeyTakeaways, TableOfContents (sticky on desktop,
  collapsible on mobile), Callout (definition / example / important / tip / warning),
  Formula, ProsCons, FAQ (accordion), BottomLine ("The Bottom Line"), Sources ("Article
  Sources", collapsible), RelatedTerms, Related Articles cards, Disclaimer, NewsletterBox
  (UI only), Pagination, A–Z letter navigation.

### Pages (55 generated)
Home (top stories, Term of the Day, latest, topics, editorial standards, newsletter) · 8
topic pages with pagination and per-topic sections · A–Z dictionary with letter pages,
synonym cross-references and planned entries · all guides · term and guide templates ·
author page · search · About · Editorial Guidelines (process, AI use with author review,
sourcing, corrections, independence) · Contact (no forms) · Newsletter ("coming soon") ·
Privacy Policy · Cookie Policy · Terms of Use · Financial Disclaimer · Accessibility
Statement · HTML site map · 404.

### Content
- `docs/CONTENT_PLAN.md`: 100 items (65 terms + 35 guides) across 8 categories, generated
  from `src/data/content-plan.json`, with priority and status.
- 10 pilot articles (all `publishedAt: 2026-11-28`):

| Article | Type | Words | Sources | Numeric checks | Fact-check |
|---|---|---:|---:|---:|---|
| Price-to-Earnings (P/E) Ratio | term | 1,401 | 5 | 16 | done |
| Exchange-Traded Fund (ETF) | term | 1,482 | 5 | 13 | done |
| Bond | term | 1,487 | 5 | 16 | done |
| Inflation | term | 1,473 | 5 | 12 | done |
| Compound Interest | term | 1,442 | 5 | 39 | done |
| Diversification | term | 1,478 | 4 | 17 | done |
| Stocks vs. Bonds: What's the Difference? | guide | 2,403 | 5 | 19 | done |
| How to Read Financial Statements | guide | 2,475 | 5 | 31 | done |
| How ECB Monetary Policy Works | guide | 2,443 | 6 | 23 | done (time-sensitive) |
| How Pension Funds Work in Italy | guide | 2,485 | 6 | 22 | **open** |

Totals: 208 numeric checks, all passing; 51 primary sources.

### Documentation
`CLAUDE.md` (project rules), `README.md`, `docs/BRAND.md`, `docs/STYLE_GUIDE.md`,
`docs/ROADMAP.md`, `docs/CREDITS.md`, `docs/CONTENT_PLAN.md`, `CHANGELOG.md`, this report.

## 3. Decisions and rationale

### 3.1 Project data
- **NOME_SITO = Abaco**, **AUTORE = Lorenzo Bianchi**, public repository
  `lorenzo-bianchi-lab/abaco-finanza` (chosen by the owner at the start of the phase).
  The name refers to the abacus and the Italian abacus schools; it avoids "-pedia" or
  "invest-" to prevent any confusion with the reference site.
- Commits use the GitHub no-reply address of the owner's account.

### 3.2 "Closer to the reference" without copying it
The owner asked for a style much more similar to Investopedia. We applied this to
**structure and conventions** that are generic to the genre: two-tier header with topic
dropdowns, bold sans-serif headlines, topic trail above the headline, lead image, Key
Takeaways box, Pros and Cons columns, The Bottom Line, collapsible sources, Related Terms,
Term of the Day, "Terms Beginning With A". We did **not** copy anything protected or
distinctive: no name, logo, palette, icons, illustrations, slogans or text. Investopedia
pages were never opened during the work. Headings such as "Key Takeaways" or "The Bottom
Line" are common editorial phrases; they can be renamed easily if the supervisor prefers.

### 3.3 Technical choices
- **Astro 7 + Sätteri.** Astro 7's default Markdown engine is Sätteri: internal links in
  content are written from the root and a small hast plugin adds the `/abaco-finanza`
  base path.
- **`compressHTML: true`.** Astro 7 applies JSX whitespace rules by default, which removed
  spaces between text and links starting on a new line; lossless HTML compression
  restores normal behavior.
- **Self-hosted fonts** (Fontsource) instead of the Google Fonts CDN: same free fonts, no
  third-party request from the visitor's browser (GDPR-friendlier, faster).
- **Schema additions** beyond the brief: `bottomLine` (The Bottom Line text), `aka`
  (synonyms for the dictionary), `featured`, `factCheckNotes` (internal notes) and
  `language` on sources. FAQs, The Bottom Line and sources live in the frontmatter so the
  template controls the order of the closing sections.
- **Term of the Day** is chosen at build time and refreshed in the browser from the local
  date, so it changes daily without rebuilding.
- **Planned content is visible** (marked "coming soon") in the dictionary and on topic
  pages: the site does not look empty and the plan is transparent. Letter pages that
  contain only planned terms are `noindex`.
- **Lead and card images** are geometric SVG illustrations generated from the slug and
  tinted by topic: no stock photos, nothing to license.

### 3.4 Categories (adapted)
The 8 categories of the brief were kept, renamed in English: Investing, Personal Finance,
Economy, Markets & Trading (`/markets/`), Banking & Payments (`/banking/`), Crypto, Taxes,
Corporate Finance. Each has 3-5 topics (subcategories) used by the dropdowns and the
category pages.

### 3.5 Sources
The rule "do not open other sites" was read as applying to editorial and educational
sites. Institutional primary sources (ECB, Bank of Italy, Consob, ESMA, Eurostat, Istat,
MEF, Investor.gov, FINRA, IFRS Foundation, Normattiva, Agenzia delle Entrate, COVIP) were
consulted **only to verify** facts and URLs, as required by "if you cannot verify a source,
do not cite it". English versions were preferred; Italian-only pages are labeled "(In
Italian.)". Every URL was checked (`npm run check:sources`): 49 respond 200; 2 COVIP pages
block automated clients (HTTP 403) and were verified manually in a browser.

## 4. Verification

| Check | Result |
|---|---|
| `npm run build` (Astro + Pagefind) | ✓ 55 pages, 10 pages indexed for search |
| `astro check` (TypeScript) | ✓ 0 errors, 0 warnings |
| Internal links and anchors (`npm run check:links`) | ✓ 6,846 links, 0 problems |
| Numeric examples (`node scripts/verify-examples.mjs`) | ✓ 208/208 |
| Content structure and lengths (`content-stats --strict`) | ✓ 10/10 |
| WCAG contrast of the palette (`npm run check:contrast`) | ✓ 31/31 pairs |
| Sources (`npm run check:sources`) | ✓ 49 · ⚠ 2 manual (COVIP anti-bot) |
| Responsive 375 / 768 / 1280 px | ✓ 36 pages × 3 widths: no horizontal overflow, exactly one H1 per page; visual check of home, topic page, article, mobile menu and dropdowns |

**Lighthouse 13.6** (mobile profile with throttling, production build served locally):

| Page | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Home | 100 | 100 | 100 | 100 |
| Guide: Stocks vs. Bonds | 100 | 100 | 100 | 100 |
| Term: P/E Ratio | 95 | 100 | 100 | 100 |

## 5. Content with `needsFactCheck`

**How Pension Funds Work in Italy** (`needsFactCheck: true`; the page shows a "Fact check in
progress" notice):
1. **€5,300 deduction cap.** Law 199/2025 states "from tax year 2026", but another
   paragraph applies the changes from July 1, 2026. No Agenzia delle Entrate or COVIP
   guidance was found, and the cited COVIP tax FAQ still shows €5,164.57.
2. **COVIP operating instructions** (June 2026) and the updated COVIP guide (PDF of
   November 17, 2026) could not be read: the treatment of job changers without a previous
   fund and the default "residual" fund remain to be confirmed.
3. **Transfers after October 31, 2026:** the change on employer contributions following a
   transfer is reported literally; its practical effect should be confirmed with COVIP.
4. **New consolidated income tax code from January 1, 2027** (Legislative Decree 117/2026):
   the pension tax rules must be re-checked before that date.

**Time-sensitive but verified:** "How ECB Monetary Policy Works" reports the key ECB rates
as of November 2026 (deposit facility 2.50% since September 16, 2026, verified on the
ECB's key rates table) and €STR on November 26, 2026. They must be refreshed after the
December 16-17, 2026 meeting.

## 6. What is missing or limited

- **Legal pages are drafts** with `[TO BE COMPLETED]` fields (data controller, address,
  privacy email, legal bases, retention, extra-EU transfers, governing law). They must be
  reviewed by a qualified professional.
- **Contact email** not defined: the Contact page points to GitHub issues for now.
- **License** for texts and code not chosen (all rights reserved for now).
- **Author review.** The pilot articles were drafted with AI assistance under the rules in
  `CLAUDE.md`; per the editorial guidelines they still need the author's own review.
- **ETF taxation** is deliberately not covered in the ETF entry (could not be verified in
  time on primary sources); it belongs in the planned Italian investment-tax guide.
- **robots.txt** is served under `/abaco-finanza/`, where crawlers do not read it; it
  becomes effective with a dedicated domain (sitemap is also linked from every page).
- No chart palette or chart component yet; one default Open Graph image for all pages.
- Accessibility has not been tested with users of assistive technologies.

## 7. Open questions for the project supervisor

1. **Audience.** The site is now in English with a European/Italian angle (euro examples,
   ECB, Italian pension system). Should the plan stay Europe-focused (expats,
   international students) or move toward fully international topics?
2. **Similarity to the reference.** Is the current balance right (same genre conventions,
   fully original brand and text), or should any section label be renamed to be more
   distinctive?
3. **Owner data** for the legal pages and the contact email address.
4. **License** for texts (e.g. CC BY-NC 4.0) and code (e.g. MIT)?
5. **AI disclosure.** Is the wording in the Editorial Guidelines adequate for the
   university's requirements?
6. **Dedicated domain** for Phase 1 or later?
7. **Pension guide.** Publish with the fact-check notice, or hold it as a draft until the
   COVIP instructions are confirmed?
8. **Name check.** "Abaco" is a common word used by several companies; a trademark search
   is advisable before any use beyond the university project.

## 8. Addendum — December 2, 2026: visual alignment with the reference

After the phase was closed, the project owner asked for the site to look **the same as
the reference portal** (colors, fonts, layout), keeping only the name/logo distinct.

**Done (owner's decision, recorded in `CLAUDE.md` and `docs/BRAND.md`):**
- Colors, fonts and metrics were **measured** from the reference's computed styles in a
  browser (no files, texts or images were downloaded or copied): Source Sans Pro for body
  text, Cabin semi-bold for headings (both free OFL fonts, self-hosted), near-black text,
  blue links `#0758A7`, dark-blue buttons `#333E8B`, navy footer `#323A56`, coral corner
  rules on Key Takeaways and callouts.
- Header with uppercase topic bar and "Top Stories" strip; three-column article layout
  (table of contents, 596 px text column, right rail); 48 px headline with dek; uppercase
  byline; topic chips.
- Checks after the change: build ✓, 7,097 internal links ✓, content structure 10/10 ✓,
  `astro check` 0 errors ✓, contrast 29/29 ✓, responsive 20 pages × 3 widths with no
  overflow and one H1 per page ✓.

**Not done, by design:**
- **Texts:** the owner suggested rewriting the reference's articles "similar but not
  identical". That would be a derivative work of copyrighted texts, so articles continue
  to be written from scratch on chosen topics, without reading the reference's article on
  the same topic.
- **Photos and illustrations:** the reference's images are copyrighted (photo agencies,
  illustrators) and are not used. Instead, with the owner's approval, 10 photos under the
  Unsplash License were downloaded (2.4 MB in total) and used as lead and card images,
  each credited in its caption and listed in `docs/CREDITS.md`.

**Open question for the supervisor:** the owner's decision makes the site's look very
close to an existing commercial brand. Even with a different name and logo, an identical
trade dress can raise unfair-competition concerns (Italian Civil Code art. 2598) if the
site is ever used outside the university context. A confirmation from the supervisor is
advisable.

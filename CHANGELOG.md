# Changelog

All notable changes to the project. Format inspired by
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/).

## [0.7.1] — 2026-12-05 · Live on abacists.com

### Changed
- The site is live at **https://abacists.com** (and `www.abacists.com`) on Cloudflare Pages,
  in the Cloudflare account that owns the domain. Canonical URLs, sitemap, RSS and
  `robots.txt` now use the domain root.
- The old GitHub Pages address only redirects: every page sends readers to the same path on
  abacists.com (repository variable `NEW_SITE_URL`).

## [0.7.0] — 2026-12-04 · Renamed to Abacists

### Changed
- The site is renamed **Abacists** (owner decision: abaco.com was not available; the
  domain will be `abacists.com`). An abacist is someone skilled at calculating with an
  abacus, so the abacus mark in the logo stays; the wordmark, the byline ("Abacists
  Editorial"), every page, the social image and the documentation use the new name. The
  GitHub repository keeps its name. Historical reports and changelog entries keep the old
  name.

## [0.6.0] — 2026-12-04 · Ready for Cloudflare Pages and a custom domain

### Added
- `deploy.config.mjs`: the site address, base path and host come from the `SITE_URL`,
  `SITE_BASE` and `HOSTING` environment variables; with none set, the build targets
  GitHub Pages as before.
- Cloudflare Pages support: `public/_headers` (security and cache headers),
  `public/_redirects` (`/newsletter/` → `/follow/`), and hosting-specific paragraphs in the
  privacy and cookie policies (verified against Cloudflare's privacy policy, customer DPA
  and cookie list).
- `scripts/redirect-site.mjs` and a workflow step: when the repository variable
  `NEW_SITE_URL` is set, the GitHub Pages address turns into redirects to the new domain
  (page by page, with the RSS feed kept).
- Optional contact email: setting `contactEmail` and `emailProviders` in
  `src/site.config.ts` updates the contact page and the privacy policy.
- `docs/DEPLOY.md`: step-by-step guide for the move, the domain and the email.

## [0.5.0] — 2026-12-04 · Phase 2: the full editorial plan

### Added
- 39 new articles (20 terms, 19 guides) that complete the 100-item editorial plan:
  BTP, duration, credit rating, dollar-cost averaging, amortization schedule, rule of 72,
  deflation, stagflation, quantitative easing, ECB key interest rates, limit order, short
  selling, option, futures, bank transfer, digital euro, stamp duty, cash flow statement,
  net present value, WACC; guides on diversified portfolios, Italian government bonds,
  mutual funds vs. ETFs, TFR vs. pension fund, managing debt, the BTP-Bund spread, the
  business cycle, Italy's public debt, stock order types, derivatives risks, fundamental
  vs. technical analysis, SEPA and instant transfers, banking complaints in Italy,
  stablecoins, MiCA for users, deductions vs. credits, administered vs. declarative tax
  regimes, key financial ratios and company valuation. 100 articles in total; 182 new
  source citations (164 distinct primary-source URLs) and 929 new example checks.
- 39 lead photos (Unsplash License), approved by the owner before download; all 100
  articles have a photo.
- "Follow Abaco" page (`/follow/`) and a follow box that points readers to the RSS feed.
- Author-review tracking: optional `reviewedAt` field, shown under the byline ("Reviewed by
  the author" or "Author review pending"); `docs/REVIEW_CHECKLIST.md` and
  `npm run review-status` (generates `docs/REVIEW_STATUS.md`).

### Changed
- The newsletter preview and `/newsletter/` page are removed (owner decision): the site has
  no form at all, and the header, footer, site map and privacy policy point to the RSS feed.
- Editorial guidelines: the review step describes the process as it is, with the pending
  label until the author's review.
- Fact-checks closed on Supplementary Pension, Tax Deduction, TFR and the pension funds
  guide (€5,300 deduction cap for the whole of tax year 2026; the 2027 consolidated code
  carries the rules over; INPS Treasury Fund thresholds for 2026–2032). APR and the 730
  guide keep one dated note each, waiting for documents not yet published.
- Capital Gains Tax: the weighted-average-cost rule applies to the administered regime;
  the declarative regime treats the latest purchases as sold first.
- `check-sources` treats HTTP 429 (rate limit) like 401/403: a warning to verify manually.
- Dictionary: no "0 coming soon" counter once every planned term is published.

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

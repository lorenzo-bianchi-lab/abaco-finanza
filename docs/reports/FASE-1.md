# Phase 1 Report — Content Expansion, Calculators and Launch Readiness

**Date:** December 2, 2026, closed on December 3, 2026 (section 9) · **Versions:** 0.3.0,
0.4.0 · **Site:**
https://lorenzo-bianchi-lab.github.io/abaco-finanza/

## 1. Summary

The owner asked for at least 30 new articles, chosen by the project and spread across
topics so that the site reads as a coherent whole, plus pages with useful tools. Phase 1
delivers:

- **36 new articles** (30 dictionary terms, 6 guides; about 55,800 words), covering all
  eight categories. The site now has **46 articles**; every category has at least four.
- **Six in-browser calculators** under `/tools/`, each with formula, worked example and
  assumptions, linked from the navigation and from related articles.
- **36 lead photos**, one per new article, freely licensed (Unsplash License) and
  downloaded only after the owner approved the proposed set.
- Unchanged rules: every text is original, every source is a primary institution, every
  derived number is verified by script, time-sensitive figures are dated, and unverified
  points are flagged with `needsFactCheck`.

The owner asked for articles "copied" from the reference site. As in Phase 0, the
**topics** follow the conventions of a finance reference (they come from our own
editorial plan, which already covered the classic dictionary entries), but the **texts**
were written from scratch without reading the reference's articles: copying or
paraphrasing them would be a derivative work (see `CLAUDE.md`).

## 2. What Was Done

### 2.1 Articles

Topics were taken from `src/data/content-plan.json`, favoring high-priority items and
categories that were still empty (Markets, Banking, Crypto and Taxes had no articles).

| Title | Type | Category | URL | Words | Sources | Fact-check |
|---|---|---|---|---:|---:|---|
| How to Start Investing: A Beginner's Guide | Guide | Investing | `/investing/how-to-start-investing/` | 2,236 | 5 | — |
| Asset Allocation | Term | Investing | `/terms/asset-allocation/` | 1,418 | 5 | — |
| Dividend | Term | Investing | `/terms/dividend/` | 1,477 | 4 | — |
| Mutual Fund | Term | Investing | `/terms/mutual-fund/` | 1,478 | 5 | — |
| Rate of Return | Term | Investing | `/terms/rate-of-return/` | 1,232 | 3 | — |
| Stock | Term | Investing | `/terms/stock/` | 1,320 | 2 | — |
| Fixed-Rate vs. Variable-Rate Mortgages | Guide | Personal Finance | `/personal-finance/fixed-vs-variable-mortgage/` | 1,821 | 5 | — |
| How to Make a Household Budget | Guide | Personal Finance | `/personal-finance/household-budget/` | 1,950 | 3 | — |
| Emergency Fund | Term | Personal Finance | `/terms/emergency-fund/` | 1,436 | 4 | — |
| Mortgage | Term | Personal Finance | `/terms/mortgage/` | 1,493 | 5 | — |
| TFR (Italian Severance Pay) | Term | Personal Finance | `/terms/tfr/` | 1,483 | 5 | Open |
| Gross Domestic Product (GDP) | Term | Economy | `/terms/gdp/` | 1,491 | 4 | — |
| Interest Rate | Term | Economy | `/terms/interest-rate/` | 1,489 | 4 | — |
| Public Debt | Term | Economy | `/terms/public-debt/` | 1,483 | 4 | — |
| Recession | Term | Economy | `/terms/recession/` | 1,459 | 5 | — |
| How the Stock Market Works | Guide | Markets & Trading | `/markets/how-the-stock-market-works/` | 2,368 | 5 | — |
| Bid-Ask Spread | Term | Markets & Trading | `/terms/bid-ask-spread/` | 1,376 | 4 | — |
| Leverage | Term | Markets & Trading | `/terms/leverage/` | 1,467 | 4 | — |
| Stock Exchange | Term | Markets & Trading | `/terms/stock-exchange/` | 1,474 | 5 | — |
| Stock Market Index | Term | Markets & Trading | `/terms/stock-market-index/` | 1,471 | 3 | — |
| Online Financial Scams: How to Spot Them | Guide | Banking & Payments | `/banking/online-financial-scams/` | 2,471 | 5 | — |
| Annual Percentage Rate (APR) | Term | Banking & Payments | `/terms/apr/` | 1,484 | 5 | Open |
| Current Account | Term | Banking & Payments | `/terms/current-account/` | 1,483 | 4 | — |
| IBAN (International Bank Account Number) | Term | Banking & Payments | `/terms/iban/` | 1,468 | 5 | — |
| Cryptocurrencies: What They Are and Their Risks | Guide | Crypto | `/crypto/cryptocurrency-risks/` | 2,242 | 5 | — |
| Bitcoin | Term | Crypto | `/terms/bitcoin/` | 1,480 | 5 | — |
| Blockchain | Term | Crypto | `/terms/blockchain/` | 1,481 | 5 | — |
| Stablecoin | Term | Crypto | `/terms/stablecoin/` | 1,273 | 5 | — |
| Capital Gains Tax | Term | Taxes | `/terms/capital-gains-tax/` | 1,483 | 5 | — |
| Marginal Tax Rate | Term | Taxes | `/terms/marginal-tax-rate/` | 1,464 | 5 | — |
| Tax Deduction | Term | Taxes | `/terms/tax-deduction/` | 1,184 | 5 | Open |
| Withholding Tax | Term | Taxes | `/terms/withholding-tax/` | 1,488 | 5 | — |
| Balance Sheet | Term | Corporate Finance | `/terms/balance-sheet/` | 1,486 | 5 | — |
| EBITDA | Term | Corporate Finance | `/terms/ebitda/` | 1,266 | 5 | — |
| Income Statement | Term | Corporate Finance | `/terms/income-statement/` | 1,308 | 5 | — |
| Return on Equity (ROE) | Term | Corporate Finance | `/terms/return-on-equity/` | 1,322 | 3 | — |

Each article follows the anatomy in `docs/STYLE_GUIDE.md` (definition, Key Takeaways,
mechanism, formula, worked example, advantages and disadvantages, comparison table, FAQs,
The Bottom Line, Article Sources) and links to other published articles and calculators.
Examples use fictional companies (for example Gamma Tools Ltd., used consistently across
the four corporate-finance terms) and state their assumptions.

### 2.2 Calculators

| Calculator | URL | What it computes |
|---|---|---|
| Compound Interest | `/tools/compound-interest-calculator/` | Future value with monthly deposits and a chosen compounding frequency; chart and yearly table |
| Mortgage | `/tools/mortgage-calculator/` | Constant installment (French amortization), loan-to-value, total interest; yearly amortization chart and table |
| Savings Goal | `/tools/savings-goal-calculator/` | Monthly saving needed to reach a target, given current savings and an expected return |
| Inflation | `/tools/inflation-calculator/` | Future cost, purchasing power lost and real return at a user-chosen inflation rate |
| Investment Return | `/tools/investment-return-calculator/` | Total return, CAGR and doubling time (rule of 72 and exact) |
| Emergency Fund | `/tools/emergency-fund-calculator/` | Target from essential expenses, gap and time to close it |

- The math is in `src/lib/calculators.ts` and is checked against values computed
  independently with closed-form formulas (`scripts/examples/tools-calculators.mjs`,
  40 checks). Each page renders the default example at build time, so it is readable
  without JavaScript.
- **Privacy:** calculations run in the browser; nothing is sent, stored or put in the URL.
- **Accessibility:** labeled fields, errors announced with `role="alert"`, results
  summarized to screen readers after typing pauses (not on every keystroke), charts
  duplicated by a data table.
- The navigation gains a "Calculators" item; the home page gains a "Financial
  Calculators" section; articles related to a calculator show a "Try the Calculator" box
  in the right rail.

### 2.3 Tooling

- `verify-examples`, `check-sources` and `content-stats` accept slugs to check a subset.
- Allowed source domains extended with official bodies and primary documents: IRS, NBER,
  CEPR, Euronext, ISO, SWIFT, European Payments Council, Italian Finance Department,
  Senate and Chamber of Deputies, FSB, IOSCO, and bitcoin.org (for the 2008 white paper).
- The editorial plan now labels published items as "Phase 0 pilot" or "Phase 1".

### 2.4 Photos

After the articles were published, the owner approved a proposed set of 36 photos, one
per new article. Process:

- Candidates were searched on Unsplash with the free-license filter; Unsplash+ images
  were excluded. No image comes from the reference site or any other editorial site.
- Each chosen photo's own page was opened to confirm the author and the "free to use
  under the Unsplash License" notice. One candidate tagged as a stock exchange turned out
  to be a church in Dubrovnik and was replaced.
- The owner reviewed the full set (thumbnail, author, source link, alt text) before
  anything was downloaded. Files were saved at 1,600 px width in `src/assets/photos/`
  (8.4 MB in total; Astro serves AVIF/WebP in responsive sizes) and registered in
  `src/data/photos.ts` with an English alt text and the author credit. Every photo is
  listed in `docs/CREDITS.md`.

Points the owner may want to revisit:

- *Stablecoin* uses a generic photo of a smartphone payment, as no free photo shows a
  stablecoin as such.
- *Stock Exchange* (London Stock Exchange Group sign) and *How the Stock Market Works*
  (New York Stock Exchange facade) show the names of real exchanges, as documentary
  photos of the buildings.
- Some photos show recognizable people (Mutual Fund, TFR, Income Statement; very small
  figures in the Rome chamber used for Public Debt). The Unsplash License allows the use,
  but Unsplash does not supply model releases.

## 3. How the Articles Were Produced

The articles were drafted with AI assistance, as disclosed in the editorial guidelines,
by seven parallel writing sessions, one per topic group, under a written brief that
restated the project rules:

- write from scratch;
- do not open the reference site or other editorial sites;
- verify facts only on the allowed institutional domains;
- never cite a page that was not actually read;
- date or flag time-sensitive data;
- verify every derived number by script.

Each batch was then checked centrally: build, links, sources, examples, structure,
cross-article consistency (for example TFR, pension guide and tax deduction agree on the
2026 reform), and spot readings of full articles.

**Author review is still pending.** The editorial guidelines state that every article is
reviewed by the author. That review has not yet happened for the Phase 1 articles (nor
for the Phase 0 pilots) and should be completed before the site is presented as final.

## 4. Verification

| Check | Result |
|---|---|
| `npm run build` (Astro + Pagefind) | ✓ 101 pages, 52 pages indexed for search |
| `astro check` (TypeScript) | ✓ 0 errors, 0 warnings |
| Internal links and anchors (`npm run check:links`) | ✓ 16,454 links, 0 problems |
| Numeric examples (`node scripts/verify-examples.mjs`) | ✓ 891/891 in 47 files |
| Content structure and lengths (`content-stats --strict`) | ✓ 46/46 |
| Sources (`npm run check:sources`) | ✓ 207 · ⚠ 5 bot-protected, read manually (2 CEPR, 1 European Parliament PDF, 2 COVIP) · ✗ 0 |
| Responsive 375 / 768 / 1280 px | ✓ 49 pages × 3 widths (all new articles and calculators plus home, topic pages, dictionary, site map): no horizontal overflow, exactly one H1 |
| Photos (after approval) | ✓ 36 JPEG files, 1,600 px wide, all landscape; each article page shows its photo, alt text and credit; build, links (16,728) and responsive check (46 pages × 3 widths) re-run with no problems |
| Calculators in the browser | ✓ inputs, live results, charts, tables, reset, invalid input, edge cases (0% rate, goal already met, losses, down payment ≥ price) |
| Chart colors (WCAG 1.4.11) | ✓ `#333e8b` 9.5:1, `#b8401f` 5.5:1 on white |

**Lighthouse 13.6** (mobile profile with throttling, production build served locally):

| Page | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Home | 99 | 100 | 100 | 100 |
| Mortgage Calculator | 99 | 100 | 100 | 100 |
| Term: Mortgage | 95 | 100 | 100 | 100 |
| Term: Bitcoin | 100 | 100 | 100 | 100 |
| Guide: Online Financial Scams | 100 | 100 | 100 | 100 |

Re-run after the photos were added: Home 99/100/100/100 (LCP 2.1 s), Term: Mortgage
99/100/100/100 (LCP 2.3 s), Guide: How the Stock Market Works 99/100/100/100 (LCP 2.3 s);
cumulative layout shift at most 0.034.

## 5. Content With `needsFactCheck`

The three pages below show the "Fact check in progress" notice. Their notes are in the
frontmatter (`factCheckNotes`).

**TFR (Italian Severance Pay)**
- Taxation of the payout (TUIR art. 19) may move into the new consolidated income tax
  code (Legislative Decree 117/2026) from January 1, 2027: check that the mechanism is
  unchanged.
- The 1.5% floor on revaluation when prices fall and the 50-employee INPS Treasury Fund
  threshold rest on INPS Circular 1/2018 only; the underlying statute was not read.

**Annual Percentage Rate (APR)**
- The application date of the new Consumer Credit Directive (EU) 2023/2225, as
  transposed by Legislative Decree 212/2025, and its transitional rules were not found in
  the text consulted; the article gives no dates.
- The EU APRC formula was described without reading the directive's annex (EUR-Lex
  refused automated access).
- The U.S. APY definition is not backed by a Regulation DD source.

**Tax Deduction** (same open point as the pension-funds guide)
- Law 199/2025 raises the pension-contribution deduction cap to €5,300 "from tax year
  2026", but another paragraph applies the change from July 1, 2026: confirm with
  Agenzia delle Entrate or COVIP guidance.
- Check whether Legislative Decree 117/2026 carries over deductions, the 19% credit and
  the pension cap from 2027.

## 6. Dated Figures to Refresh

| Figure | Article | Next check |
|---|---|---|
| ECB key rates (deposit facility 2.50%, MRO 2.65%, marginal lending 2.90%) and €STR | Interest Rate (also ECB guide) | After the December 16–17, 2026 meeting |
| IRPEF brackets 23% / 33% / 43%, 26% and 12.5% on financial income, withholding rates | Marginal Tax Rate, Capital Gains Tax, Withholding Tax, Tax Deduction | January 2027 (new consolidated income tax code) |
| Euro-area GDP Q3 2026; Italy 2025 GDP | GDP | Next Eurostat/Istat releases |
| Debt-to-GDP 2025 (euro area 87.7%, Italy 136.7%) | Public Debt | Eurostat April 2027 notification |
| CEPR committee statement (September 2026) | Recession | Next committee statement |
| Consob blocked websites (1,878 by November 5, 2026) | Online Financial Scams | Quarterly (a November 27 notice reports 1,898) |
| EU move to T+1 settlement on October 11, 2027 | How the Stock Market Works, Dividend | Before October 2027 |
| Euronext Milan trading hours | How the Stock Market Works | Yearly |
| Basic payment account thresholds (ISEE €11,600; pensioners €18,000) | Current Account | Yearly |
| Bitcoin block subsidy 3.125 BTC | Bitcoin | Next halving (block 1,050,000, about 2028) |

## 7. Gaps and Limits

- **EUR-Lex unreadable by automated tools** (bot challenge): EU regulations and
  directives were verified through Commission, ESMA, ECB, European Parliament and Bank of
  Italy pages and through Italian implementing law instead. The legal texts themselves
  are not cited directly.
- **Statements resting on general knowledge**, without a listed source and low risk:
  - generic one-line descriptions of the Euro Stoxx 50, S&P 500 and MSCI World;
  - that proof of stake uses far less energy than proof of work;
  - that the BIC is generally not needed for SEPA transfers;
  - the IBAN mod-97 algorithm itself (iso.org blocked automated access; the worked
    example is verified by script);
  - investor compensation schemes described in general terms.
- **Sources per article:** "Stock" has only two sources (Investor.gov and Consob), both
  primary.
- **Photos:** added after the owner's approval (section 2.4); the generated
  illustrations remain as a fallback for articles without a photo.
- **Legal pages** remain drafts marked `[TO BE COMPLETED]`.

## 8. Open Questions for the Owner (as of December 2)

*Updated on December 3: questions 3 and 4 are partly answered in section 9.*

1. **Author review:** when can the Phase 0 and Phase 1 articles be reviewed? Until then,
   the "reviewed by the author" statement in the editorial guidelines is not yet true for
   them.
2. **Next batch:** which of the 54 remaining plan items should come first? Nine
   high-priority items are still to write: volatility, yield spread, supplementary
   pension, risk and return, how to choose an ETF, how to choose a bank account, how
   inflation is measured, how investments are taxed in Italy, and the 730 tax return.
3. **Photos to revisit** (section 2.4): keep the generic Stablecoin photo and the
   photos with recognizable people, or replace them?
4. Still open from Phase 0:
   - license for texts and code;
   - contact email;
   - completion of the legal pages.

## 9. Phase 1 Close — December 3, 2026

The owner asked for about 15 more articles, the completion of the site's standard pages
and the preparation of the site for publication.

### 9.1 Owner Decisions

| Topic | Decision |
|---|---|
| Authors | Single byline, "By Lorenzo Bianchi · Abaco Editorial"; no other authors or reviewers |
| Contact channel | The public GitHub issue tracker only; no email address on the site |
| License | Texts under CC BY-NC-SA 4.0, code under the MIT License; name, logo, photos and fonts excluded |

### 9.2 Fifteen New Articles

All nine remaining high-priority items in the editorial plan, plus six medium-priority
terms that published articles already pointed to. Written from scratch by five writers
working in parallel with the Phase 1 brief (no reading of the reference site or other
editorial sites; primary sources only). The site now has **61 articles**.

| Title | Type | Category | URL | Words | Sources | Checks | Fact-check |
|---|---|---|---|---:|---:|---:|---|
| Volatility | Term | Investing | `/terms/volatility/` | 1,490 | 5 | 22 | — |
| Market Capitalization | Term | Investing | `/terms/market-capitalization/` | 1,491 | 5 | 16 | — |
| Expense Ratio | Term | Investing | `/terms/expense-ratio/` | 1,496 | 5 | 23 | — |
| Risk and Return: How They Are Linked | Guide | Investing | `/investing/risk-and-return/` | 2,115 | 5 | 41 | — |
| How to Choose an ETF | Guide | Investing | `/investing/how-to-choose-an-etf/` | 2,437 | 5 | 22 | — |
| Supplementary Pension | Term | Personal Finance | `/terms/supplementary-pension/` | 1,478 | 5 | 15 | Open |
| Yield Spread | Term | Economy | `/terms/yield-spread/` | 1,469 | 5 | 13 | — |
| How Inflation Is Measured in the Euro Area and Italy | Guide | Economy | `/economy/how-inflation-is-measured/` | 2,216 | 5 | 15 | — |
| Euribor | Term | Banking & Payments | `/terms/euribor/` | 1,491 | 5 | 22 | — |
| Deposit Insurance | Term | Banking & Payments | `/terms/deposit-insurance/` | 1,483 | 5 | 11 | — |
| How to Choose a Bank Account | Guide | Banking & Payments | `/banking/choose-a-bank-account/` | 2,430 | 5 | 12 | — |
| MiCA Regulation | Term | Crypto | `/terms/mica-regulation/` | 1,485 | 5 | 7 | — |
| IRPEF (Italian Personal Income Tax) | Term | Taxes | `/terms/irpef/` | 1,484 | 5 | 16 | — |
| How Investments Are Taxed in Italy | Guide | Taxes | `/taxes/investment-taxation-italy/` | 2,272 | 5 | 21 | — |
| Filing Taxes in Italy: The 730 Return Explained | Guide | Taxes | `/taxes/italy-730-tax-return/` | 2,337 | 4 | 9 | Open |

About 27,200 words, 74 sources and 265 example checks. New source domain allowed:
`emmi-benchmarks.eu` (the Euribor administrator).

**Open fact-checks.**
- *Supplementary Pension*: the same open point as Tax Deduction and the pension-funds
  guide. Law 199/2025 gives the €5,300 deduction cap "from tax year 2026" in one paragraph
  and from July 1, 2026 in the next. COVIP's tax sheet (July 2026) gives €5,300 a year,
  while its FAQ still shows €5,164.57.
- *730 Return*: the Agenzia delle Entrate has not yet published the 2027 calendar; the
  guide gives the verified 2026 dates. Procedures follow the 730/2026 instructions and
  must be rechecked once Legislative Decrees 117/2026 and 141/2026 apply from 2027.

**Points for an expert reader.**
- *How to Choose an ETF*: the 26% regime of Law 77/1983 art. 10-ter is described as the
  law's text reads (EU/EEA UCITS and similar supervised funds); practice for EU UCITS not
  registered for sale in Italy may differ.
- *How Inflation Is Measured*: in Istat's October release, the revision table and the
  text disagree on the HICP flash; the guide uses only the NIC example.
- *Euribor*: the panel size is left out because the administrator's pages disagree
  (20 or 19 banks).

**Changes to published articles.**
- *Marginal Tax Rate*: one sentence added on the Law 207/2024 credit that tapers between
  €32,000 and €40,000 (about 12.5 more points on the effective marginal rate in that
  range), with a script check; one example check moved away from the €35,000 threshold.
- *How ECB Monetary Policy Works*: the fact-check note on Euribor is settled by the
  administrator's pages cited in the new Euribor term.

### 9.3 Standard Pages and Licenses

- **Privacy policy, terms of use, disclaimer, cookie policy, accessibility statement,
  contact page and author page** completed: no `[TO BE COMPLETED]` fields and no draft
  banner remain. The privacy policy names the controller, points requests to GitHub
  issues (asking readers not to post personal data), states legal bases and retention,
  and describes GitHub's transfer safeguards as given in its privacy statement (effective
  April 27, 2026): standard contractual clauses and the EU-U.S. Data Privacy Framework.
- **Licenses**: `LICENSE` (MIT, code) and `LICENSE-CONTENT.md` (CC BY-NC-SA 4.0, texts)
  added; the license appears in the footer, the terms of use, the About page and the
  README.
- **About page**: mentions the calculators, the reuse license and the editorial plan; it
  invents nothing (no team, history or audience figures).
- **Author page**: the placeholder is removed; the page states only known facts (Bocconi
  University; master's program at ESCP Business School).
- These texts were written for a non-commercial university project and have **not been
  reviewed by a lawyer**. The governing-law clause (Italian law, with consumers' mandatory
  protections preserved) and the 12-month retention for privacy requests are defaults
  the owner can change.

### 9.4 Publication Readiness

- **Layout shift fixed site-wide**: Lighthouse found a layout shift of 0.224 on the
  Volatility page while the web fonts loaded. Metric-matched fallback faces (Arial scaled
  with `size-adjust` and ascent/descent overrides computed from the font files) bring it
  to 0.001 without changing the final look.
- Indexing: sitemap, canonical URLs, Open Graph and JSON-LD were already in place; the
  search page and empty dictionary letters stay `noindex`.

| Check (December 3) | Result |
|---|---|
| `npm run build` | ✓ 117 pages, 67 indexed for search |
| `astro check` | ✓ 0 errors, 0 warnings |
| Internal links (`npm run check:links`) | ✓ 19,624 links, 0 problems |
| Numeric examples | ✓ 1,157/1,157 in 62 files |
| Content structure (`content-stats --strict`) | ✓ 61/61 |
| Sources (`npm run check:sources`) | ✓ 224 distinct URLs (286 citations) · ⚠ 7 bot-protected, read manually (CEPR, COVIP, European Parliament) · ✗ 0 |
| Responsive 375 / 768 / 1280 px | ✓ 36 pages × 3 widths (new articles, standard pages, topic pages): no overflow, one H1, no placeholder text |

Lighthouse 13.6 (mobile, throttled), after the font fix:

| Page | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Home | 99 | 100 | 100 | 100 |
| Term: Volatility | 100 | 100 | 100 | 100 |
| Term: IRPEF | 100 | 100 | 100 | 100 |
| Term: Mortgage | 99 | 100 | 100 | 100 |
| Guide: How to Choose a Bank Account | 100 | 100 | 100 | 100 |
| Guide: How Investments Are Taxed in Italy | 100 | 100 | 100 | 100 |
| Privacy Policy | 98 | 100 | 100 | 100 |

### 9.5 Before Presenting the Site as Final

1. **Author review.** The editorial guidelines state that "the author reviews and
   approves every article". That review has not happened yet for any of the 61 articles;
   it is the one step that must be done before the site is presented as final.
2. ✅ **Photos for the 15 new articles**: added on December 3 after the owner approved
   the proposed set (Unsplash License, 4.2 MB, credited in each caption and in
   `docs/CREDITS.md`; no recognizable people). All 61 articles now have a lead photo;
   after the photos, the responsive check (23 pages × 3 widths) and Lighthouse (Home 100,
   Volatility, Euribor and the investment-tax guide 99; CLS 0) were re-run with no
   problems.
3. **Dated figures to refresh soon**: ECB rates and €STR after the December 16–17, 2026
   meeting; November inflation final data (Istat December 16, Eurostat December 17) in
   the inflation guide; the monthly Euribor average; the tax articles and the 730 guide
   for the 2027 consolidated income tax code.
4. **Open fact-checks**: TFR, APR, Tax Deduction, the pension-funds guide, Supplementary
   Pension and the 730 guide.
5. **Optional**: a professional review of the legal pages; a dedicated domain (makes the
   root `robots.txt` effective).


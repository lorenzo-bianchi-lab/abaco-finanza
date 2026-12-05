# Phase 2 Report — The Full Editorial Plan and Publication

**Date:** December 4, 2026 · **Version:** 0.5.0 · **Site:**
https://lorenzo-bianchi-lab.github.io/abaco-finanza/

## 1. Summary

The owner asked to finish the site: everything needed for it to be complete and working,
ready for publication. Phase 2 delivers:

- **39 new articles** (20 terms, 19 guides) that complete the 100-item editorial plan. The
  site now has **100 articles** (65 terms, 35 guides) and no "coming soon" entries.
- **A lead photo for every new article** (39 photos, Unsplash License), approved by the
  owner before download.
- **No more inactive form**: the newsletter preview is replaced by an RSS follow box and a
  "Follow Abaco" page.
- **Honest author-review tracking**: each article shows whether the author has reviewed it,
  and a checklist plus a generated status page support that review.
- **Four of the six open fact-checks closed**; the other two wait for documents that have
  not been published yet.

Every automated check passes (section 4). The one step left before the site can be
presented as final is the **author's review of the articles** (section 8).

## 2. Owner Decisions (December 4, 2026)

| Question | Decision |
|---|---|
| How many of the 39 remaining plan items to write | All 39 |
| The newsletter box, which sent nothing | Replace it with RSS; remove the newsletter page |
| The guidelines say the author reviews every article, which had not happened yet | Track the review on the site and prepare a review kit |
| Photos for the 39 new articles | Download all proposed photos |

`CLAUDE.md` records the newsletter decision; the others are recorded in this report, the
changelog and the roadmap.

## 3. What Was Done

### 3.1 Articles

| Category | Terms | Guides |
|---|---|---|
| Investing | BTP, Duration, Credit Rating | How to Build a Diversified Portfolio; How Italian Government Bonds Work; Mutual Funds vs. ETFs |
| Personal Finance | Dollar-Cost Averaging, Amortization Schedule, Rule of 72 | TFR: Keep It With Your Employer or Move It to a Pension Fund?; How to Manage and Reduce Debt |
| Economy | Deflation, Stagflation, Quantitative Easing, ECB Key Interest Rates | The BTP-Bund Spread Explained; The Phases of the Business Cycle; Italy's Public Debt Explained |
| Markets & Trading | Limit Order, Short Selling, Option, Futures Contract | Types of Stock Orders; What Are Derivatives and Why Are They Risky?; Fundamental vs. Technical Analysis |
| Banking & Payments | Bank Transfer, Digital Euro | SEPA and Instant Bank Transfers; How Out-of-Court Banking Complaints Work in Italy |
| Crypto | — | How Stablecoins Work; MiCA: What Changes for Crypto Users in the EU |
| Taxes | Stamp Duty on Financial Assets | Tax Deductions vs. Tax Credits; Administered vs. Declarative Tax Regimes in Italy |
| Corporate Finance | Cash Flow Statement, Net Present Value, WACC | Key Financial Ratios Explained; How to Value a Company |

- About **55,700 words** of body text (terms 906–1,111 words, guides 1,534–2,126), plus key
  takeaways, FAQs and "The Bottom Line" sections.
- **182 source citations** (164 distinct URLs), all from institutional primary sources:
  ECB, Bank of Italy, Consob, ESMA, European Commission, Eurostat, Istat, MEF, Agenzia delle
  Entrate, Normattiva, INPS, COVIP, IFRS Foundation, OIC, Borsa Italiana, Investor.gov,
  FINRA, Federal Reserve, BIS, OECD, NBER, the European Payments Council, the ABF and the
  ACF.
- **929 new numeric checks** in `scripts/examples/<slug>.mjs`. Worked examples reuse the
  fictional companies of earlier articles where possible, so figures stay consistent
  across the site (for example Gamma Tools in the cash flow, ratios and WACC entries, and
  the same €200,000 mortgage in the amortization entry, the mortgage entry and the
  calculator).
- Every time-sensitive figure is dated ("as of December 2026") or explained as a mechanism
  without numbers.

### 3.2 Photos

39 photos from Unsplash, all under the free Unsplash License (no Unsplash+ images), chosen
from a contact sheet of 3–4 candidates per article and checked one by one on the photo's
page (photographer, license, location). No recognizable people, no brand logos. 1,600 px
JPEG, 9.4 MB in total, served as AVIF/WebP by Astro. Each photo is credited in its caption
and in `docs/CREDITS.md`. All 100 articles now have a lead photo.

### 3.3 RSS Instead of a Newsletter

The newsletter box was a visual preview: its field collected nothing and its button only
showed a notice. That is not "working", so, following the owner's decision:

- `FollowBox.astro` replaces `NewsletterBox.astro` on the home page and under every
  article. It shows the feed address in a read-only field with a "Copy link" button and
  sends no data.
- `/follow/` explains RSS and why there is no newsletter; `/newsletter/` is removed.
- The header ("Follow"), the mobile menu, the footer, the site map and the privacy policy
  were updated. The site now has no form of any kind.

### 3.4 Author-Review Tracking

The editorial guidelines promised that "the author reviews and approves every article",
which was not yet true. The site now says what is actually the case:

- New optional frontmatter field `reviewedAt`. Under the byline, each article shows
  "Reviewed by the author" with the date or, until then, "Author review pending", linked to
  the guidelines.
- The editorial guidelines (sections 1 and 2) describe the process in those terms.
- `docs/REVIEW_CHECKLIST.md`: what to check and how to record the review.
- `npm run review-status` generates `docs/REVIEW_STATUS.md`: all 100 articles in a
  suggested order (taxes and pensions first), with open fact-check notes and every dated
  statement listed per article. Today: **0 of 100 reviewed**.

### 3.5 Fact-Checks

A dedicated fact-check pass re-read the six articles that carried `needsFactCheck: true`
against primary sources:

| Article | Outcome |
|---|---|
| Supplementary Pension | Closed: the €5,300 deduction cap applies to the whole of tax year 2026 (Law 199/2025, art. 1(201)(a)(1); paragraph 202 only sets when the amendment takes effect; INPS states the same) |
| Tax Deduction | Closed (same point) |
| How Pension Funds Work in Italy | Closed: the cap, the new code's articles 257–259 (same rates), the art. 14(6) transfer change; the TFR payout tax now says the withheld rate (at least 23%) is later recalculated at the five-year average rate |
| TFR | Closed: revaluation rule as worded in Civil Code art. 2120; INPS Treasury Fund threshold in Law 296/2006, art. 1(756), with the 2026 change (60 employees in 2026–2027, 50 in 2028–2031, 40 from 2032); a broken Normattiva link fixed |
| APR | One dated note left: the directive applies from November 20, 2026, but Italian lenders comply by that date or 90 days after the Bank of Italy's implementing rules, which were not published as of December 4 |
| The 730 Return | One dated note left: the 2027 filing calendar and the 730/2027 instructions are not published yet |

The fact-check also confirmed that the new consolidated income tax code (Legislative
Decree 117/2026, from January 1, 2027) carries over the deductions (art. 10), the brackets
(art. 11), the 19% credit (art. 14(1)), the TFR's separate taxation (art. 21) and the
pension fund rules (arts. 257–259).

Two of the new tax guides keep `needsFactCheck: true`, by design: **Administered vs.
Declarative Tax Regimes** (the 2027 return model is not out) and **Tax Deductions vs. Tax
Credits** (whether the taper above €120,000, the cap above €75,000 and the €440 cut carry
into the 2027 code is not yet verified). Both say so in the text.

### 3.6 Corrections to Published Articles

- **Capital Gains Tax**: the weighted-average-cost rule applies to the administered regime
  only; in the declarative regime the latest purchases count as sold first (TUIR art.
  67(1-bis)).
- **TFR guide and pension articles**: the €5,300 cap is now stated; three Normattiva links to
  Civil Code art. 2120 fixed (they opened the Code's preliminary provisions); a TUIR link pinned to the version in force today
  (`!vig=2026-12-04`), because Normattiva's default view already shows the TUIR as
  repealed by the 2027 code.

### 3.7 Tooling

- `check-sources` treats HTTP 429 (rate limit) as a warning to verify manually, like
  401/403.
- The dictionary no longer shows a "0 coming soon" counter; empty letters say that no term
  exists yet.

## 4. Verification

| Check (December 4) | Result |
|---|---|
| `astro check` | ✓ 0 errors, 0 warnings |
| `npm run build` | ✓ 159 pages, 106 indexed for search |
| Internal links (`npm run check:links`) | ✓ 27,751 links, 0 problems |
| Numeric examples | ✓ 2,086/2,086 in 101 files |
| Content structure (`content-stats --strict`) | ✓ 100/100 |
| Sources (`npm run check:sources`) | ✓ 468 citations (353 distinct URLs): 457 ✓, 0 ✗, 11 ⚠ to verify by hand — 9 bot-protected pages (CEPR, COVIP, European Parliament) read manually by the writers, and 2 temporary rate limits (429) on the Commission's economy site |
| Responsive 375 / 768 / 1280 px | ✓ 25 pages × 3 widths (new articles, topic pages, dictionary, follow page, guidelines): no overflow, one H1, photo with credit, review label, no "coming soon" |

Lighthouse 13.6 (mobile, throttled):

| Page | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Home | 99 | 100 | 100 | 100 |
| Term: Duration | 98 | 100 | 100 | 100 |
| Guide: Italy's Public Debt Explained | 99 | 100 | 100 | 100 |
| Guide: How to Value a Company | 98 | 100 | 100 | 100 |
| Follow Abaco | 100 | 100 | 100 | 100 |

## 5. How the Articles Were Produced

Twelve writing agents worked in parallel, each on 2–4 related articles, with the same brief
as in Phase 1: write from scratch, never open Investopedia or any other editorial site,
verify facts only on primary institutional sources, never invent a URL, date every
time-sensitive figure, and verify every derived number with a script. A thirteenth agent
did the fact-check pass. Writers did not edit shared files or published articles: they
reported conflicts, which were then fixed and recorded here. The network dropped twice
during the run; the interrupted agents were resumed from where they stopped.

## 6. Gaps and Limits

- **No author review yet.** Every article says "Author review pending" until the owner
  reviews it (section 8).
- **EUR-Lex blocks automated reading.** Writers verified EU law through ESMA's rulebook
  pages, the EU Publications Office and Commission pages instead; where the regulation
  text itself could not be read, the article's notes say so.
- **CEPR** (euro-area recession dating) blocks automated access; the business cycle guide
  relies on the ECB paper that reports its chronology.
- **Five-source cap.** Some supporting facts were verified on pages that are not listed as
  sources; each article's `factCheckNotes` names those pages.
- **Legal pages** were not reviewed by a lawyer (unchanged from Phase 1).

## 7. Dated Figures to Refresh

| When | What |
|---|---|
| After December 16–17, 2026 | ECB Key Interest Rates (rates, €STR, deposit-facility use), the ECB guide, Interest Rate; QE (PEPP holdings) |
| Monthly | Inflation figures (Istat December 16, Eurostat December 17), Euribor |
| End of December 2026 | Usury thresholds for Q1 2027 in the debt guide |
| January 2027 | Tax and pension articles for the 2027 codes (Legislative Decrees 117/2026, 123/2025, 141/2026); stamp duty amounts for 2027 |
| When published | Bank of Italy rules on consumer credit (APR); 730/2027 calendar and instructions; the digital euro negotiations |

## 8. Before Presenting the Site as Final

1. **Author review** — the only blocking step. Follow `docs/REVIEW_CHECKLIST.md`, starting
   from the top of `docs/REVIEW_STATUS.md`, and add `reviewedAt` to each article as it is
   approved.
2. Optional: a professional review of the legal pages; a dedicated domain.

## 9. Ready for a Custom Domain (December 4, 2026, version 0.6.0)

The owner plans to move the site to Cloudflare Pages, buy a custom domain there and
possibly add a professional email address. The code is now ready for that; nothing has
moved yet, and the live site is still the GitHub Pages one.

- The address, base path and host come from three environment variables
  (`deploy.config.mjs`); with none set, the build is the GitHub Pages build, unchanged.
- With `HOSTING=cloudflare-pages`, the privacy and cookie policies name Cloudflare. The
  facts were checked on Cloudflare's own pages: Privacy Policy (effective November 4, 2025),
  Customer DPA (version 6.4, effective April 3, 2026) and its list of cookies, each tied to a
  feature that Abaco keeps off.
- After the move, setting `NEW_SITE_URL` in the repository turns the old github.io address
  into page-by-page redirects, so links already shared (including with the supervisor)
  keep working.
- An email address can be enabled from `src/site.config.ts`; doing so changes the owner's
  "GitHub issues only" decision and updates the contact page and privacy policy.
- Tested: a Cloudflare build on a test domain (159 pages, 27,751 internal links, 0
  problems; canonical URLs, sitemap, RSS and `robots.txt` at the domain root), the email
  variant of the contact and privacy pages, the redirect script on a copy of the GitHub
  build, and the default build (unchanged).
- What only the owner can do: buy the domain, connect the repository to Cloudflare, set up
  email routing or a mailbox. Step-by-step guide: `docs/DEPLOY.md`.

## 10. New Name: Abacists (December 4, 2026, version 0.7.0)

The owner wanted a one-word English name with an objective meaning, like "Abaco", and an
available .com at the standard price. About 250 candidates were checked on the official
registries (Verisign RDAP for .com and .net, PIR for .org): every common English word,
and every word tied to counting tools (abacus, tally, reckoner, jetton, soroban, calculus
and others), is already registered. **Abacists** fits all the criteria: an abacist is a
person skilled at calculating with an abacus, and `abacists.com` was free. The abacus mark
stays; the wordmark, byline, pages, social image and documentation were updated. Sections
1–9 of this report keep the old name, as written at the time.

## 11. Live on abacists.com (December 5, 2026)

The owner bought `abacists.com` (Cloudflare Registrar). It sits in a different Cloudflare
account from the first test deployment, so, at the owner's choice, the site was published
in the domain's account: Cloudflare Pages project `abacists` (direct upload with Wrangler),
custom domains `abacists.com` and `www.abacists.com`, HTTPS certificate issued by
Cloudflare. Checked live: pages, 404 handling, the `/newsletter/` → `/follow/` redirect,
security headers, canonical URLs on the domain root, no cookies and no third-party
scripts. The GitHub workflow keeps running the editorial and link checks on every push
and now publishes only redirects on the old github.io address. Publishing a new version
to Cloudflare is a manual step (`docs/DEPLOY.md`).

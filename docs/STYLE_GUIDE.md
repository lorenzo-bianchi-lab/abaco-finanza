# Abacists Editorial Style Guide

This guide defines voice, structure and editorial rules. The 10 pilot articles of
Phase 0 are its reference implementation.

## 1. Voice

- **Clear before complete.** Our reader is curious and smart, with no finance
  background. Explain as you would to a bright colleague from another field.
- **Authoritative and neutral, like a reference work.** Describe products and
  mechanisms; never tell readers what to buy. No calls to action ("buy", "a must",
  "don't miss"), no price forecasts, no opinions on specific securities, funds, banks
  or platforms.
- **Concrete.** Every abstract idea gets a worked example or a practical case.
- **Honest about limits.** Every product has benefits *and* risks: always present both.
  State uncertainty openly.
- **Third person by default** ("investors", "a saver"); use "you" sparingly, for
  practical steps.
- **Short sentences** (on average under 25 words), paragraphs of 2-4 sentences, one idea
  per paragraph. No filler ("it is important to note that...").
- **American English** spelling and punctuation (analyze, labor, center; serial comma
  optional but consistent within a page).

## 2. Jargon

- Every technical term is **explained on first use**, inline or with a link to its
  dictionary entry (`[duration](/terms/duration/)`).
- Link only to **published** pages (the link check fails otherwise); for planned terms
  use `relatedTerms`, which only shows published entries.
- Where a calculator fits the topic, link it (`/tools/mortgage-calculator/`); the list
  is in `src/data/tools.ts`.
- Italian or EU terms (TFR, *fondi negoziali*, COVIP, IRPEF) appear in italics on
  first use when they are not proper names, followed by an English explanation.
- Acronyms are spelled out on first use: "European Central Bank (ECB)". Plural
  acronyms take a lowercase s without apostrophe: "ETFs", "BTPs".

## 3. Conventions

| Element | Rule | Example |
|---|---|---|
| Numbers | comma for thousands, point for decimals | 12,500.75 |
| Currency | symbol before the amount, no space | €1,000 · $250 |
| Percentages | no space | 2.5% |
| Percentage points | "percentage points" | +0.25 percentage points |
| Basis points | spelled out on first use | 15 basis points (0.15 percentage points) |
| Dates | month day, year | November 28, 2026 |
| Headings | Title Case | How the P/E Ratio Works |
| Quotes | curly quotes (“ ”) and apostrophes (’), generated automatically | |
| Lists | introductory sentence with a colon; short, parallel items | |

## 4. Time-sensitive data

Tax rates, interest rates, thresholds, legal limits, returns, statistics:

1. cite them **only if verified on a primary source**, listed in `sources`;
2. **date** them in the text: "as of November 2026", "according to Eurostat, in 2024...";
3. if they could not be verified: `needsFactCheck: true` and one note per claim in
   `factCheckNotes` (not published; listed in the phase report). The page then shows a
   "Fact check in progress" notice.

Prefer explaining the **mechanism** (which lasts) over the single value (which ages).

## 5. Sources

- **Primary sources only**: authorities, central banks, statistical offices, official
  legal texts, exchanges, international organizations. The list of allowed domains is in
  `scripts/check-sources.mjs`.
- Not allowed as sources: blogs, other educational portals, encyclopedias, forums,
  websites of firms selling the products discussed.
- Prefer the **English version** of an official page; if the page exists only in
  another language, add `language: it` (shown as "(In Italian.)").
- Each source has: `title` (real title of the page/document), `publisher`, `url`
  (verified), `accessedAt` (date consulted).
- Sources are consulted to **verify**, not to rewrite: Abacists’ text never follows the
  order, examples or wording of a source.
- Never cite studies, figures or quotes that could not be verified.

## 6. Worked examples

- Round, plausible numbers, in euros, with a European setting where useful.
- **No real companies** in examples: use fictional ones, declared as such ("a
  fictional company, Alpha Corp.").
- Every published result is verified in `scripts/examples/<slug>.mjs`, and
  `node scripts/verify-examples.mjs` must pass.
- Always state the assumptions (constant rate, no taxes, no fees...) and remind readers
  that past or hypothetical returns do not guarantee future results.

## 7. Article anatomy

### Dictionary term (`type: term`) — 800-1,500 words

URL `/terms/[slug]/`, file `src/content/terms/[slug].mdx`.

1. `## What Is [Term]?` — a 1-2 sentence definition first, then context.
2. `<KeyTakeaways items={frontmatter.keyTakeaways} />` — 3-5 key takeaways.
3. `## How [Term] Works` (with `###` subsections if needed).
4. `## [Term] Formula and Calculation` (if relevant) with `<Formula>`.
5. `## Example of [Term]` (often inside `<Callout type="example">`).
6. `## Advantages and Disadvantages of [Term]` — short intro + `<ProsCons>`.
7. `## [Term] vs. [Similar Term]` (if useful, with a table).
8. FAQs (3-5), The Bottom Line, Article Sources and Related Terms: **from the
   frontmatter**, laid out automatically by the template.

### Guide (`type: guide`) — 1,500-2,500 words

URL `/[category]/[slug]/`, file `src/content/guides/[slug].mdx`.

1. Introduction (1-3 paragraphs, no heading) telling readers what they will learn.
2. `<KeyTakeaways items={frontmatter.keyTakeaways} />`.
3. Title Case `##` (and `###`) sections in a logical order, with examples, tables,
   callouts and pros and cons where natural.
4. FAQs (optional, up to 8), The Bottom Line and sources from the frontmatter.

Word counts (`node scripts/content-stats.mjs`) include body, key takeaways, FAQs and
The Bottom Line.

### Components available in MDX (no import needed)

```mdx
<KeyTakeaways items={frontmatter.keyTakeaways} />

<Callout type="definition" title="Optional title">Text in **Markdown**.</Callout>
<Callout type="example">...</Callout>
<Callout type="important">...</Callout>
<Callout type="tip">...</Callout>
<Callout type="warning">...</Callout>

<Formula tex="P/E = \frac{\text{Price per share}}{\text{Earnings per share}}" caption="P/E Ratio" label="P/E equals price per share divided by earnings per share">
- **Price per share**: ...
</Formula>

<ProsCons pros={['Easy to calculate', 'Widely available']} cons={['Based on accounting profit']} />
```

Tables are written in Markdown (GFM). The H1 is generated by the template: the body
starts at `##`. In MDX, avoid `{`, `}` and `<` followed by a letter in body text.

## 8. Frontmatter

```yaml
title: "Price-to-Earnings (P/E) Ratio"   # page title (H1)
description: "..."                      # max 160 characters, full sentence
type: term                               # term | guide
category: investing                      # slug from src/data/categories.ts
subcategory: valuation                   # topic slug within the category
tags: [stocks, valuation]
author: Lorenzo Bianchi
publishedAt: 2026-11-28
updatedAt: 2026-11-28                    # optional
reviewedAt: 2026-12-10                   # set only after the author's review (docs/REVIEW_CHECKLIST.md)
aka: ["P/E ratio", "PE ratio"]           # terms only: acronyms and synonyms
keyTakeaways: ["...", "...", "..."]      # 3-5
bottomLine: "..."                        # "The Bottom Line" paragraph
faq:                                     # terms: 3-5; guides: 0-8
  - question: "..."
    answer: "..."
sources:
  - title: "..."
    publisher: "European Central Bank"
    url: "https://..."
    accessedAt: 2026-11-28
    language: it                         # only for non-English sources
relatedTerms: [stock, dividend]          # slugs from the editorial plan
needsFactCheck: false
factCheckNotes: []                       # internal notes, never published
draft: false
featured: false                          # shown in the home page lead slots
```

## 9. Pre-publication checklist

- [ ] Anatomy as in section 7, length within limits.
- [ ] Every technical term explained or linked.
- [ ] Examples verified by script; assumptions stated.
- [ ] Data dated; primary sources with verified URLs.
- [ ] No product or security recommendations; benefits and risks balanced.
- [ ] `needsFactCheck` set correctly.
- [ ] `reviewedAt` added only after the author's review (see `docs/REVIEW_CHECKLIST.md`).
- [ ] `npm run check`, `npm run build` and `npm run check:links` pass.

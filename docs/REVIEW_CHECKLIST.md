# Author Review Checklist

The editorial guidelines promise that the author reads and approves every article. Until that
happens, each article shows **“Author review pending”** under the byline; once it is done, it shows
**“Reviewed by the author”** with the date. This page explains how to do the review and how to
record it.

The current status of every article, in the suggested order, is in
[`REVIEW_STATUS.md`](REVIEW_STATUS.md) (regenerate it with `npm run review-status`).

## Before You Start

- Review on the live page or on `npm run dev`, not only in the `.mdx` file: tables, formulas,
  callouts and links only make sense rendered.
- Keep the article's **Article Sources** list open in another tab. Every fact should be traceable to
  one of them.
- Start with the articles that have open fact-check notes and dated statements (listed under
  “Points to Check First” in `REVIEW_STATUS.md`).

## What to Check

1. **Accuracy.** Is every definition and mechanism correct? Would you sign it as yours?
2. **Figures and dates.** Every rate, threshold, deadline and statistic must match the cited source
   and carry a date (“as of December 2026”). Check the dated statements listed for the article.
3. **Open fact-check notes.** Settle each note against the primary source, or leave it open. The
   page shows a “Fact check in progress” notice while `needsFactCheck` is `true`.
4. **Sources.** Open each link: right institution, right document, still online.
5. **Worked examples.** Do the assumptions make sense? The arithmetic is already checked by
   `scripts/examples/<slug>.mjs`.
6. **Balance and tone.** Benefits and risks both covered; no recommendation of a specific product,
   security, bank or broker; no forecasts.
7. **Clarity.** Jargon explained or linked on first use; short sentences; nothing a first-year student
   would find obscure.
8. **Originality.** The text reads as our own, with no passage that follows another site's wording or
   structure.

## How to Record the Review

When an article passes, add one line to its frontmatter (in `src/content/terms/<slug>.mdx` or
`src/content/guides/<slug>.mdx`), right after `updatedAt` or `publishedAt`:

```yaml
reviewedAt: 2026-12-10
```

Then run `npm run review-status`, commit (`content: author review of <slug>`) and push. If you change
the body text during the review, also set `updatedAt` to the same date.

If the article needs changes you do not want to make yourself, open an issue or note them in
`factCheckNotes`, and leave `reviewedAt` out until they are fixed.

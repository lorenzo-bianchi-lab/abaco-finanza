# Abacists — Financial Education

**Abacists** is an English-language financial education site with a European perspective: a
financial dictionary and practical guides on investing, personal finance, the economy,
markets, banking, crypto, taxes and corporate finance. It is a university project by
**Lorenzo Bianchi** (Bocconi degree, ESCP master's program).

- Site: **https://abacists.com/** (Cloudflare Pages; the old address
  https://lorenzo-bianchi-lab.github.io/abaco-finanza/ redirects there)
- Project rules: [`CLAUDE.md`](CLAUDE.md) · Editorial style: [`docs/STYLE_GUIDE.md`](docs/STYLE_GUIDE.md)
- Brand: [`docs/BRAND.md`](docs/BRAND.md) · Editorial plan: [`docs/CONTENT_PLAN.md`](docs/CONTENT_PLAN.md)
- Roadmap: [`docs/ROADMAP.md`](docs/ROADMAP.md) · Phase reports: [`docs/reports/`](docs/reports/)

> Content is for educational purposes only and does not constitute financial advice.

## Principles

- Original texts, primary and verified sources only, dated figures, worked examples
  re-checked by script.
- No trackers, no third-party cookies, no ads, no product recommendations.
- WCAG 2.1 AA accessibility.

## Stack

| Area | Choice |
|---|---|
| Generator | [Astro](https://astro.build) 7 (static output), TypeScript |
| Content | MDX + content collections with a zod schema (`src/content.config.ts`) |
| Styles | Tailwind CSS 4 + design tokens in `src/styles/global.css` |
| Search | [Pagefind](https://pagefind.app) (static index, in-browser search) |
| Formulas | KaTeX, rendered at build time (HTML + MathML) |
| SEO | sitemap, RSS, Open Graph, JSON-LD |
| Fonts | Source Sans Pro and Cabin via Fontsource (self-hosted, OFL) |
| Hosting | GitHub Pages via GitHub Actions; Cloudflare Pages on a custom domain prepared (`docs/DEPLOY.md`) |

## Commands

Requires Node.js ≥ 22.23 (24 recommended).

| Command | What it does |
|---|---|
| `npm install` | installs dependencies |
| `npm run dev` | dev server at `http://localhost:4321/abaco-finanza/` |
| `npm run build` | build to `dist/` + Pagefind search index |
| `npm run preview` | serves the build |
| `npm run check` | type check, numeric example verification, content structure |
| `npm run check:links` | internal links and anchors of the built site (after build) |
| `npm run check:sources` | reachability and domain of cited sources |
| `npm run check:contrast` | WCAG contrast of the palette |
| `npm run content-plan` | regenerates `docs/CONTENT_PLAN.md` from the plan JSON |
| `npm run brand` | regenerates favicon, icons and Open Graph image |

Search only works on the build (`npm run build && npm run preview`), because Pagefind
creates the index after Astro.

## Structure

```text
src/
  content/terms/*.mdx        dictionary terms   → /terms/[slug]/
  content/guides/*.mdx       guides             → /[category]/[slug]/
  content.config.ts          content schema
  data/categories.ts         taxonomy (8 categories, topics)
  data/tools.ts              calculator registry      → /tools/[slug]/
  lib/calculators.ts         calculator math (tested by scripts/examples/tools-calculators.mjs)
  data/content-plan.json     editorial plan (100 items)
  components/                UI and editorial components
  layouts/                   BaseLayout, ArticleLayout, PageLayout
  pages/                     routes (pages/tools/: in-browser calculators)
  lib/                       URLs, content, dictionary, JSON-LD
  site.config.ts             name, author, URLs, disclaimer
scripts/                     quality checks and generators
scripts/examples/            numeric example checks, one file per article
docs/                        brand, style, plan, roadmap, credits, phase reports
```

## Calculators

The six calculators under `/tools/` (compound interest, mortgage, savings goal, inflation,
investment return, emergency fund) run entirely in the reader's browser: nothing is sent
or stored. Their math lives in `src/lib/calculators.ts` and is checked against
independently computed values by `node scripts/verify-examples.mjs tools-calculators`. To
add one, register it in `src/data/tools.ts` and create `src/pages/tools/<slug>.astro` with
`ToolLayout`.

## Writing an article

1. Pick an item from the editorial plan (`src/data/content-plan.json`).
2. Create `src/content/terms/<slug>.mdx` or `src/content/guides/<slug>.mdx` following the
   [style guide](docs/STYLE_GUIDE.md) (frontmatter, anatomy, components).
3. Add `scripts/examples/<slug>.mjs` to verify every number in the text.
4. Run `npm run check`, `npm run build`, `npm run check:links` and `npm run check:sources`.
   The example, structure and source checks accept slugs to check a subset, for example
   `node scripts/check-sources.mjs dividend stock`.
5. Regenerate the plan with `npm run content-plan` and update `CHANGELOG.md`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: editorial checks, build, link
check and publication to GitHub Pages. The site address, base path and host come from the
`SITE_URL`, `SITE_BASE` and `HOSTING` environment variables (`deploy.config.mjs`); with
none set, the build targets GitHub Pages. Moving to Cloudflare Pages on a custom domain,
redirecting the old address and adding a contact email are described in
[`docs/DEPLOY.md`](docs/DEPLOY.md).

## License

- **Code:** MIT License, see [`LICENSE`](LICENSE).
- **Texts:** Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International
  (CC BY-NC-SA 4.0), see [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md).
- **Not covered:** the Abacists name and logo, the photographs (Unsplash License, credited in
  [`docs/CREDITS.md`](docs/CREDITS.md)) and the fonts (SIL Open Font License).

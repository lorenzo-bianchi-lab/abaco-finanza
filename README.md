# Abaco — educazione finanziaria

**Abaco** è un portale italiano di educazione finanziaria con un dizionario dei termini e guide pratiche su
investimenti, finanza personale, economia, mercati, banca, criptovalute, fisco e finanza aziendale.
È un progetto universitario di **Lorenzo Bianchi** (laurea Bocconi, master ESCP).

- Sito: **https://lorenzo-bianchi-lab.github.io/abaco-finanza/**
- Regole del progetto: [`CLAUDE.md`](CLAUDE.md) · Stile redazionale: [`docs/STYLE_GUIDE.md`](docs/STYLE_GUIDE.md)
- Brand: [`docs/BRAND.md`](docs/BRAND.md) · Piano editoriale: [`docs/CONTENT_PLAN.md`](docs/CONTENT_PLAN.md)
- Roadmap: [`docs/ROADMAP.md`](docs/ROADMAP.md) · Report di fase: [`docs/reports/`](docs/reports/)

> I contenuti hanno scopo esclusivamente educativo e non costituiscono consulenza finanziaria.

## Principi

- Testi originali, fonti solo primarie e verificate, dati datati, esempi numerici ricontrollati con script.
- Nessun tracker, nessun cookie di terze parti, nessuna pubblicità, nessuna raccomandazione su prodotti.
- Accessibilità WCAG 2.1 AA.

## Stack

| Ambito | Scelta |
|---|---|
| Generatore | [Astro](https://astro.build) 7 (output statico), TypeScript |
| Contenuti | MDX + content collections con schema zod (`src/content.config.ts`) |
| Stili | Tailwind CSS 4 + design token in `src/styles/global.css` |
| Ricerca | [Pagefind](https://pagefind.app) (indice statico, ricerca nel browser) |
| Formule | KaTeX, renderizzato alla build (HTML + MathML) |
| SEO | sitemap, RSS, Open Graph, JSON-LD |
| Font | Inter e Source Serif 4 via Fontsource (self-hosted) |
| Hosting | GitHub Pages tramite GitHub Actions |

## Comandi

Richiede Node.js ≥ 22.23 (consigliato 24).

| Comando | Cosa fa |
|---|---|
| `npm install` | installa le dipendenze |
| `npm run dev` | server di sviluppo su `http://localhost:4321/abaco-finanza/` |
| `npm run build` | build in `dist/` + indice di ricerca Pagefind |
| `npm run preview` | anteprima della build |
| `npm run check` | controllo dei tipi, verifica degli esempi numerici, struttura dei contenuti |
| `npm run check:links` | link interni e ancore del sito generato (dopo la build) |
| `npm run check:sources` | raggiungibilità e dominio delle fonti citate |
| `npm run check:contrast` | contrasti WCAG della palette |
| `npm run content-plan` | rigenera `docs/CONTENT_PLAN.md` dal JSON del piano |
| `npm run brand` | rigenera favicon, icone e immagine Open Graph |

La ricerca funziona solo sulla build (`npm run build && npm run preview`), perché l'indice è generato da
Pagefind dopo Astro.

## Struttura

```text
src/
  content/termini/*.mdx      voci del dizionario  → /termini/[slug]/
  content/guide/*.mdx        guide                → /[categoria]/[slug]/
  content.config.ts          schema dei contenuti
  data/categories.ts         tassonomia (8 categorie)
  data/content-plan.json     piano editoriale (100 contenuti)
  components/                componenti UI ed editoriali
  layouts/                   BaseLayout, ArticleLayout, PageLayout
  pages/                     rotte del sito
  lib/                       URL, contenuti, dizionario, JSON-LD
  site.config.ts             nome, autore, URL, disclaimer
scripts/                     controlli di qualità e generatori
scripts/examples/            verifiche degli esempi numerici, una per contenuto
docs/                        brand, stile, piano, roadmap, crediti, report di fase
```

## Scrivere un contenuto

1. Scegli una voce dal piano editoriale (`src/data/content-plan.json`).
2. Crea `src/content/termini/<slug>.mdx` o `src/content/guide/<slug>.mdx` seguendo la
   [style guide](docs/STYLE_GUIDE.md) (frontmatter, struttura, componenti).
3. Aggiungi `scripts/examples/<slug>.mjs` con la verifica dei numeri citati.
4. Esegui `npm run check`, `npm run build`, `npm run check:links` e `npm run check:sources`.
5. Rigenera il piano con `npm run content-plan` e aggiorna il `CHANGELOG.md`.

## Deploy

Ogni push su `main` avvia `.github/workflows/deploy.yml`: controlli redazionali, build, controllo dei link e
pubblicazione su GitHub Pages. `site` e `base` sono configurati in `astro.config.mjs`.

## Licenza

Da definire (vedi domande aperte in `docs/reports/FASE-0.md`). Fino ad allora tutti i diritti sono riservati.

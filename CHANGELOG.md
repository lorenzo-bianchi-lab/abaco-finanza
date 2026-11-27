# Changelog

Tutte le modifiche rilevanti del progetto. Formato ispirato a [Keep a Changelog](https://keepachangelog.com/it-IT/1.1.0/),
versioni secondo [Semantic Versioning](https://semver.org/lang/it/).

## [0.1.0] — 2026-11-28 · Fase 0: fondazione

### Aggiunto
- Progetto Astro 7 con TypeScript, Tailwind CSS 4, MDX (motore Markdown Sätteri), content collections con
  schema zod per `termini` e `guide`.
- Brand "Abaco": nome, logo e favicon originali, palette "Bordeaux & Ottone" (3 opzioni in `docs/BRAND.md`),
  font self-hosted Inter e Source Serif 4.
- Componenti: ArticleHeader, KeyTakeaways, TableOfContents, Callout, Formula (KaTeX alla build), FAQ,
  BottomLine, Sources, RelatedTerms, card, Disclaimer, NewsletterBox (solo interfaccia), Pagination.
- Pagine: home, 8 categorie con paginazione, dizionario A-Z con pagine per lettera e rimandi dai sinonimi,
  elenco guide, template termine e guida, pagina autore, ricerca Pagefind, chi siamo, linee guida
  editoriali, contatti, newsletter, privacy, cookie, termini d'uso, disclaimer, accessibilità, mappa del
  sito, 404.
- SEO: sitemap, feed RSS, robots.txt, canonical, Open Graph, JSON-LD (WebSite, Organization, Person,
  Article, DefinedTerm, BreadcrumbList, FAQPage).
- Piano editoriale di 100 contenuti (`src/data/content-plan.json` → `docs/CONTENT_PLAN.md`).
- 10 contenuti pilota (6 termini, 4 guide).
- Script di qualità: verifica degli esempi numerici, struttura dei contenuti, fonti, link interni,
  contrasti WCAG; generazione degli asset del brand.
- Deploy automatico su GitHub Pages con controlli in CI.
- Documentazione: CLAUDE.md, README, BRAND, STYLE_GUIDE, ROADMAP, CREDITS, report di fase.

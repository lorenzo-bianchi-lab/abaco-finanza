# Style guide editoriale di Abaco

Questa guida definisce tono di voce, struttura e regole redazionali. I 10
contenuti pilota della Fase 0 ne sono l'applicazione di riferimento.

## 1. Tono di voce

- **Chiaro prima che completo.** Il lettore tipo è una persona curiosa e
  intelligente, senza formazione finanziaria. Spieghiamo come a un collega
  brillante di un altro settore.
- **Educativo e neutrale.** Descriviamo strumenti e meccanismi, non diciamo cosa
  comprare. Vietati inviti all'azione ("compra", "conviene", "da non perdere"),
  previsioni di prezzo e giudizi su singoli titoli, fondi, banche o piattaforme.
- **Concreto.** Ogni concetto astratto ha un esempio numerico o un caso pratico.
- **Onesto sui limiti.** Ogni strumento ha vantaggi *e* rischi: vanno sempre
  presentati entrambi. Le incertezze si dichiarano.
- **Seconda persona singolare** ("se investi...") quando si parla al lettore;
  impersonale per le definizioni.
- **Frasi brevi** (in media sotto le 25 parole), paragrafi di 2-4 frasi,
  un'idea per paragrafo. Niente riempitivi ("è importante sottolineare che...").

## 2. Gergo e termini tecnici

- Ogni termine tecnico è **spiegato alla prima occorrenza**, in linea o con un
  link alla voce del dizionario (`[duration](/termini/duration/)`).
- Collegare solo voci **già pubblicate** (il controllo link fallisce altrimenti);
  per le voci in programma usare `relatedTerms`, che mostra solo quelle esistenti.
- Inglesismi: si usano quando sono la forma corrente in Italia (ETF, spread,
  rating), con l'equivalente italiano tra parentesi alla prima occorrenza. Non
  vanno in corsivo i termini ormai d'uso comune.
- Sigle: sciolte alla prima occorrenza — "Banca centrale europea (BCE)".
  Le sigle sono invariabili al plurale: "gli ETF", "i BTP".

## 3. Convenzioni di scrittura

| Elemento | Regola | Esempio |
|---|---|---|
| Numeri | punto per le migliaia, virgola per i decimali | 12.500,75 |
| Valute nel testo | numero + "euro" per esteso | 1.000 euro |
| Valute in tabelle e formule | simbolo dopo il numero | 1.000 € |
| Percentuali | senza spazio | 2,5% |
| Punti percentuali | "punti percentuali" o "p.p." | +0,25 punti percentuali |
| Date | giorno mese anno, mese minuscolo | 28 novembre 2026 |
| Titoli e sottotitoli | maiuscola solo iniziale e nomi propri | Come funziona la duration |
| Virgolette | alte (“ ”), apostrofo tipografico (’) — generati in automatico | |
| Elenchi | frase introduttiva con due punti; voci brevi e parallele | |

## 4. Dati che cambiano nel tempo

Aliquote, tassi, soglie, limiti normativi, rendimenti, statistiche:

1. si citano **solo se verificati su fonte primaria**, indicata in `sources`;
2. si **datano** nel testo: "dato aggiornato a novembre 2026", "secondo l'Istat,
   nel 2024...";
3. se non è stato possibile verificarli: `needsFactCheck: true` e una nota per
   ogni affermazione in `factCheckNotes` (non pubblicata, finisce nel report di fase).

Si preferisce spiegare il **meccanismo** (che resta valido) rispetto al valore
puntuale (che invecchia).

## 5. Fonti

- Solo **fonti primarie**: autorità, istituzioni, enti statistici, testi
  normativi, borse. Elenco dei domini ammessi in `scripts/check-sources.mjs`.
- Vietati come fonte: blog, siti di altri portali divulgativi, enciclopedie,
  forum, siti di intermediari che vendono i prodotti di cui si parla.
- Ogni fonte ha: `title` (titolo reale della pagina/documento), `publisher`,
  `url` (verificato), `accessedAt` (data di consultazione).
- Le fonti si consultano per **verificare**, non per riscrivere: il testo di
  Abaco non segue l'ordine, gli esempi o le formulazioni della fonte.
- Mai citare studi, cifre o frasi che non si sono potuti verificare.

## 6. Esempi numerici

- Numeri tondi e plausibili, ambientati in euro e nel contesto italiano.
- Gli esempi **non usano società reali**: si usano aziende di fantasia
  dichiarate come tali ("una società immaginaria, Alfa S.p.A.").
- Ogni risultato pubblicato è verificato in `scripts/examples/<slug>.mjs` e
  `node scripts/verify-examples.mjs` deve passare.
- Indicare sempre le ipotesi (tasso costante, nessuna imposta, nessun costo...)
  e ricordare che i rendimenti passati o ipotetici non garantiscono quelli futuri.

## 7. Struttura dei contenuti

### Voce di dizionario (`type: term`) — 800-1.500 parole

URL `/termini/[slug]/`, file `src/content/termini/[slug].mdx`.

1. `## Che cos'è [il termine]` — definizione in 1-2 frasi nel primo paragrafo,
   poi contesto.
2. `<KeyTakeaways items={frontmatter.keyTakeaways} />` — 3-5 punti chiave.
3. `## Come funziona ...`
4. `## Formula e calcolo` (se pertinente) con `<Formula>`.
5. `## Esempio pratico` (spesso dentro `<Callout type="esempio">`).
6. `## Vantaggi e limiti` (o "Punti di forza e limiti").
7. `## [Termine] vs [termine simile]` (se utile, con tabella).
8. FAQ (3-5), "In sintesi", Fonti e Termini correlati: **dal frontmatter**,
   impaginati automaticamente dal template.

### Guida (`type: guide`) — 1.500-2.500 parole

URL `/[categoria]/[slug]/`, file `src/content/guide/[slug].mdx`.

1. Introduzione (1-3 paragrafi, senza titolo o con un `##` iniziale) che dice al
   lettore cosa imparerà.
2. `<KeyTakeaways items={frontmatter.keyTakeaways} />`.
3. Sezioni `##` (e `###`) in ordine logico, con esempi, tabelle, callout.
4. FAQ (facoltative, fino a 8), "In sintesi", Fonti dal frontmatter.

Il conteggio parole (`node scripts/content-stats.mjs`) include corpo, punti
chiave, FAQ e sintesi.

### Componenti disponibili nel corpo MDX (non serve importarli)

```mdx
<KeyTakeaways items={frontmatter.keyTakeaways} />

<Callout type="definizione" title="Titolo facoltativo">Testo in **Markdown**.</Callout>
<Callout type="esempio">...</Callout>
<Callout type="attenzione">...</Callout>
<Callout type="nota">...</Callout>

<Formula tex="P/E = \frac{\text{Prezzo per azione}}{\text{Utile per azione}}" caption="Rapporto prezzo/utili" label="P/E uguale prezzo per azione diviso utile per azione">
- **Prezzo per azione**: ...
</Formula>
```

Le tabelle si scrivono in Markdown (GFM). Il titolo H1 è generato dal template:
il corpo parte da `##`.

## 8. Frontmatter

```yaml
title: "Rapporto prezzo/utili (P/E)"     # titolo della pagina (H1)
description: "..."                       # max 160 caratteri, frase completa
type: term                               # term | guide
category: investimenti                   # slug da src/data/categories.ts
subcategory: valutazione                 # slug della sottocategoria (facoltativo)
tags: [azioni, valutazione]
author: Lorenzo Bianchi
publishedAt: 2026-11-28
updatedAt: 2026-11-28                    # facoltativo
aka: ["P/E", "Price/Earnings"]           # solo termini: sigle e sinonimi
keyTakeaways: ["...", "...", "..."]      # 3-5
bottomLine: "..."                        # paragrafo "In sintesi"
faq:                                     # termini: 3-5; guide: 0-8
  - question: "..."
    answer: "..."
sources:
  - title: "..."
    publisher: "Banca d'Italia"
    url: "https://..."
    accessedAt: 2026-11-28
relatedTerms: [azione, dividendo]        # slug dal piano editoriale
needsFactCheck: false
factCheckNotes: []                       # note interne, non pubblicate
draft: false
featured: false                          # in evidenza in home
```

## 9. Checklist prima della pubblicazione

- [ ] Struttura conforme (sezione 7) e lunghezza nei limiti.
- [ ] Ogni termine tecnico spiegato o collegato.
- [ ] Esempi verificati con lo script; ipotesi dichiarate.
- [ ] Dati datati; fonti primarie con URL verificato.
- [ ] Nessuna raccomandazione su prodotti o titoli; vantaggi e rischi bilanciati.
- [ ] `needsFactCheck` impostato correttamente.
- [ ] `npm run check` senza errori.

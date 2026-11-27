# Brand di Abaco

## Nome e posizionamento

**Abaco** richiama lo strumento di calcolo usato per secoli da mercanti e banchieri e le *scuole d'abaco*
in cui si insegnava l'aritmetica degli affari. Il nome è breve, italiano, facile da ricordare e non contiene
riferimenti a marchi esistenti nel settore (nessun suffisso "-pedia", nessun richiamo a "invest-").

- **Claim:** "Capire la finanza, un concetto alla volta"
- **Descrittore:** educazione finanziaria
- **Personalità:** autorevole ma accessibile, sobria, precisa, mai promozionale.

## Palette: tre opzioni valutate

Criterio di scelta: (1) nessuna somiglianza con l'identità visiva di Investopedia o di altri portali
finanziari; (2) contrasti WCAG 2.1 AA con testo bianco e su fondo bianco; (3) un tono editoriale e caldo,
adatto a testi lunghi. Abbiamo evitato di proposito blu/navy e verdi/turchesi, le tinte più diffuse tra
banche, broker e portali finanziari, per non generare confusione.

### Opzione A — "Bordeaux & Ottone" ✅ scelta

| Ruolo | Nome | HEX | Note |
|---|---|---|---|
| Primario | Bordeaux 700 | `#7a1f3d` | link, pulsanti, accenti (10,0:1 su bianco) |
| Primario scuro | Bordeaux 950 | `#2a0d19` | footer, box "In sintesi" |
| Tinta chiara | Bordeaux 50 | `#fbf3f5` | sfondi di chip e callout |
| Accento | Ottone 500 | `#b7832f` | solo decorativo (bordi, filetti) |
| Accento su scuro | Ottone 300 | `#e2c48a` | titoli e focus su fondo scuro (10,7:1) |
| Testo | Inchiostro | `#1d1a1b` | 17,3:1 su bianco |
| Testo secondario | Inchiostro soft | `#4a4446` | 9,5:1 su bianco |
| Superficie | Crema | `#faf7f3` | sezioni alternate |

Perché: il bordeaux è insolito nel settore finanziario e quindi riconoscibile; ha un registro editoriale
(carta stampata, libri) e un legame con la tradizione italiana; l'ottone richiama i grani dell'abaco.
Attenzione d'uso: nei grafici il rosso indica spesso le perdite, quindi **il bordeaux non si usa per
codificare dati** (per i grafici useremo una palette dedicata, da definire in Fase 1).

### Opzione B — "Ginepro & Zafferano" (scartata)

| Ruolo | HEX |
|---|---|
| Primario | `#1f5d4c` (verde ginepro) |
| Accento | `#e3a21a` (zafferano) |
| Superficie | `#f6f8f4` |

Scartata: il verde è molto diffuso tra app di investimento e fintech e richiama "guadagno", con un
rischio di tono promozionale.

### Opzione C — "Ardesia & Corallo" (scartata)

| Ruolo | HEX |
|---|---|
| Primario | `#2f3e46` (ardesia) |
| Accento | `#e4572e` (corallo) |
| Superficie | `#f5f7f8` |

Scartata: l'ardesia, a distanza, si confonde con il blu-grigio istituzionale di molte banche e testate;
il corallo su bianco non raggiunge 4,5:1 per il testo.

## Colori di servizio

| Uso | Sfondo | Bordo / testo |
|---|---|---|
| Callout "Definizione" | `#fbf3f5` | `#7a1f3d` / `#621832` |
| Callout "Esempio" | `#f1f4f6` | `#48606b` / `#364a53` |
| Callout "Attenzione" e avviso fact-check | `#fff4e2` | `#b45309` / `#7a3606` |
| Callout "Nota" | `#fbf5e9` | `#b7832f` / `#5f410e` |
| Bordi dei campi di input | — | `#877d80` (≥ 3:1, WCAG 1.4.11) |

Tutte le coppie sono verificate da `node scripts/check-contrast.mjs`.

## Tipografia

- **Titoli:** Source Serif 4 (variabile, peso 650) — serif editoriale, ottima leggibilità a grandi dimensioni.
- **Testo e interfaccia:** Inter (variabile) — corpo 18 px, interlinea 1,6-1,65, colonna max 720 px.
- Entrambi con licenza SIL Open Font License, distribuiti con Fontsource e **ospitati sul sito**
  (nessuna richiesta a server di terze parti). Vedi `docs/CREDITS.md`.

## Logo

- **Marchio:** un abaco stilizzato in un quadrato a spigoli arrotondati: tre aste con nove grani in ottone su
  fondo bordeaux. La disposizione dei grani (3-3-3, sfalsata) suggerisce un calcolo in corso.
- **Wordmark:** "abaco" in minuscolo, Source Serif 4 peso 650, colore bordeaux 700.
- **Favicon:** versione semplificata del marchio (due grani per asta, tratti più spessi) leggibile a 16 px.
- File: `docs/assets/logo.svg`, `docs/assets/mark.svg`, `public/favicon.svg`; PNG generati con
  `node scripts/gen-brand-assets.mjs`.
- Area di rispetto: almeno metà dell'altezza del marchio su ogni lato. Non deformare, non cambiare i colori
  se non nella versione chiara per fondi scuri (marchio crema, grani bordeaux).

## Iconografia e immagini

- Icone di categoria disegnate a tratto (stroke 1,7, griglia 24 px), originali.
- Le card usano **motivi geometrici SVG generati dal codice** (barre e grani), deterministici per ogni
  contenuto: nessuna foto stock, nessuna illustrazione di terzi.
- Eventuali immagini future: solo con licenza libera, attribuzione e registrazione in `docs/CREDITS.md`.

## Tono di voce

Vedi `docs/STYLE_GUIDE.md`: chiaro, neutrale, concreto, onesto sui limiti, mai promozionale.

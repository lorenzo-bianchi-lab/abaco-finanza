#!/usr/bin/env node
/**
 * Genera docs/CONTENT_PLAN.md da src/data/content-plan.json.
 * Lo stato è calcolato dai file presenti in src/content (pubblicato / bozza / da scrivere).
 * Uso: node scripts/gen-content-plan.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { readContentFiles, countWords } from './lib/content-files.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const plan = JSON.parse(readFileSync(`${ROOT}src/data/content-plan.json`, 'utf8'));
const files = readContentFiles();
const CAT = {
  investimenti: 'Investimenti', 'finanza-personale': 'Finanza personale', economia: 'Economia',
  'mercati-e-trading': 'Mercati e trading', 'banca-e-pagamenti': 'Banca e pagamenti', criptovalute: 'Criptovalute',
  fisco: 'Fisco', 'finanza-aziendale': 'Finanza aziendale',
};
const PRIO = { 1: 'Alta', 2: 'Media', 3: 'Bassa' };

const status = (item) => {
  const f = files.find((x) => x.type === item.type && x.slug === item.slug);
  if (!f) return 'Da scrivere';
  if (f.data.draft) return 'Bozza';
  return f.data.needsFactCheck ? 'Pubblicato (pilota) · fact-check aperto' : 'Pubblicato (pilota)';
};
const urlOf = (i) => (i.type === 'term' ? `/termini/${i.slug}/` : `/${i.category}/${i.slug}/`);

const rows = plan.items.map((item, idx) => `| ${idx + 1} | ${item.title} | ${item.type === 'term' ? 'Termine' : 'Guida'} | ${CAT[item.category]} | \`${item.slug}\` | ${PRIO[item.priority]} | ${status(item)} |`);
const byCat = Object.keys(CAT).map((c) => {
  const items = plan.items.filter((i) => i.category === c);
  return `| ${CAT[c]} | ${items.filter((i) => i.type === 'term').length} | ${items.filter((i) => i.type === 'guide').length} | ${items.length} |`;
});
const published = plan.items.filter((i) => status(i).startsWith('Pubblicato'));

const md = `# Piano editoriale — 100 contenuti

> File generato da \`scripts/gen-content-plan.mjs\` a partire da \`src/data/content-plan.json\` (fonte unica).
> Non modificare a mano: aggiorna il JSON e rigenera con \`npm run content-plan\`.
> Ultima generazione: ${new Date().toISOString().slice(0, 10)}.

## Criteri

- **Fondamentali prima di tutto**: i concetti senza i quali non si capiscono gli altri (azione, obbligazione, inflazione, interesse composto…) hanno priorità alta.
- **Domande più frequenti**: temi che un risparmiatore italiano incontra davvero (conto corrente, mutuo, TFR, fondo pensione, tassazione degli investimenti, 730).
- **Taglio italiano ed europeo**: strumenti (BTP, PAC, regime amministrato), istituzioni (BCE, Banca d'Italia, Consob, COVIP) e norme (MiCA, previdenza complementare) del nostro contesto.
- **Rete di collegamenti**: ogni guida si appoggia a 3-6 voci del dizionario dello stesso piano, per costruire link interni abbondanti.
- **Equilibrio tra categorie**: ogni categoria ha almeno 3 termini e 3 guide, con più peso a investimenti ed economia.

Priorità: **Alta** = da pubblicare nelle fasi 1-2; **Media** = fasi 2-3; **Bassa** = fase 3 o successive.

## Riepilogo

| Categoria | Termini | Guide | Totale |
|---|---:|---:|---:|
${byCat.join('\n')}
| **Totale** | **${plan.items.filter((i) => i.type === 'term').length}** | **${plan.items.filter((i) => i.type === 'guide').length}** | **${plan.items.length}** |

Pubblicati: **${published.length}** su ${plan.items.length}.

## Elenco completo

| # | Titolo | Tipo | Categoria | Slug | Priorità | Stato |
|---:|---|---|---|---|---|---|
${rows.join('\n')}

## Contenuti pubblicati

| Titolo | URL | Parole | Fact-check |
|---|---|---:|---|
${published
  .map((i) => {
    const f = files.find((x) => x.type === i.type && x.slug === i.slug);
    const d = f.data;
    const words = countWords(f.body) + countWords([d.bottomLine ?? '', ...(d.faq ?? []).flatMap((q) => [q.question, q.answer]), ...(d.keyTakeaways ?? [])].join(' '));
    return `| ${i.title} | \`${urlOf(i)}\` | ${words} | ${d.needsFactCheck ? 'Da completare' : 'Ok'} |`;
  })
  .join('\n')}
`;

writeFileSync(`${ROOT}docs/CONTENT_PLAN.md`, md);
console.log(`docs/CONTENT_PLAN.md generato (${plan.items.length} voci, ${published.length} pubblicate).`);

#!/usr/bin/env node
/**
 * Report redazionale dei contenuti: parole, struttura, frontmatter.
 * Uso: node scripts/content-stats.mjs [--strict]
 * Con --strict esce con codice 1 se un contenuto viola le regole della STYLE_GUIDE.
 */
import { countWords, readContentFiles } from './lib/content-files.mjs';

const RANGES = { term: [800, 1500], guide: [1500, 2500] };
const strict = process.argv.includes('--strict');
let problems = 0;

const rows = readContentFiles().map((f) => {
  const d = f.data;
  const body = countWords(f.body);
  const extra = countWords(
    [d.bottomLine ?? '', ...(d.faq ?? []).flatMap((q) => [q.question, q.answer]), ...(d.keyTakeaways ?? [])].join(' '),
  );
  const total = body + extra;
  const [min, max] = RANGES[f.type];
  const issues = [];
  if (total < min || total > max) issues.push(`parole ${total} fuori da ${min}-${max}`);
  if ((d.description ?? '').length > 160) issues.push(`description ${d.description.length} > 160`);
  if (!d.keyTakeaways || d.keyTakeaways.length < 3 || d.keyTakeaways.length > 5) issues.push('keyTakeaways deve avere 3-5 punti');
  if (f.type === 'term' && (!d.faq || d.faq.length < 3 || d.faq.length > 5)) issues.push('FAQ termine: 3-5 domande');
  if (!/<KeyTakeaways/.test(f.body)) issues.push('manca <KeyTakeaways items={frontmatter.keyTakeaways} /> nel corpo');
  if (/^#\s/m.test(f.body)) issues.push('H1 nel corpo (il titolo è già H1)');
  if (!d.sources?.length) issues.push('nessuna fonte');
  if (issues.length) problems++;
  return { file: f.path, type: f.type, body, total, factCheck: d.needsFactCheck ? 'SÌ' : 'no', draft: d.draft ? 'SÌ' : 'no', issues: issues.join('; ') || 'ok' };
});

console.table(rows);
console.log(`${rows.length} contenuti, ${problems} con segnalazioni.`);
if (strict && problems) process.exit(1);

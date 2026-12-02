#!/usr/bin/env node
/**
 * Editorial report on content files: word counts, structure, frontmatter.
 * Usage: node scripts/content-stats.mjs [--strict] [slug ...]   (with slugs, reports only those)
 * With --strict it exits with code 1 if any file breaks the STYLE_GUIDE rules.
 */
import { countWords, readContentFiles } from './lib/content-files.mjs';

const RANGES = { term: [800, 1500], guide: [1500, 2500] };
const strict = process.argv.includes('--strict');
let problems = 0;

const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const rows = readContentFiles()
  .filter((f) => !only.length || only.includes(f.slug))
  .map((f) => {
  const d = f.data;
  const body = countWords(f.body);
  const extra = countWords(
    [d.bottomLine ?? '', ...(d.faq ?? []).flatMap((q) => [q.question, q.answer]), ...(d.keyTakeaways ?? [])].join(' '),
  );
  const total = body + extra;
  const [min, max] = RANGES[f.type];
  const issues = [];
  if (total < min || total > max) issues.push(`${total} words, outside ${min}-${max}`);
  if ((d.description ?? '').length > 160) issues.push(`description ${d.description.length} > 160 chars`);
  if (!d.keyTakeaways || d.keyTakeaways.length < 3 || d.keyTakeaways.length > 5) issues.push('keyTakeaways must have 3-5 items');
  if (f.type === 'term' && (!d.faq || d.faq.length < 3 || d.faq.length > 5)) issues.push('term FAQ: 3-5 questions');
  if (!/<KeyTakeaways/.test(f.body)) issues.push('missing <KeyTakeaways items={frontmatter.keyTakeaways} /> in body');
  if (f.type === 'term' && !/^## What Is /m.test(f.body)) issues.push('term must open with "## What Is ...?"');
  if (/^#\s/m.test(f.body)) issues.push('H1 in body (the title is already the H1)');
  if (!d.sources?.length) issues.push('no sources');
  if (issues.length) problems++;
  return { file: f.path, type: f.type, body, total, factCheck: d.needsFactCheck ? 'YES' : 'no', draft: d.draft ? 'YES' : 'no', issues: issues.join('; ') || 'ok' };
});

console.table(rows);
console.log(`${rows.length} content files, ${problems} with issues.`);
if (strict && problems) process.exit(1);

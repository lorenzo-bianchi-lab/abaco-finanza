import plan from '@/data/content-plan.json';
import { getTerms, type TermEntry } from './content';
import { ALPHABET, initialOf } from './format';

export interface CrossRef {
  label: string;
  target: TermEntry;
}
export interface LetterGroup {
  letter: string;
  terms: TermEntry[];
  refs: CrossRef[];
  planned: { title: string; slug: string }[];
}

/**
 * A-Z dictionary structure: published entries, cross-references from synonyms
 * (e.g. "PE ratio → Price-to-Earnings (P/E) Ratio") and planned entries.
 */
export async function buildDictionary(): Promise<Map<string, LetterGroup>> {
  const terms = await getTerms();
  const published = new Set(terms.map((t) => t.id));
  const groups = new Map<string, LetterGroup>();
  const get = (l: string) => {
    if (!groups.has(l)) groups.set(l, { letter: l, terms: [], refs: [], planned: [] });
    return groups.get(l)!;
  };

  for (const t of terms) {
    const l = initialOf(t.data.title);
    get(l).terms.push(t);
    for (const alias of t.data.aka) {
      const al = initialOf(alias);
      if (al !== l && alias.length <= 32) get(al).refs.push({ label: alias, target: t });
    }
  }
  for (const item of plan.items) {
    if (item.type !== 'term' || published.has(item.slug)) continue;
    get(initialOf(item.title)).planned.push({ title: item.title, slug: item.slug });
  }
  for (const g of groups.values()) {
    g.refs.sort((a, b) => a.label.localeCompare(b.label, 'en'));
    g.planned.sort((a, b) => a.title.localeCompare(b.title, 'en'));
  }
  return new Map(ALPHABET.filter((l) => groups.has(l)).map((l) => [l, groups.get(l)!]));
}

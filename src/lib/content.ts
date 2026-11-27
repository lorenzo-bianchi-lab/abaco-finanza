import { getCollection, type CollectionEntry } from 'astro:content';
import { countWords, initialOf, readingTime } from './format';
import { guidePath, termPath } from './url';

export type TermEntry = CollectionEntry<'termini'>;
export type GuideEntry = CollectionEntry<'guide'>;
export type AnyEntry = TermEntry | GuideEntry;

/** Nasconde le bozze in produzione, le mostra in sviluppo. */
const isVisible = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.PROD ? !data.draft : true;

const byDateDesc = (a: AnyEntry, b: AnyEntry) =>
  (b.data.updatedAt ?? b.data.publishedAt).getTime() -
  (a.data.updatedAt ?? a.data.publishedAt).getTime();

export async function getTerms(): Promise<TermEntry[]> {
  const terms = await getCollection('termini', isVisible);
  return terms.sort((a, b) => a.data.title.localeCompare(b.data.title, 'it'));
}

export async function getGuides(): Promise<GuideEntry[]> {
  const guides = await getCollection('guide', isVisible);
  return guides.sort(byDateDesc);
}

export async function getAllContent(): Promise<AnyEntry[]> {
  const [terms, guides] = await Promise.all([getTerms(), getGuides()]);
  return [...guides, ...terms].sort(byDateDesc);
}

export function entryPath(entry: AnyEntry): string {
  return entry.collection === 'termini'
    ? termPath(entry.id)
    : guidePath(entry.data.category, entry.id);
}

export function entryReadingTime(entry: AnyEntry): number {
  return readingTime(countWords(entry.body));
}

export function entryTypeLabel(entry: AnyEntry): string {
  return entry.collection === 'termini' ? 'Dizionario' : 'Guida';
}

/** Raggruppa i termini per iniziale (A-Z). */
export function groupByLetter(terms: TermEntry[]): Map<string, TermEntry[]> {
  const map = new Map<string, TermEntry[]>();
  for (const t of terms) {
    const l = initialOf(t.data.title);
    if (!map.has(l)) map.set(l, []);
    map.get(l)!.push(t);
  }
  return map;
}

/** Risolve gli slug di relatedTerms; ignora (e segnala) quelli non pubblicati. */
export async function resolveRelatedTerms(slugs: string[], selfId?: string): Promise<TermEntry[]> {
  const terms = await getTerms();
  const found: TermEntry[] = [];
  for (const slug of slugs) {
    if (slug === selfId) continue;
    const t = terms.find((x) => x.id === slug);
    if (t) found.push(t);
    else if (import.meta.env.DEV) console.warn(`[relatedTerms] termine non ancora pubblicato: ${slug}`);
  }
  return found;
}

/** Articoli correlati: stessa categoria o tag in comune, esclusa la pagina corrente. */
export async function getRelatedContent(entry: AnyEntry, limit = 3): Promise<AnyEntry[]> {
  const all = await getAllContent();
  const tags = new Set(entry.data.tags);
  return all
    .filter((e) => !(e.collection === entry.collection && e.id === entry.id))
    .map((e) => {
      let score = 0;
      if (e.data.category === entry.data.category) score += 2;
      score += e.data.tags.filter((t) => tags.has(t)).length;
      if (e.collection === 'guide') score += 0.5;
      return { e, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.e);
}

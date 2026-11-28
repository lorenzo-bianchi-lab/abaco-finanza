import { CATEGORIES } from '@/data/categories';
import { getAllContent } from './content';

export const PAGE_SIZE = 12;

/** Data for category pages (page 1 and following). */
export async function categoryPages() {
  const all = await getAllContent();
  const publishedSlugs = new Set(all.map((e) => `${e.collection === 'terms' ? 'term' : 'guide'}:${e.id}`));
  return CATEGORIES.flatMap((category) => {
    // Guides first, then terms; newest first within each group.
    const items = all
      .filter((e) => e.data.category === category.slug)
      .sort((a, b) => (a.collection === b.collection ? 0 : a.collection === 'guides' ? -1 : 1));
    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    return Array.from({ length: totalPages }, (_, i) => ({
      category,
      page: i + 1,
      totalPages,
      totalCount: items.length,
      entries: items.slice(i * PAGE_SIZE, (i + 1) * PAGE_SIZE),
      publishedSlugs,
    }));
  });
}

import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@/site.config';
import { getCategory } from '@/data/categories';
import { entryPath, entryTypeLabel, getAllContent } from '@/lib/content';
import { url } from '@/lib/url';

export async function GET(context: APIContext) {
  const items = await getAllContent();
  return rss({
    title: `${SITE.name} — educazione finanziaria`,
    description: SITE.description,
    site: new URL(url('/'), context.site).toString(),
    items: items.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      link: url(entryPath(e)),
      pubDate: e.data.publishedAt,
      categories: [entryTypeLabel(e), getCategory(e.data.category).name],
      author: SITE.author.name,
    })),
    customData: `<language>it-it</language>`,
    trailingSlash: true,
  });
}

/**
 * hast plugin for Sätteri (Astro 7's default Markdown engine).
 *
 * In Markdown/MDX content, internal links are written from the site root
 * (e.g. "/terms/etf/"). In production the site lives under a sub-path
 * (base, e.g. "/abaco-finanza"): this plugin prefixes every href that starts
 * with "/".
 *
 * @param {string} base
 */
export function baseLinksPlugin(base) {
  const prefix = (base ?? '').replace(/\/$/, '');
  return {
    name: 'abaco-base-links',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        if (!prefix) return;
        const href = node.properties?.href;
        if (
          typeof href === 'string' &&
          href.startsWith('/') &&
          !href.startsWith('//') &&
          !href.startsWith(prefix + '/')
        ) {
          ctx.setProperty(node, 'href', prefix + href);
        }
      },
    },
  };
}

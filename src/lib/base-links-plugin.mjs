/**
 * Plugin hast per Sätteri (motore Markdown predefinito di Astro 7).
 *
 * Nei contenuti Markdown/MDX i link interni si scrivono a partire dalla radice
 * del sito (es. "/termini/etf/"). In produzione il sito vive sotto un
 * sottopercorso (base, es. "/abaco-finanza"): qui aggiungiamo il prefisso a
 * tutti gli href che iniziano con "/".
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

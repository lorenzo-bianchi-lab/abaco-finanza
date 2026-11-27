/**
 * Tassonomia editoriale. Lo slug della categoria è anche il primo segmento
 * dell'URL delle guide: /[categoria]/[slug]/.
 * Le icone sono tracciati SVG originali (viewBox 0 0 24 24, stroke).
 */
export interface Subcategory {
  slug: string;
  name: string;
}

export interface Category {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: string;
  subcategories: Subcategory[];
}

export const CATEGORIES = [
  {
    slug: 'investimenti',
    name: 'Investimenti',
    short: 'Investimenti',
    description:
      'Azioni, obbligazioni, fondi ed ETF: come funzionano gli strumenti, come si valutano e come si costruisce un portafoglio.',
    icon: 'M4 19h16M6 16V10m4 6V6m4 10v-4m4 4V8',
    subcategories: [
      { slug: 'azioni', name: 'Azioni' },
      { slug: 'obbligazioni', name: 'Obbligazioni' },
      { slug: 'fondi-ed-etf', name: 'Fondi ed ETF' },
      { slug: 'portafoglio', name: 'Gestione del portafoglio' },
      { slug: 'valutazione', name: 'Valutazione e indicatori' },
    ],
  },
  {
    slug: 'finanza-personale',
    name: 'Finanza personale',
    short: 'Finanza personale',
    description:
      'Budget, risparmio, debiti, previdenza e assicurazioni: gli strumenti per gestire con consapevolezza le finanze di tutti i giorni.',
    icon: 'M4 9h16v10H4zM8 9V6a4 4 0 0 1 8 0v3m-4 4v3',
    subcategories: [
      { slug: 'risparmio', name: 'Risparmio e budget' },
      { slug: 'previdenza', name: 'Previdenza e pensioni' },
      { slug: 'credito', name: 'Prestiti e mutui' },
      { slug: 'assicurazioni', name: 'Assicurazioni' },
    ],
  },
  {
    slug: 'economia',
    name: 'Economia',
    short: 'Economia',
    description:
      'Inflazione, PIL, politica monetaria e fiscale: i concetti per leggere le notizie economiche e capire il ciclo.',
    icon: 'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0m9-9v18M3.6 9h16.8M3.6 15h16.8',
    subcategories: [
      { slug: 'macroeconomia', name: 'Macroeconomia' },
      { slug: 'politica-monetaria', name: 'Politica monetaria' },
      { slug: 'politica-fiscale', name: 'Finanza pubblica' },
      { slug: 'indicatori', name: 'Indicatori economici' },
    ],
  },
  {
    slug: 'mercati-e-trading',
    name: 'Mercati e trading',
    short: 'Mercati',
    description:
      'Come funzionano borse, indici, ordini e derivati, e quali rischi comporta l’operatività sui mercati.',
    icon: 'M3 17l5-5 4 4 8-8m0 0h-5m5 0v5',
    subcategories: [
      { slug: 'borsa', name: 'Borsa e indici' },
      { slug: 'ordini', name: 'Ordini e operatività' },
      { slug: 'derivati', name: 'Derivati' },
      { slug: 'analisi', name: 'Analisi dei mercati' },
    ],
  },
  {
    slug: 'banca-e-pagamenti',
    name: 'Banca e pagamenti',
    short: 'Banca',
    description:
      'Conti, carte, bonifici, tassi e tutele per i clienti bancari: come funziona il sistema dei pagamenti.',
    icon: 'M3 10l9-6 9 6M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18',
    subcategories: [
      { slug: 'conti-e-carte', name: 'Conti e carte' },
      { slug: 'pagamenti', name: 'Pagamenti' },
      { slug: 'tassi', name: 'Tassi e costi' },
      { slug: 'tutele', name: 'Tutele del cliente' },
    ],
  },
  {
    slug: 'criptovalute',
    name: 'Criptovalute',
    short: 'Cripto',
    description:
      'Blockchain, bitcoin, stablecoin e regole europee sulle cripto-attività, con un’attenzione particolare ai rischi.',
    icon: 'M7 4h10l4 8-4 8H7l-4-8zm2 8h6m-3-3v6',
    subcategories: [
      { slug: 'fondamenti', name: 'Fondamenti' },
      { slug: 'stablecoin', name: 'Stablecoin' },
      { slug: 'regolamentazione', name: 'Regolamentazione' },
    ],
  },
  {
    slug: 'fisco',
    name: 'Fisco',
    short: 'Fisco',
    description:
      'Tassazione di redditi, rendite finanziarie e immobili in Italia: concetti, adempimenti e scadenze principali.',
    icon: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5',
    subcategories: [
      { slug: 'redditi', name: 'Imposte sui redditi' },
      { slug: 'investimenti', name: 'Fisco e investimenti' },
      { slug: 'dichiarazione', name: 'Dichiarazione dei redditi' },
    ],
  },
  {
    slug: 'finanza-aziendale',
    name: 'Finanza aziendale',
    short: 'Finanza aziendale',
    description:
      'Bilancio, indicatori, valutazione d’impresa e struttura del capitale: la finanza vista dal lato delle aziende.',
    icon: 'M4 21V8l8-5 8 5v13M9 21v-6h6v6M9 11h.01M15 11h.01',
    subcategories: [
      { slug: 'bilancio', name: 'Bilancio' },
      { slug: 'indici', name: 'Indici di bilancio' },
      { slug: 'valutazione', name: 'Valutazione d’impresa' },
      { slug: 'capitale', name: 'Struttura del capitale' },
    ],
  },
] as const satisfies readonly Category[];

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

export function getCategory(slug: string): Category {
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) throw new Error(`Categoria sconosciuta: ${slug}`);
  return cat;
}

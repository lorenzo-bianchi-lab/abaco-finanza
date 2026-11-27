/**
 * Configurazione centrale del sito. Ogni dato "anagrafico" del progetto
 * (nome, autore, URL, repository) si modifica SOLO qui.
 */
export const SITE = {
  name: 'Abaco',
  tagline: 'Capire la finanza, un concetto alla volta',
  description:
    "Abaco è un portale indipendente di educazione finanziaria: dizionario dei termini e guide pratiche su investimenti, risparmio, economia e fisco, spiegati in modo chiaro.",
  locale: 'it-IT',
  lang: 'it',
  author: {
    name: 'Lorenzo Bianchi',
    slug: 'lorenzo-bianchi',
  },
  /** Byline standard: non inventare autori o revisori. */
  byline: 'A cura di Lorenzo Bianchi · Redazione Abaco',
  repoUrl: 'https://github.com/lorenzo-bianchi-lab/abaco-finanza',
  issuesUrl: 'https://github.com/lorenzo-bianchi-lab/abaco-finanza/issues',
  /** Email di contatto: da definire con il titolare. null = non mostrare link mailto. */
  contactEmail: null as string | null,
  /** Anno di avvio del progetto (copyright). */
  startYear: 2026,
  disclaimer:
    'Contenuto a scopo esclusivamente educativo e informativo: non costituisce consulenza finanziaria, legale o fiscale né sollecitazione all’investimento.',
} as const;

export type Site = typeof SITE;

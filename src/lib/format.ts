const dateFmt = new Intl.DateTimeFormat('it-IT', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Rome',
});

export function formatDate(d: Date): string {
  return dateFmt.format(d);
}

export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/**
 * Conta le parole del corpo testuale (esclusi tag MDX, import, codice e
 * sintassi Markdown) e stima il tempo di lettura a 200 parole/minuto.
 */
export function countWords(body = ''): number {
  const text = body
    .replace(/^import .*$/gm, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/[#>*_`|[\]()-]/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ');
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

export function readingTime(words: number): number {
  return Math.max(1, Math.round(words / 200));
}

/** Prima lettera "normalizzata" per il dizionario A-Z (accenti rimossi). */
export function initialOf(title: string): string {
  const first = title
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim()
    .charAt(0)
    .toUpperCase();
  return /[A-Z]/.test(first) ? first : '#';
}

export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

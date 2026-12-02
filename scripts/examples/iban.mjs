// Numeric examples in the "IBAN (International Bank Account Number)" term (src/content/terms/iban.mdx).
// The IBAN is fictional: random CIN letter X, ABI 12345, CAB 67890, account 000000123456.
// Mod-97 check as in ISO 13616 (ISO 7064 MOD 97-10).
const toDigits = (s) =>
  s
    .toUpperCase()
    .split('')
    .map((c) => (/[A-Z]/.test(c) ? String(c.charCodeAt(0) - 55) : c))
    .join('');
const mod97 = (num) => [...num].reduce((r, d) => (r * 10 + Number(d)) % 97, 0);
const rearranged = (iban) => toDigits(iban.slice(4) + iban.slice(0, 4));

const BBAN = 'X' + '12345' + '67890' + '000000123456';
const placeholder = toDigits(BBAN + 'IT00');
const IBAN = 'IT90' + BBAN;

export default [
  { id: 'bban-length', text: 'BBAN has 23 characters', compute: () => BBAN.length, expected: 23 },
  { id: 'iban-length', text: 'Italian IBAN has 27 characters', compute: () => IBAN.length, expected: 27 },
  { id: 'layout-sum', text: '2 + 2 + 1 + 5 + 5 + 12 = 27', compute: () => 2 + 2 + 1 + 5 + 5 + 12, expected: 27 },
  { id: 'letter-x', text: 'X = 33', compute: () => Number(toDigits('X')), expected: 33 },
  { id: 'letter-i', text: 'I = 18', compute: () => Number(toDigits('I')), expected: 18 },
  { id: 'letter-t', text: 'T = 29', compute: () => Number(toDigits('T')), expected: 29 },
  { id: 'letter-z', text: 'Z = 35', compute: () => Number(toDigits('Z')), expected: 35 },
  { id: 'converted', text: 'Converted number is 331234567890000000123456182900', compute: () => Number(placeholder === '331234567890000000123456182900'), expected: 1 },
  { id: 'chunk-1', text: '331234567 mod 97 = 34', compute: () => 331234567 % 97, expected: 34 },
  { id: 'chunk-2', text: '348900000 mod 97 = 21', compute: () => 348900000 % 97, expected: 21 },
  { id: 'chunk-3', text: '210012345 mod 97 = 70', compute: () => 210012345 % 97, expected: 70 },
  { id: 'chunk-4', text: '706182900 mod 97 = 8', compute: () => 706182900 % 97, expected: 8 },
  { id: 'chunks-equal-full', text: 'Chunked remainder equals remainder of the full number (8)', compute: () => mod97(placeholder), expected: 8 },
  { id: 'check-digits', text: 'Check digits: 98 − 8 = 90', compute: () => 98 - mod97(placeholder), expected: 90 },
  { id: 'rearranged-valid', text: 'Rearranged IBAN is 331234567890000000123456182990', compute: () => Number(rearranged(IBAN) === '331234567890000000123456182990'), expected: 1 },
  { id: 'valid', text: 'IT90 X123 4567 8900 0000 0123 456: remainder 1', compute: () => mod97(rearranged(IBAN)), expected: 1 },
  { id: 'typo-last', text: 'Last digit mistyped as 7: remainder 28', compute: () => mod97(rearranged('IT90X1234567890000000123457')), expected: 28 },
  { id: 'swap-last', text: 'Last two digits swapped: remainder 50', compute: () => mod97(rearranged('IT90X1234567890000000123465')), expected: 50 },
  { id: 'swap-abi', text: 'First two ABI digits swapped: remainder 86', compute: () => mod97(rearranged('IT90X2134567890000000123456')), expected: 86 },
];

import siteContent from './site_content.json';
import lettersFull from './letters-full.json';

export type Lang = 'ro' | 'en';

export interface Brand {
  title_ro: string;
  title_en: string;
  subtitle_ro: string;
  subtitle_en: string;
  tagline_ro: string;
  tagline_en: string;
  author: string;
  imprint_ro: string;
  imprint_en: string;
  epigraph_ro: string;
  epigraph_en: string;
}

export interface Book {
  i: number;
  name_ro: string;
  name_en: string;
}

export interface Letter {
  n: string;
  book: number;
  book_ro: string;
  book_en: string;
  title_ro: string;
  title_en: string;
  maxim_ro: string;
  maxim_en: string;
  practice_ro: string;
  practice_en: string;
}

export interface Situation {
  key: string;
  ro: string;
  en: string;
  n: string;
}

export interface LetterFull {
  n: string;
  title_ro: string;
  title_en: string;
  body_ro: string[];
  body_en: string[];
}

interface SiteContent {
  brand: Brand;
  books: Book[];
  letters: Letter[];
  situations: Situation[];
}

const content = siteContent as SiteContent;

export const brand = content.brand;
export const books = content.books;
export const letters = content.letters;
export const situations = content.situations;
export const lettersFullData = lettersFull as LetterFull[];

// Roman numeral order, used for sequential navigation.
export const ROMAN_ORDER = letters.map((l) => l.n);

export function getLetter(n: string): Letter | undefined {
  return letters.find((l) => l.n === n);
}

export function getLetterFull(n: string): LetterFull | undefined {
  return lettersFullData.find((l) => l.n === n);
}

export function getBook(i: number): Book | undefined {
  return books.find((b) => b.i === i);
}

/** Localised field accessor: pick(letter, 'title', lang) -> letter.title_ro|en */
export function pick<T extends object>(obj: T, base: string, lang: Lang): string {
  const value = (obj as Record<string, unknown>)[`${base}_${lang}`];
  return typeof value === 'string' ? value : '';
}

/** Deterministic index from the calendar day — same for everyone on a given day. */
export function dayIndex(modulo: number, date = new Date()): number {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const now = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const dayOfYear = Math.floor((now - start) / 86_400_000);
  return ((dayOfYear % modulo) + modulo) % modulo;
}

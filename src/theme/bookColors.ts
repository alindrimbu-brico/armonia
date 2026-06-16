// Each of the three Books maps to a chromatic "movement".
export interface BookPalette {
  a: string; // primary accent
  b: string; // secondary accent
  soft: string; // translucent wash
}

export const BOOK_PALETTES: Record<number, BookPalette> = {
  1: { a: '#7E8C53', b: '#B08A52', soft: 'rgba(126, 140, 83, 0.14)' }, // sage + gold
  2: { a: '#D2683F', b: '#8A4F6D', soft: 'rgba(210, 104, 63, 0.14)' }, // terracotta + plum
  3: { a: '#3F8C8A', b: '#E8A02D', soft: 'rgba(63, 140, 138, 0.14)' }, // lagoon + marigold
};

export function bookPalette(book: number): BookPalette {
  return BOOK_PALETTES[book] ?? BOOK_PALETTES[1];
}

// The full accent set, used by the generative field and the maxim garden.
export const ACCENTS = ['#E8A02D', '#D2683F', '#7E8C53', '#3F8C8A', '#8A4F6D', '#6E86C4'];

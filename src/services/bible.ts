import { BIBLE_TEXT } from '@/data/biblia';
import { BOOKS } from '@/constants/books';
import type { Book, Verse } from '@/types/bible';

export interface ChapterRef {
  book: Book;
  chapter: number;
}

export function getBook(id: string): Book | undefined {
  return BOOKS.find((book) => book.id === id);
}

export function getChapter({ book, chapter }: ChapterRef): Verse[] {
  const verses = BIBLE_TEXT[book.id]()[chapter - 1] ?? [];
  return verses.map((text, index) => ({
    id: `${book.id}-${chapter}-${index + 1}`,
    text,
    reference: `${book.name} ${chapter}:${index + 1}`,
  }));
}

/** Capítulo anterior (-1) ou próximo (1), passando de um livro para o outro. */
export function getNeighbor({ book, chapter }: ChapterRef, step: 1 | -1): ChapterRef | undefined {
  const target = chapter + step;
  if (target >= 1 && target <= book.chapters) return { book, chapter: target };
  const other = BOOKS[BOOKS.indexOf(book) + step];
  return other && { book: other, chapter: step === 1 ? 1 : other.chapters };
}

/** "1-joao-4-19" → livro, capítulo e versículo; undefined se não existir. */
export function parseVerseId(id: string): (ChapterRef & { verse: number }) | undefined {
  const match = id.match(/^(.+)-(\d+)-(\d+)$/);
  const book = match && getBook(match[1]);
  if (!match || !book) return undefined;
  const chapter = Number(match[2]);
  return chapter >= 1 && chapter <= book.chapters ? { book, chapter, verse: Number(match[3]) } : undefined;
}

export function getVerse(id: string): Verse | undefined {
  const ref = parseVerseId(id);
  return ref && getChapter(ref)[ref.verse - 1];
}

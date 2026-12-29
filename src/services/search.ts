import { BOOKS } from '@/constants/books';
import { BIBLE_TEXT } from '@/data/biblia';
import { getChapter, type ChapterRef } from '@/services/bible';
import type { Book, Verse } from '@/types/bible';

/** Mais do que isso ninguém lê, e a lista ficaria pesada. */
export const MAX_VERSES = 100;

export interface SearchResults {
  books: Book[];
  /** Capítulo pedido, como em "Salmos 23". */
  chapter?: ChapterRef;
  verses: Verse[];
  /** Quantos versículos foram encontrados, mesmo os que passam de MAX_VERSES. */
  total: number;
}

/** Ignora acentos e maiúsculas: "genesis" encontra "Gênesis". */
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Só palavras, separadas por um espaço e com espaço nas pontas. */
const toWords = (text: string) => ` ${normalize(text).replace(/[^a-z0-9]+/g, ' ').trim()} `;

/** Texto pronto para comparar, um item por versículo. Fica guardado depois da primeira busca. */
const indexes = new Map<string, string[]>();

function getIndex(book: Book): string[] {
  let index = indexes.get(book.id);
  if (!index) {
    // Normalizar o livro de uma vez é bem mais rápido no celular do que versículo por versículo.
    const lines = BIBLE_TEXT[book.id]().map((verses) => verses.join('\n')).join('\n');
    index = normalize(lines).split('\n').map((line) => ` ${line.replace(/[^a-z0-9]+/g, ' ').trim()} `);
    indexes.set(book.id, index);
  }
  return index;
}

/** Entende "João 3", "joão 3:16", "salmo 23" e "1 coríntios 13 4". */
function findReference(query: string): (ChapterRef & { verse?: number }) | undefined {
  const match = normalize(query).trim().match(/^(\d?\s*[a-z][a-z\s]*?)\s*(\d+)(?:\s*[:.,\s]\s*(\d+))?$/);
  if (!match) return undefined;
  const name = match[1].replace(/^(\d)\s*/, '$1 ');
  const book =
    BOOKS.find((item) => normalize(item.name) === name) ??
    BOOKS.find((item) => normalize(item.name).startsWith(name));
  const chapter = Number(match[2]);
  if (!book || chapter < 1 || chapter > book.chapters) return undefined;
  return { book, chapter, verse: match[3] ? Number(match[3]) : undefined };
}

const pause = () => new Promise((resolve) => setTimeout(resolve, 0));

/**
 * Procura uma referência, nomes de livros e palavras na Bíblia inteira.
 * Devolve null se `isCancelled` avisar que a busca não interessa mais.
 */
export async function searchBible(query: string, isCancelled: () => boolean): Promise<SearchResults | null> {
  const phrase = toWords(query);
  const words = phrase.trim().split(' ').filter(Boolean);
  if (words.length === 0) return { books: [], verses: [], total: 0 };

  const reference = findReference(query);
  if (reference) {
    const verse = reference.verse && getChapter(reference)[reference.verse - 1];
    const verses = verse && verse.text ? [verse] : [];
    return { books: [], chapter: reference, verses, total: verses.length };
  }

  // Primeiro a frase exata; depois os versículos que têm todas as palavras, em qualquer ordem.
  const exact: [Book, number][] = [];
  const others: [Book, number][] = [];
  for (const book of BOOKS) {
    // Uma pausa por livro deixa a tela responder enquanto procura.
    await pause();
    if (isCancelled()) return null;
    getIndex(book).forEach((line, position) => {
      if (line.includes(phrase)) exact.push([book, position]);
      else if (words.every((word) => line.includes(` ${word}`))) others.push([book, position]);
    });
  }

  const found = [...exact, ...others];
  return {
    books: BOOKS.filter((book) => toWords(book.name).includes(phrase.trimEnd())),
    verses: found.slice(0, MAX_VERSES).map(([book, position]) => verseAt(book, position)),
    total: found.length,
  };
}

/** Versículo pela posição contada desde o começo do livro. */
function verseAt(book: Book, position: number): Verse {
  let chapter = 1;
  for (const verses of BIBLE_TEXT[book.id]()) {
    if (position < verses.length) break;
    position -= verses.length;
    chapter++;
  }
  return getChapter({ book, chapter })[position];
}

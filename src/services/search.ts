import { BOOKS } from '@/constants/books';
import { getMessages } from '@/services/messages';
import type { Book, Verse } from '@/types/bible';

export interface SearchResults {
  books: Book[];
  verses: Verse[];
}

/** Ignora acentos e maiúsculas: "genesis" encontra "Gênesis". */
const normalize = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

/**
 * Procura nos nomes dos livros e nas mensagens. É assíncrona para que, no futuro,
 * a busca no texto completo entre aqui sem mudar as telas.
 */
export async function searchBible(query: string): Promise<SearchResults> {
  const term = normalize(query);
  if (!term) return { books: [], verses: [] };

  // "Salmos 23" ou "João 3:16" também devem encontrar o livro.
  const bookTerm = term.replace(/\s+\d+([:.]\d+)?$/, '');
  return {
    books: BOOKS.filter((book) => normalize(book.name).includes(bookTerm)),
    verses: getMessages().filter((verse) => normalize(`${verse.text} ${verse.reference}`).includes(term)),
  };
}

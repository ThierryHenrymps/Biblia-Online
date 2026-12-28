import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BookRow } from '@/components/ui/book-row';
import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';
import { SearchBar } from '@/components/ui/search-bar';
import { VerseCard } from '@/components/ui/verse-card';
import { searchBible, type SearchResults } from '@/services/search';

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { q = '' } = useLocalSearchParams<{ q?: string }>();
  const [query, setQuery] = useState(q);
  const [results, setResults] = useState<SearchResults | null>(null);

  useEffect(() => {
    let current = true;
    searchBible(query).then((found) => {
      if (current) setResults(found);
    });
    return () => {
      current = false;
    };
  }, [query]);

  const isEmpty = results !== null && results.books.length + results.verses.length === 0;

  return (
    <Screen title="Busca Rápida">
      <SearchBar initialValue={q} autoFocus={!q} onSearch={setQuery} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 24 }]}>
        {isEmpty && (
          <EmptyState
            icon="search"
            message={query ? `Nada encontrado para “${query}”.` : 'Digite o nome de um livro ou uma palavra.'}
          />
        )}
        {results?.books.map((book) => <BookRow key={book.id} book={book} />)}
        {results?.verses.map((verse) => <VerseCard key={verse.id} verse={verse} />)}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: 10, paddingTop: 16 },
});

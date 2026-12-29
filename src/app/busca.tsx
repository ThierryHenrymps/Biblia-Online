import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BookRow } from '@/components/ui/book-row';
import { EmptyState } from '@/components/ui/empty-state';
import { PressableScale } from '@/components/ui/pressable-scale';
import { Screen } from '@/components/ui/screen';
import { SearchBar } from '@/components/ui/search-bar';
import { VerseCard } from '@/components/ui/verse-card';
import { colors, fonts, radius } from '@/constants/theme';
import { MAX_VERSES, searchBible, type SearchResults } from '@/services/search';

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { q = '' } = useLocalSearchParams<{ q?: string }>();
  const [query, setQuery] = useState(q);
  const [found, setFound] = useState<{ query: string; results: SearchResults } | null>(null);

  useEffect(() => {
    let cancelled = false;
    searchBible(query, () => cancelled).then((results) => {
      if (results && !cancelled) setFound({ query, results });
    });
    return () => {
      cancelled = true;
    };
  }, [query]);

  // Enquanto a resposta não é da busca atual, ainda está procurando.
  const results = found?.query === query ? found.results : null;
  const chapter = results?.chapter;
  const isEmpty = results !== null && !chapter && results.books.length + results.total === 0;

  return (
    <Screen title="Busca Rápida">
      <SearchBar initialValue={q} autoFocus={!q} onSearch={setQuery} />
      <FlatList
        // A key nova faz cada busca começar do topo.
        key={query}
        data={results?.verses ?? []}
        keyExtractor={(verse) => verse.id}
        renderItem={({ item }) => <VerseCard verse={item} />}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 24 }]}
        ListHeaderComponent={
          <View style={styles.header}>
            {!results && (
              <View style={styles.loading}>
                <ActivityIndicator size="large" color={colors.brown} />
                <Text style={styles.info}>Procurando...</Text>
              </View>
            )}
            {isEmpty && (
              <EmptyState
                icon="search"
                message={query ? `Nada encontrado para “${query}”.` : 'Digite uma palavra, um livro ou um versículo, como João 3:16.'}
              />
            )}
            {chapter && (
              <PressableScale
                style={styles.chapter}
                onPress={() =>
                  router.push({ pathname: '/ler/[book]/[chapter]', params: { book: chapter.book.id, chapter: chapter.chapter } })
                }>
                <Text style={styles.chapterText}>Ler {chapter.book.name} {chapter.chapter}</Text>
              </PressableScale>
            )}
            {results?.books.map((book) => <BookRow key={book.id} book={book} />)}
            {results && !chapter && results.total > 0 && (
              <Text style={styles.info}>
                {results.total === 1 ? '1 versículo encontrado' : `${results.total} versículos encontrados`}
                {results.total > MAX_VERSES && `. Mostrando os ${MAX_VERSES} primeiros.`}
              </Text>
            )}
          </View>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12, paddingTop: 16 },
  header: { gap: 10 },
  loading: { alignItems: 'center', gap: 12, paddingVertical: 48 },
  info: { paddingHorizontal: 6, fontFamily: fonts.semiBold, fontSize: 16, color: colors.darkBrown },
  chapter: { minHeight: 60, alignItems: 'center', justifyContent: 'center', padding: 12, borderRadius: radius.sm, backgroundColor: colors.darkBrown },
  chapterText: { fontFamily: fonts.bold, fontSize: 19, textAlign: 'center', color: colors.cream },
});

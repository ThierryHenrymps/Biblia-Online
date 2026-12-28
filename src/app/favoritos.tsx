import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';
import { VerseCard } from '@/components/ui/verse-card';
import { useFavorites } from '@/hooks/use-favorites';

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const { favorites } = useFavorites();

  return (
    <Screen title="Favoritos">
      <FlatList
        data={favorites}
        keyExtractor={(verse) => verse.id}
        renderItem={({ item }) => <VerseCard verse={item} />}
        ListEmptyComponent={
          <EmptyState icon="bookmark" message="Toque no marcador de um versículo para guardá-lo aqui." />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, paddingBottom: insets.bottom + 24 }}
      />
    </Screen>
  );
}

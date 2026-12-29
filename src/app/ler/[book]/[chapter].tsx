import { useLocalSearchParams, useRouter } from 'expo-router';
import { Bookmark } from 'lucide-react-native';
import { useRef } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View, type ListViewToken } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PressableScale } from '@/components/ui/pressable-scale';
import { Screen } from '@/components/ui/screen';
import { colors, fonts, radius } from '@/constants/theme';
import { useFavorites } from '@/hooks/use-favorites';
import { useFontSize } from '@/hooks/use-font-size';
import { getBook, getChapter, getNeighbor, type ChapterRef } from '@/services/bible';
import { saveLastRead } from '@/services/last-read';
import type { Verse } from '@/types/bible';

// Ficam fora do componente porque a FlatList não aceita que mudem depois de montada.
const VIEWABILITY = { itemVisiblePercentThreshold: 50 };
function rememberPlace({ viewableItems }: { viewableItems: ListViewToken[] }) {
  if (viewableItems.length > 0) saveLastRead(viewableItems[0].item.id);
}

const MAX_SCROLL_TRIES = 20;

/** Leitura de um capítulo. Tocar no versículo salva nos favoritos. */
export default function ReadingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggle } = useFavorites();
  const { fontSize, ready, change, isMin, isMax } = useFontSize();
  const params = useLocalSearchParams<{ book: string; chapter: string; verse?: string }>();
  const list = useRef<FlatList<Verse>>(null);
  /** Capítulo que já foi levado ao versículo pedido, para não puxar a tela de novo. */
  const placed = useRef('');
  const tries = useRef(0);
  const book = getBook(params.book);
  const chapter = Number(params.chapter);

  if (!book || !Number.isInteger(chapter) || chapter < 1 || chapter > book.chapters) {
    return <Screen title="Capítulo não encontrado" />;
  }

  const current: ChapterRef = { book, chapter };
  const verses = getChapter(current);
  const place = `${book.id}-${chapter}-${params.verse ?? ''}`;
  const wanted = Number(params.verse) || 0;
  const target = wanted >= 1 && wanted <= verses.length ? wanted : 1;

  const goToVerse = () => {
    if (placed.current === place) return;
    placed.current = place;
    tries.current = 0;
    if (target > 1) list.current?.scrollToIndex({ index: target - 1, animated: false });
  };

  const open = (target: ChapterRef) =>
    router.setParams({ book: target.book.id, chapter: String(target.chapter), verse: undefined });

  const navButton = (target: ChapterRef | undefined, label: string) =>
    target ? (
      <PressableScale style={styles.nav} onPress={() => open(target)}>
        <Text style={styles.navLabel}>{label}</Text>
        <Text style={styles.navTarget}>{target.book.name} {target.chapter}</Text>
      </PressableScale>
    ) : (
      <View style={styles.navEmpty} />
    );

  return (
    <Screen title={`${book.name} ${chapter}`}>
      <View style={styles.sizes}>
        <PressableScale style={[styles.size, isMin && styles.off]} disabled={isMin} onPress={() => change(-1)} accessibilityLabel="Diminuir a letra">
          <Text style={styles.sizeText} maxFontSizeMultiplier={1.2}>A−</Text>
        </PressableScale>
        <PressableScale style={[styles.size, isMax && styles.off]} disabled={isMax} onPress={() => change(1)} accessibilityLabel="Aumentar a letra">
          <Text style={styles.sizeText} maxFontSizeMultiplier={1.2}>A+</Text>
        </PressableScale>
      </View>
      {ready && <FlatList
        ref={list}
        // A key nova faz cada capítulo começar do topo.
        key={place}
        style={styles.page}
        data={verses}
        // Os versículos têm alturas diferentes: desenha até o pedido para poder rolar até ele.
        initialNumToRender={target + 20}
        onContentSizeChange={goToVerse}
        onScrollToIndexFailed={({ index }) => {
          if (tries.current++ < MAX_SCROLL_TRIES) {
            setTimeout(() => list.current?.scrollToIndex({ index, animated: false }), 50);
          }
        }}
        onViewableItemsChanged={rememberPlace}
        viewabilityConfig={VIEWABILITY}
        extraData={[fontSize, isFavorite]}
        keyExtractor={(verse) => verse.id}
        contentContainerStyle={{ padding: 10, paddingBottom: insets.bottom + 24 }}
        renderItem={({ item, index }) => {
          if (!item.text) {
            return <Text style={styles.missing}>{index + 1} (versículo sem texto nesta tradução)</Text>;
          }
          const saved = isFavorite(item.id);
          return (
            <Pressable
              onPress={() => toggle(item)}
              accessibilityRole="button"
              accessibilityState={{ selected: saved }}
              accessibilityHint={saved ? 'Toque para remover dos favoritos' : 'Toque para salvar nos favoritos'}
              style={[styles.verse, saved && styles.saved, index + 1 === wanted && styles.wanted]}>
              <Text style={[styles.text, { fontSize, lineHeight: fontSize * 1.5 }]}>
                <Text style={styles.number}>{index + 1} </Text>
                {item.text}
              </Text>
              {saved && <Bookmark size={20} color={colors.brown} fill={colors.brown} />}
            </Pressable>
          );
        }}
        ListFooterComponent={
          <View style={styles.footer}>
            {navButton(getNeighbor(current, -1), 'Anterior')}
            {navButton(getNeighbor(current, 1), 'Próximo')}
          </View>
        }
      />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  sizes: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginBottom: 10 },
  size: { width: 60, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm, backgroundColor: colors.brown },
  off: { opacity: 0.4 },
  sizeText: { fontFamily: fonts.bold, fontSize: 20, color: colors.cream },
  page: { flex: 1, borderTopLeftRadius: radius.md, borderTopRightRadius: radius.md, backgroundColor: colors.warmWhite },
  verse: { flexDirection: 'row', gap: 8, paddingHorizontal: 8, paddingVertical: 6, borderRadius: radius.sm },
  saved: { backgroundColor: colors.beige },
  wanted: { borderLeftWidth: 5, borderLeftColor: colors.caramel },
  text: { flex: 1, fontFamily: fonts.regular, color: colors.darkBrown },
  number: { fontFamily: fonts.bold, color: colors.brown },
  missing: { padding: 8, fontFamily: fonts.italic, fontSize: 16, color: colors.textSoft },
  footer: { flexDirection: 'row', gap: 10, marginTop: 20 },
  nav: { flex: 1, minHeight: 64, alignItems: 'center', justifyContent: 'center', padding: 8, borderRadius: radius.sm, backgroundColor: colors.darkBrown },
  navEmpty: { flex: 1 },
  navLabel: { fontFamily: fonts.bold, fontSize: 18, color: colors.cream },
  navTarget: { fontFamily: fonts.regular, fontSize: 15, textAlign: 'center', color: colors.cream },
});

import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PressableScale } from '@/components/ui/pressable-scale';
import { Screen } from '@/components/ui/screen';
import { colors, fonts, radius } from '@/constants/theme';
import { getBook } from '@/services/bible';

/** Escolha do capítulo. */
export default function BookScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ book: string }>();
  const book = getBook(params.book);

  if (!book) return <Screen title="Livro não encontrado" />;

  return (
    <Screen title={book.name}>
      <Text style={styles.hint}>Escolha o capítulo</Text>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        <View style={styles.grid}>
          {Array.from({ length: book.chapters }, (_, index) => index + 1).map((chapter) => (
            <PressableScale
              key={chapter}
              style={styles.chapter}
              accessibilityLabel={`Capítulo ${chapter}`}
              onPress={() =>
                router.push({ pathname: '/ler/[book]/[chapter]', params: { book: book.id, chapter } })
              }>
              <Text style={styles.number} maxFontSizeMultiplier={1.3}>{chapter}</Text>
            </PressableScale>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hint: { paddingLeft: 6, marginBottom: 10, fontFamily: fonts.bold, fontSize: 18, color: colors.darkBrown },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chapter: { width: 62, height: 62, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm, backgroundColor: colors.cream },
  number: { fontFamily: fonts.bold, fontSize: 21, color: colors.darkBrown },
});

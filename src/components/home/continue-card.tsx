import { useFocusEffect, useRouter } from 'expo-router';
import { BookOpen, ChevronRight } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/ui/pressable-scale';
import { colors, fonts, radius, shadows } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';
import { parseVerseId } from '@/services/bible';
import { loadLastRead } from '@/services/last-read';

/** Volta para onde a leitura parou. Só aparece depois da primeira leitura. */
export function ContinueCard() {
  const router = useRouter();
  const { s } = useResponsive();
  const [verseId, setVerseId] = useState<string | null>(null);

  // Lê de novo sempre que a tela inicial volta a aparecer.
  useFocusEffect(
    useCallback(() => {
      let current = true;
      loadLastRead().then((id) => {
        if (current) setVerseId(id);
      });
      return () => {
        current = false;
      };
    }, []),
  );

  const last = verseId ? parseVerseId(verseId) : undefined;
  if (!last) return null;
  const place = `${last.book.name} ${last.chapter}:${last.verse}`;

  return (
    <PressableScale
      accessibilityLabel={`Continuar lendo ${place}`}
      style={[styles.card, { minHeight: s(62), paddingHorizontal: s(18) }]}
      onPress={() =>
        router.push({
          pathname: '/ler/[book]/[chapter]',
          params: { book: last.book.id, chapter: last.chapter, verse: last.verse },
        })
      }>
      <BookOpen size={s(28)} color={colors.beige} strokeWidth={2.2} />
      <View style={styles.texts}>
        <Text style={[styles.title, { fontSize: s(17) }]}>Continuar lendo</Text>
        <Text style={[styles.place, { fontSize: s(14.5) }]}>{place}</Text>
      </View>
      <ChevronRight size={s(24)} color={colors.cream} strokeWidth={2.4} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10, borderRadius: radius.md, backgroundColor: colors.darkBrown, boxShadow: shadows.soft },
  texts: { flex: 1 },
  title: { fontFamily: fonts.bold, color: colors.cream },
  place: { fontFamily: fonts.regular, color: colors.beige },
});

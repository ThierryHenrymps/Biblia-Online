import { useRouter } from 'expo-router';
import { Bookmark } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/ui/pressable-scale';
import { colors, fonts, radius, shadows } from '@/constants/theme';
import { useFavorites } from '@/hooks/use-favorites';
import { parseVerseId } from '@/services/bible';
import type { Verse } from '@/types/bible';

export function VerseCard({ verse, label }: { verse: Verse; label?: string }) {
  const router = useRouter();
  const { isFavorite, toggle } = useFavorites();
  const saved = isFavorite(verse.id);
  const place = parseVerseId(verse.id);

  return (
    <View style={styles.card}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Text style={styles.text}>“{verse.text}”</Text>
      <View style={styles.footer}>
        <Text style={styles.reference}>— {verse.reference}</Text>
        <PressableScale
          onPress={() => toggle(verse)}
          pressedScale={0.85}
          accessibilityLabel={saved ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
          accessibilityState={{ selected: saved }}
          style={styles.save}>
          <Bookmark size={24} color={colors.brown} fill={saved ? colors.brown : 'transparent'} />
        </PressableScale>
      </View>
      {place && (
        <PressableScale
          style={styles.open}
          accessibilityLabel={`Ler ${verse.reference} no capítulo`}
          onPress={() =>
            router.push({
              pathname: '/ler/[book]/[chapter]',
              params: { book: place.book.id, chapter: place.chapter, verse: place.verse },
            })
          }>
          <Text style={styles.openText}>Ler o capítulo</Text>
        </PressableScale>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 18, paddingBottom: 14, borderRadius: radius.md, backgroundColor: colors.cream, boxShadow: shadows.soft },
  label: { marginBottom: 6, fontFamily: fonts.bold, fontSize: 15, color: colors.brown },
  text: { fontFamily: fonts.italic, fontSize: 19, lineHeight: 28, color: colors.darkBrown },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  reference: { flexShrink: 1, fontFamily: fonts.semiBold, fontSize: 16, color: colors.textSoft },
  open: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center', paddingHorizontal: 18, borderRadius: radius.pill, backgroundColor: colors.darkBrown },
  openText: { fontFamily: fonts.semiBold, fontSize: 16, color: colors.cream },
  save: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});

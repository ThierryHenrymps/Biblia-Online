import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { PressableScale } from '@/components/ui/pressable-scale';
import { colors, fonts, radius } from '@/constants/theme';
import type { Book } from '@/types/bible';

export function BookRow({ book }: { book: Book }) {
  const router = useRouter();

  return (
    <PressableScale
      style={styles.row}
      onPress={() => router.push({ pathname: '/livro/[book]', params: { book: book.id } })}>
      <Text style={styles.name}>{book.name}</Text>
      <Text style={styles.chapters}>
        {book.chapters} {book.chapters === 1 ? 'capítulo' : 'capítulos'}
      </Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignContent: 'center', alignItems: 'center', justifyContent: 'space-between', columnGap: 12, minHeight: 56, paddingHorizontal: 18, paddingVertical: 10, borderRadius: radius.sm, backgroundColor: colors.cream },
  name: { flexShrink: 1, fontFamily: fonts.bold, fontSize: 18, color: colors.darkBrown },
  chapters: { fontFamily: fonts.regular, fontSize: 15, color: colors.textSoft },
});

import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius } from '@/constants/theme';
import type { Book } from '@/types/bible';

export function BookRow({ book }: { book: Book }) {
  return (
    <View style={styles.row}>
      <Text style={styles.name}>{book.name}</Text>
      <Text style={styles.chapters}>
        {book.chapters} {book.chapters === 1 ? 'capítulo' : 'capítulos'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignContent: 'center', alignItems: 'center', justifyContent: 'space-between', columnGap: 12, minHeight: 56, paddingHorizontal: 18, paddingVertical: 10, borderRadius: radius.sm, backgroundColor: colors.cream },
  name: { flexShrink: 1, fontFamily: fonts.bold, fontSize: 18, color: colors.darkBrown },
  chapters: { fontFamily: fonts.regular, fontSize: 15, color: colors.textSoft },
});

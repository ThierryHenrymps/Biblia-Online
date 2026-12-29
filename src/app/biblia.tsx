import { SectionList, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BibleCredit } from '@/components/ui/bible-credit';
import { BookRow } from '@/components/ui/book-row';
import { Screen } from '@/components/ui/screen';
import { BOOKS } from '@/constants/books';
import { colors, fonts } from '@/constants/theme';

const SECTIONS = [
  { title: 'Antigo Testamento', data: BOOKS.filter((book) => book.testament === 'antigo') },
  { title: 'Novo Testamento', data: BOOKS.filter((book) => book.testament === 'novo') },
];

export default function BibleScreen() {
  const insets = useSafeAreaInsets();

  return (
    <Screen title="A Bíblia Completa">
      <SectionList
        sections={SECTIONS}
        keyExtractor={(book) => book.id}
        renderItem={({ item }) => <BookRow book={item} />}
        renderSectionHeader={({ section }) => (
          <Text style={styles.section} accessibilityRole="header">{section.title}</Text>
        )}
        ListFooterComponent={BibleCredit}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, paddingBottom: insets.bottom + 24 }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { paddingTop: 8, paddingLeft: 6, fontFamily: fonts.bold, fontSize: 20, color: colors.darkBrown },
});

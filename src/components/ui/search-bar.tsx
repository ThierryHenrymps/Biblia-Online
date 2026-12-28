import { Search } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { PressableScale } from '@/components/ui/pressable-scale';
import { colors, fonts, radius, shadows } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';

interface Props {
  onSearch: (query: string) => void;
  initialValue?: string;
  autoFocus?: boolean;
}

export function SearchBar({ onSearch, initialValue = '', autoFocus }: Props) {
  const { s } = useResponsive();
  const [query, setQuery] = useState(initialValue);
  const submit = () => onSearch(query.trim());

  return (
    <View style={[styles.bar, { minHeight: s(46), paddingLeft: s(18) }]}>
      <Search size={s(21)} color={colors.textSoft} strokeWidth={2.4} />
      <TextInput
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={submit}
        autoFocus={autoFocus}
        placeholder="Buscar versículo, capítulo ou palavra..."
        placeholderTextColor="#7D5F4C"
        returnKeyType="search"
        accessibilityLabel="Buscar na Bíblia"
        maxFontSizeMultiplier={1.4}
        style={[styles.input, { fontSize: s(13), paddingHorizontal: s(10) }]}
      />
      <PressableScale
        onPress={submit}
        accessibilityLabel="Pesquisar"
        hitSlop={6}
        pressedScale={0.9}
        style={[styles.button, { width: s(52), minHeight: s(38) }]}>
        <Search size={s(20)} color={colors.cream} strokeWidth={2.4} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    boxShadow: shadows.medium,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 6,
    fontFamily: fonts.regular,
    color: colors.darkBrown,
    outlineWidth: 0,
  },
  button: {
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.darkBrown,
  },
});

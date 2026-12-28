import { Menu } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { CrossIcon } from '@/components/ui/cross-icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { colors, fonts, radius, shadows } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';

export function HomeHeader({ onMenuPress }: { onMenuPress: () => void }) {
  const { s } = useResponsive();

  return (
    <View style={[styles.bar, { minHeight: s(48), paddingLeft: s(20) }]}>
      <CrossIcon size={s(27)} color={colors.cream} />
      <Text numberOfLines={1} maxFontSizeMultiplier={1.3} style={[styles.name, { fontSize: s(17.5), marginLeft: s(18) }]}>
        Bíblia Online
      </Text>
      <PressableScale
        onPress={onMenuPress}
        accessibilityLabel="Abrir menu"
        hitSlop={8}
        pressedScale={0.9}
        style={[styles.menu, { width: s(46), height: s(38) }]}>
        <Menu size={s(24)} color={colors.cream} strokeWidth={2.4} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', paddingRight: 5, paddingVertical: 5, borderRadius: radius.pill, backgroundColor: colors.darkBrown, boxShadow: shadows.medium },
  name: { flex: 1, fontFamily: fonts.bold, color: colors.cream },
  menu: { alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, backgroundColor: colors.brown },
});

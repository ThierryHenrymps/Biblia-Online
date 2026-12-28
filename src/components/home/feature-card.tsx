import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { AppIcon, type AppIconName } from '@/components/ui/app-icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { colors, fonts, gradients, radius, shadows } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';

interface Props {
  icon: AppIconName;
  title: string;
  description: string;
  onPress: () => void;
}

export function FeatureCard({ icon, title, description, onPress }: Props) {
  const { s, fontScale } = useResponsive();

  return (
    <PressableScale onPress={onPress} accessibilityLabel={`${title}. ${description}`} style={styles.card}>
      <LinearGradient
        colors={gradients.card}
        style={[styles.fill, { minHeight: s(106), paddingVertical: s(12), paddingHorizontal: s(10) }]}>
        <View style={{ height: s(34), justifyContent: 'center' }}>
          <AppIcon name={icon} size={s(32)} />
        </View>
        <Text style={[styles.title, { fontSize: s(14.5), marginTop: s(6) }]}>{title}</Text>
        <Text style={[styles.description, { maxWidth: s(140) * fontScale, fontSize: s(12.5), lineHeight: s(16) }]}>{description}</Text>
      </LinearGradient>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, borderRadius: radius.md, boxShadow: shadows.soft },
  fill: { flexGrow: 1, alignItems: 'center', borderRadius: radius.md },
  title: { fontFamily: fonts.bold, color: colors.darkBrown, textAlign: 'center' },
  description: { marginTop: 3, fontFamily: fonts.regular, color: colors.darkBrown, textAlign: 'center' },
});

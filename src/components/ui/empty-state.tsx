import { StyleSheet, Text, View } from 'react-native';

import { AppIcon, type AppIconName } from '@/components/ui/app-icon';
import { colors, fonts } from '@/constants/theme';

export function EmptyState({ icon, message }: { icon: AppIconName; message: string }) {
  return (
    <View style={styles.box}>
      <AppIcon name={icon} size={44} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: 16, paddingVertical: 56, paddingHorizontal: 24 },
  text: { fontFamily: fonts.regular, fontSize: 17, lineHeight: 25, textAlign: 'center', color: colors.darkBrown },
});

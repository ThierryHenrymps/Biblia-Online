import { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated';

import { CrossIcon } from '@/components/ui/cross-icon';
import { colors, fonts } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';

/** Quanto tempo a abertura fica na tela, em milissegundos. */
const VISIBLE_FOR = 2000;

/** Abertura com o nome do app e a assinatura, por cima da primeira tela. */
export function OpeningScreen() {
  const { s } = useResponsive();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), VISIBLE_FOR);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <Animated.View exiting={FadeOut.duration(450)} style={[StyleSheet.absoluteFill, styles.screen]}>
      <CrossIcon size={s(96)} color={colors.cream} />
      <Animated.View entering={FadeInDown.duration(500)} style={styles.texts}>
        <Text maxFontSizeMultiplier={1.2} style={[styles.name, { fontSize: s(38), marginTop: s(24) }]}>
          Bíblia Online
        </Text>
        <Text maxFontSizeMultiplier={1.3} style={[styles.author, { fontSize: s(17), marginTop: s(6) }]}>
          By Thierry Henry
        </Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: colors.darkBrown },
  texts: { alignItems: 'center' },
  name: { fontFamily: fonts.extraBold, color: colors.cream, textAlign: 'center' },
  author: { fontFamily: fonts.italic, color: colors.beige, textAlign: 'center' },
});

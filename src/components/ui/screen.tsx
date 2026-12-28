import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import type { PropsWithChildren } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PageBackground } from '@/components/ui/page-background';
import { PressableScale } from '@/components/ui/pressable-scale';
import { colors, fonts, radius, shadows } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';

/** Moldura das telas internas: fundo, botão de voltar e título. */
export function Screen({ title, children }: PropsWithChildren<{ title: string }>) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { contentWidth } = useResponsive();
  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <PageBackground>
      <View style={[styles.content, { width: contentWidth, paddingTop: insets.top + 8 }]}>
        <View style={styles.header}>
          <PressableScale onPress={goBack} accessibilityLabel="Voltar" style={styles.back}>
            <ChevronLeft size={26} color={colors.cream} />
          </PressableScale>
          <Text style={styles.title} accessibilityRole="header" maxFontSizeMultiplier={1.4}>{title}</Text>
        </View>
        {children}
      </View>
    </PageBackground>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 6, marginBottom: 14, borderRadius: radius.lg, backgroundColor: colors.darkBrown, boxShadow: shadows.medium },
  back: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: colors.brown },
  title: { flex: 1, fontFamily: fonts.bold, fontSize: 19, color: colors.cream },
});

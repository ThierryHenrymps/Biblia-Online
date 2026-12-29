import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ContinueCard } from '@/components/home/continue-card';
import { DailyMessageCard } from '@/components/home/daily-message-card';
import { FeatureGrid } from '@/components/home/feature-grid';
import { HERO_OVERLAP, HeroSection } from '@/components/home/hero-section';
import { HomeFooter } from '@/components/home/home-footer';
import { PageBackground } from '@/components/ui/page-background';
import { SideMenu } from '@/components/ui/side-menu';
import { useResponsive } from '@/hooks/use-responsive';
import { useToday } from '@/hooks/use-today';
import { getMessageOfDay } from '@/services/messages';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { contentWidth } = useResponsive();
  const today = useToday();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <PageBackground>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <HeroSection
          topInset={insets.top}
          onMenuPress={() => setMenuOpen(true)}
          onSearch={(q) => router.push({ pathname: '/busca', params: { q } })}
        />
        <View style={[styles.content, { width: contentWidth }]}>
          <Animated.View entering={FadeInDown.delay(80).duration(420)}>
            <DailyMessageCard
              date={today}
              verse={getMessageOfDay(today)}
              onReadMore={() => router.push('/mensagens')}
            />
          </Animated.View>
          <ContinueCard />
          <FeatureGrid />
        </View>
        <View style={styles.footer}>
          <HomeFooter bottomInset={insets.bottom} />
        </View>
      </ScrollView>
      <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </PageBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  content: { alignSelf: 'center', marginTop: -HERO_OVERLAP + 4, gap: 14 },
  footer: { marginTop: 'auto', paddingTop: 14 },
});

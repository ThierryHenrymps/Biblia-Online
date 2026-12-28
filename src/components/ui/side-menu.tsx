import { useRouter, type Href } from 'expo-router';
import { House, X } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/ui/app-icon';
import { CrossIcon } from '@/components/ui/cross-icon';
import { PressableScale } from '@/components/ui/pressable-scale';
import { DESTINATIONS } from '@/constants/navigation';
import { colors, fonts, radius } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';

const DURATION = 260;

export function SideMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useResponsive();
  const panelWidth = Math.min(width * 0.82, 340);

  // O Modal só sai da tela depois que a animação de fechar termina.
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);

  const progress = useSharedValue(0);
  useEffect(() => {
    progress.set(withTiming(open ? 1 : 0, { duration: DURATION, easing: Easing.out(Easing.cubic) }));
    if (open) return;
    const timer = setTimeout(() => setMounted(false), DURATION);
    return () => clearTimeout(timer);
  }, [open, progress]);

  const backdropStyle = useAnimatedStyle(() => ({ opacity: progress.get() }));
  const panelStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: (1 - progress.get()) * panelWidth }],
  }));

  const go = (href: Href) => {
    onClose();
    router.push(href);
  };

  return (
    <Modal visible={mounted} transparent statusBarTranslucent navigationBarTranslucent onRequestClose={onClose}>
      <View style={styles.root}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.backdrop, backdropStyle]}>
          <Pressable style={styles.root} onPress={onClose} accessibilityLabel="Fechar menu" />
        </Animated.View>
        <Animated.View
          style={[
            styles.panel,
            { width: panelWidth, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 },
            panelStyle,
          ]}>
          <View style={styles.header}>
            <CrossIcon size={28} color={colors.cream} />
            <Text style={styles.title} maxFontSizeMultiplier={1.3}>Bíblia Online</Text>
            <PressableScale onPress={onClose} accessibilityLabel="Fechar menu" style={styles.close}>
              <X size={24} color={colors.cream} />
            </PressableScale>
          </View>
          <ScrollView contentContainerStyle={styles.items}>
            <PressableScale style={styles.item} onPress={onClose}>
              <View style={styles.icon}><House size={22} color={colors.beige} /></View>
              <Text style={styles.label}>Início</Text>
            </PressableScale>
            {DESTINATIONS.map((item) => (
              <PressableScale key={item.title} style={styles.item} onPress={() => go(item.href)}>
                <View style={styles.icon}><AppIcon name={item.icon} size={22} color={colors.beige} /></View>
                <Text style={styles.label}>{item.title}</Text>
              </PressableScale>
            ))}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  backdrop: { backgroundColor: 'rgba(45, 20, 9, 0.55)' },
  panel: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 18,
    backgroundColor: colors.darkBrown,
    borderTopLeftRadius: 36,
    borderBottomLeftRadius: 36,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingLeft: 10, marginBottom: 18 },
  title: { flex: 1, fontFamily: fonts.bold, fontSize: 20, color: colors.cream },
  close: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 24, backgroundColor: colors.brown },
  items: { gap: 8 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.sm, backgroundColor: 'rgba(255, 240, 223, 0.07)' },
  icon: { width: 32, alignItems: 'center' },
  label: { flex: 1, fontFamily: fonts.semiBold, fontSize: 17, color: colors.cream },
});

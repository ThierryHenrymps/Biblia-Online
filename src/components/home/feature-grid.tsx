import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { FeatureCard } from '@/components/home/feature-card';
import { DESTINATIONS } from '@/constants/navigation';
import { useResponsive } from '@/hooks/use-responsive';

const GAP = 10;

export function FeatureGrid() {
  const router = useRouter();
  const { columns, contentWidth } = useResponsive();
  const cardWidth = Math.floor((contentWidth - GAP * (columns - 1)) / columns);

  return (
    <View style={styles.grid}>
      {DESTINATIONS.map((item, index) => (
        <Animated.View
          key={item.title}
          entering={FadeInDown.delay(160 + index * 70).duration(420)}
          style={{ width: cardWidth }}>
          <FeatureCard
            icon={item.icon}
            title={item.title}
            description={item.description}
            onPress={() => router.push(item.href)}
          />
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
});

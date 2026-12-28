import { LinearGradient } from 'expo-linear-gradient';
import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { gradients } from '@/constants/theme';

export function PageBackground({ children }: PropsWithChildren) {
  return (
    <LinearGradient colors={gradients.page} style={styles.fill}>
      <View style={styles.shape} pointerEvents="none">
        <Svg width="100%" height="100%" viewBox="0 0 852 200" preserveAspectRatio="none">
          <Path d="M0 0H374C372 56 330 78 262 88 170 100 130 190 0 196Z" fill="#CF9A6E" opacity={0.45} />
        </Svg>
      </View>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  shape: { position: 'absolute', top: 0, left: 0, right: 0, height: 110 },
});

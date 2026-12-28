import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { LeafBranch } from '@/components/ui/leaf-branch';
import { colors, fonts } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';

export function HomeFooter({ bottomInset }: { bottomInset: number }) {
  const { width, s } = useResponsive();

  return (
    <View style={{ paddingBottom: bottomInset + s(12) }}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg width="100%" height="100%" viewBox="0 0 852 272" preserveAspectRatio="none">
          <Path d="M0 50C60 6 130 4 240 10 420 20 560 6 700 0 790-2 830 20 852 44V272H0Z" fill="#AB6F44" />
        </Svg>
      </View>
      <View style={{ paddingVertical: s(22), paddingHorizontal: width * 0.2, minHeight: s(100), justifyContent: 'center' }}>
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg width="100%" height="100%" viewBox="0 0 852 208" preserveAspectRatio="none">
            <Path d="M8 120C6 50 70 14 190 8 330 0 480 0 600 10 740 22 830 60 852 116V150C800 186 720 178 620 192 520 206 430 212 330 198 230 184 170 190 100 188 40 186 10 170 8 120Z" fill={colors.darkBrown} />
            <Path d="M500 198C600 186 660 130 760 124 800 122 830 124 852 130V166C800 188 720 180 620 192 580 197 540 201 500 198Z" fill={colors.caramel} opacity={0.42} />
          </Svg>
        </View>
        <View style={[styles.leaves, { left: width * 0.06 }]} pointerEvents="none">
          <LeafBranch size={Math.min(width * 0.155, 96)} color={colors.caramel} />
        </View>
        <Text style={[styles.phrase, { fontSize: s(16.5), lineHeight: s(22) }]}>
          Porque para Deus{'\n'}nada é impossível.
        </Text>
        <Text style={[styles.reference, { fontSize: s(13) }]}>— Lucas 1:37</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  leaves: { position: 'absolute', top: 0, bottom: 0, justifyContent: 'center' },
  phrase: { fontFamily: fonts.italic, color: colors.cream, textAlign: 'center' },
  reference: { marginTop: 5, fontFamily: fonts.regular, color: colors.beige, textAlign: 'center' },
});

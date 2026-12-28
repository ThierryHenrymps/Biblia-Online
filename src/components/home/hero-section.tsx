import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { HomeHeader } from '@/components/home/home-header';
import { SearchBar } from '@/components/ui/search-bar';
import { colors, fonts } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';

interface Props {
  topInset: number;
  onMenuPress: () => void;
  onSearch: (query: string) => void;
}

/** Quanto a forma caramelo continua por baixo do próximo card. */
export const HERO_OVERLAP = 34;

export function HeroSection({ topInset, onMenuPress, onSearch }: Props) {
  const { width, contentWidth, s } = useResponsive();
  // Proporções tiradas da referência, que tem 852 px de largura.
  const photoHeight = width * 0.45;
  const fadeAbove = width * 0.07;
  const waveHeight = Math.min(width * 0.1, 64);
  const subtitleSize = Math.min(Math.max(width * 0.0355, 12.5), 26);
  const titleSize = Math.min(width * 0.113, 88);

  return (
    <View style={{ paddingTop: topInset + 8 }}>
      <View style={[styles.centered, styles.header, { width: contentWidth }]}>
        <HomeHeader onMenuPress={onMenuPress} />
      </View>

      <View style={{ minHeight: photoHeight }}>
        <View style={[styles.photoBase, { height: width * 0.07 }]} />
        <Image
          source={require('@/assets/images/hero.webp')}
          contentFit="cover"
          contentPosition="right bottom"
          accessibilityLabel="Bíblia aberta ao pôr do sol, com montanhas e uma cruz ao fundo"
          style={[styles.photo, { top: -fadeAbove }]}
        />
        <View style={{ width: '46.5%', paddingLeft: width * 0.055, paddingTop: width * 0.085, paddingBottom: s(16) }}>
          <Text
            accessibilityRole="header"
            maxFontSizeMultiplier={1}
            style={[styles.title, { fontSize: titleSize, lineHeight: titleSize * 0.95 }]}>
            {'Bíblia\nOnline'}
          </Text>
          <Text
            maxFontSizeMultiplier={1.15}
            style={[styles.subtitle, { fontSize: subtitleSize, lineHeight: subtitleSize * 1.35, marginTop: s(6) }]}>
            {'Leia, reflita e encontre paz na Palavra de\u00a0Deus.'}
          </Text>
        </View>
      </View>

      <View style={{ paddingBottom: waveHeight + HERO_OVERLAP }}>
        <View style={[StyleSheet.absoluteFill, styles.shapes]} pointerEvents="none">
          <Svg width="100%" height="100%" viewBox="0 0 852 200" preserveAspectRatio="none">
            <Path d="M0 0H852V176C780 200 700 200 600 200H250C150 200 70 200 0 184Z" fill={colors.caramel} />
          </Svg>
        </View>
        <View style={[StyleSheet.absoluteFill, { bottom: HERO_OVERLAP + 4 }]} pointerEvents="none">
          <Svg width="100%" height="100%" viewBox="0 0 852 148" preserveAspectRatio="none">
            <Path d="M0 0H852V96C790 138 700 148 590 146 480 144 420 122 310 126 200 130 90 152 0 98Z" fill={colors.darkBrown} />
          </Svg>
        </View>
        <View style={[styles.centered, { width: contentWidth }]}>
          <SearchBar onSearch={onSearch} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: { alignSelf: 'center' },
  header: { zIndex: 1 },
  photo: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  photoBase: { position: 'absolute', left: 0, right: 0, bottom: -1, backgroundColor: colors.darkBrown },
  shapes: { overflow: 'hidden' },
  title: { fontFamily: fonts.extraBold, color: colors.cream, letterSpacing: -0.5 },
  subtitle: { fontFamily: fonts.regular, color: colors.cream },
});

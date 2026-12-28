import { LinearGradient } from 'expo-linear-gradient';
import { CalendarDays, ChevronRight } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { LeafBranch } from '@/components/ui/leaf-branch';
import { PressableScale } from '@/components/ui/pressable-scale';
import { colors, fonts, gradients, radius, shadows } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';
import type { Verse } from '@/types/bible';

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

interface Props {
  date: Date;
  verse: Verse;
  onReadMore: () => void;
}

export function DailyMessageCard({ date, verse, onReadMore }: Props) {
  const { s } = useResponsive();

  return (
    <View style={styles.shadow}>
      <LinearGradient colors={gradients.card} style={[styles.card, { padding: s(14), gap: s(13) }]}>
        <View style={styles.leaves} pointerEvents="none">
          <LeafBranch size={s(76)} color="#EBCBAA" />
        </View>

        <View style={[styles.date, { width: s(70), paddingVertical: s(10) }]}>
          <CalendarDays size={s(28)} color={colors.beige} strokeWidth={2.2} />
          <Text maxFontSizeMultiplier={1.2} style={[styles.day, { fontSize: s(27), lineHeight: s(32) }]}>
            {date.getDate()}
          </Text>
          <Text maxFontSizeMultiplier={1.2} style={[styles.month, { fontSize: s(14) }]}>
            {MONTHS[date.getMonth()]}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.body}>
          <Text accessibilityRole="header" style={[styles.title, { fontSize: s(17), paddingRight: s(48) }]}>
            Mensagem do Dia
          </Text>
          <Text style={[styles.verse, { fontSize: s(14.5), lineHeight: s(20), marginTop: s(5), paddingRight: s(26) }]}>
            “{verse.text}”
          </Text>
          <View style={[styles.footer, { marginTop: s(6) }]}>
            <Text style={[styles.reference, { fontSize: s(13) }]}>— {verse.reference}</Text>
            <PressableScale
              onPress={onReadMore}
              accessibilityLabel="Ler mais mensagens"
              hitSlop={8}
              style={[styles.button, { minHeight: s(34), paddingLeft: s(14), paddingRight: s(9) }]}>
              <Text maxFontSizeMultiplier={1.4} style={[styles.buttonText, { fontSize: s(13) }]}>Ler Mais</Text>
              <ChevronRight size={s(17)} color={colors.cream} strokeWidth={2.4} />
            </PressableScale>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: { borderRadius: radius.lg, boxShadow: shadows.soft },
  card: { flexDirection: 'row', borderRadius: radius.lg, overflow: 'hidden' },
  leaves: { position: 'absolute', top: 8, right: 2, transform: [{ scaleX: -1 }] },
  date: { alignSelf: 'flex-start', alignItems: 'center', borderRadius: radius.sm, backgroundColor: colors.darkBrown },
  day: { fontFamily: fonts.extraBold, color: colors.cream },
  month: { fontFamily: fonts.semiBold, color: colors.cream },
  divider: { width: 1.5, borderRadius: 1, backgroundColor: '#DDB08A' },
  body: { flex: 1, minWidth: 0 },
  title: { fontFamily: fonts.bold, color: colors.brown },
  verse: { fontFamily: fonts.italic, color: colors.darkBrown },
  footer: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  reference: { flexShrink: 1, fontFamily: fonts.regular, color: colors.darkBrown },
  button: { flexDirection: 'row', alignItems: 'center', gap: 4, marginLeft: 'auto', borderRadius: radius.pill, backgroundColor: colors.darkBrown },
  buttonText: { fontFamily: fonts.semiBold, color: colors.cream },
});

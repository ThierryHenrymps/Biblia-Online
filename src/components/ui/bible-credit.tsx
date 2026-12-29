import { Linking, StyleSheet, Text } from 'react-native';

import { colors, fonts } from '@/constants/theme';

/** Crédito exigido pela licença da tradução. Não remover. */
export function BibleCredit() {
  return (
    <Text style={styles.text}>
      Texto: Bíblia Livre, © 2018 Diego Santos, Mario Sérgio e Marco Teles
      (sites.google.com/site/biblialivre). Formatação adaptada para este app.{' '}
      <Text style={styles.link} accessibilityRole="link" onPress={() => Linking.openURL('https://creativecommons.org/licenses/by/3.0/br/')}>
        Licença CC BY 3.0 Brasil
      </Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  text: { padding: 12, fontFamily: fonts.regular, fontSize: 14, textAlign: 'center', color: colors.textSoft },
  link: { textDecorationLine: 'underline' },
});

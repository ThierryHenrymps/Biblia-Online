/** Cores, fontes e medidas do app. Mude aqui para mudar em todas as telas. */
export const colors = {
  darkBrown: '#542A16',
  brown: '#713B20',
  caramel: '#B77B4B',
  beige: '#EBC6A3',
  cream: '#FFF0DF',
  warmWhite: '#FFF8F0',
  /** Texto secundário: escuro o bastante para ler bem sobre o creme. */
  textSoft: '#6B4430',
} as const;

export const gradients = {
  page: ['#E7BA92', '#F7DCC0', '#F0C9A3'],
  card: ['#FFF3E6', '#FBE3CC'],
} as const;

export const fonts = {
  regular: 'NunitoSans_400Regular',
  italic: 'NunitoSans_400Regular_Italic',
  semiBold: 'NunitoSans_600SemiBold',
  bold: 'NunitoSans_700Bold',
  extraBold: 'NunitoSans_800ExtraBold',
} as const;

export const radius = { sm: 16, md: 22, lg: 28, pill: 999 } as const;

export const shadows = {
  soft: '0px 4px 14px rgba(84, 42, 22, 0.12)',
  medium: '0px 6px 18px rgba(84, 42, 22, 0.20)',
} as const;

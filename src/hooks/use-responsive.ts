import { useWindowDimensions } from 'react-native';

const BASE_WIDTH = 400;
const TABLET_WIDTH = 700;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/** Medidas calculadas a partir do tamanho atual da janela. */
export function useResponsive() {
  const { width, height, fontScale } = useWindowDimensions();
  const isTablet = width >= TABLET_WIDTH;
  const scale = clamp(width / BASE_WIDTH, 0.88, 1.3);
  const gutter = isTablet ? 32 : Math.round(clamp(width * 0.036, 10, 18));
  const contentWidth = Math.min(width - gutter * 2, 920);

  // Com a letra do sistema muito grande, um card por linha evita palavras quebradas.
  const roomPerColumn = contentWidth / 2 / fontScale;
  const columns = isTablet && fontScale <= 1.3 ? 4 : roomPerColumn < 112 ? 1 : 2;

  return {
    width,
    height,
    isTablet,
    gutter,
    contentWidth,
    fontScale,
    columns,
    /** Ajusta espaçamentos e fontes ao tamanho da tela. */
    s: (size: number) => Math.round(size * scale * 10) / 10,
  };
}

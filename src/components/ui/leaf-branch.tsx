import Svg, { G, Path } from 'react-native-svg';

const LEAF = 'M0 0C6-12 20-15 36-10 28 3 12 9 0 0Z';
/** Posição, giro e tamanho de cada folha ao longo do ramo. */
const LEAVES = [
  [26, 97, -102, 1.05], [34, 88, 2, 1.05],
  [50, 71, -98, 1.1], [61, 61, -4, 1.1],
  [78, 47, -92, 1], [92, 37, -12, 1.05],
  [103, 29, -48, 0.95],
];

/** Ramo decorativo; cresce do canto inferior esquerdo para o superior direito. */
export function LeafBranch({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size * 0.88} viewBox="0 0 142 125">
      <Path d="M6 120C28 92 62 58 104 27" stroke={color} strokeWidth={4} strokeLinecap="round" fill="none" />
      {LEAVES.map(([x, y, angle, scale]) => (
        <G key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
          <Path d={LEAF} fill={color} />
        </G>
      ))}
    </Svg>
  );
}

import Svg, { Path } from 'react-native-svg';

export function CrossIcon({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size * 0.76} height={size} viewBox="0 0 44 58">
      <Path d="M22 5v48M5 19h34" stroke={color} strokeWidth={9} strokeLinecap="round" />
    </Svg>
  );
}

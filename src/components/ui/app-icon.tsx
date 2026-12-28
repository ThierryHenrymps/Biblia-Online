import { Bookmark, Heart, Search } from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';

import { colors } from '@/constants/theme';

export type AppIconName = 'book' | 'search' | 'heart' | 'bookmark';

interface Props {
  name: AppIconName;
  size: number;
  color?: string;
}

export function AppIcon({ name, size, color = colors.brown }: Props) {
  switch (name) {
    case 'search':
      return <Search size={size} color={color} strokeWidth={2.8} />;
    case 'heart':
      return <Heart size={size * 1.15} color={color} fill={color} />;
    case 'bookmark':
      return <Bookmark size={size * 1.15} color={color} fill={color} />;
    case 'book':
      // Livro aberto preenchido, como na referência (o do Lucide é só contorno).
      return (
        <Svg width={size * 1.3} height={size} viewBox="0 0 88 66">
          <Path d="M42 9C34 2 24 1 13 2v48c11-1 21 1 29 7z" fill={color} />
          <Path d="M46 9c8-7 18-8 29-7v48c-11-1-21 1-29 7z" fill={color} />
          <Path
            d="M8 8H4v50c14-2 26-1 34 3 3 3 9 3 12 0 8-4 20-5 34-3V8h-4"
            fill="none"
            stroke={color}
            strokeWidth={4}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </Svg>
      );
  }
}

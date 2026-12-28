import type { ReactNode } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const SPRING = { damping: 18, stiffness: 320 };

interface Props extends Omit<PressableProps, 'style' | 'children'> {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Tamanho enquanto está pressionado (1 = normal). */
  pressedScale?: number;
}

/** Botão que encolhe de leve ao toque. */
export function PressableScale({ children, style, pressedScale = 0.96, ...props }: Props) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...props}
      onPressIn={() => scale.set(withSpring(pressedScale, SPRING))}
      onPressOut={() => scale.set(withSpring(1, SPRING))}
      style={[style, animatedStyle]}>
      {children}
    </AnimatedPressable>
  );
}

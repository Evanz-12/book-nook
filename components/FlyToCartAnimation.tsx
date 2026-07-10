import { Ionicons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { colors } from '../constants/theme';

export interface Point {
  x: number;
  y: number;
}

interface FlyToCartAnimationProps {
  trigger: number;
  startPosition: Point;
  endPosition: Point;
  onComplete?: () => void;
}

// Renders a small book icon that flies from the book cover toward the
// cart icon whenever `trigger` changes, then fades out and calls onComplete.
const FlyToCartAnimation: React.FC<FlyToCartAnimationProps> = ({
  trigger,
  startPosition,
  endPosition,
  onComplete,
}) => {
  const translateX = useSharedValue(startPosition.x);
  const translateY = useSharedValue(startPosition.y);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (trigger === 0) return;

    translateX.value = startPosition.x;
    translateY.value = startPosition.y;
    scale.value = 1;
    opacity.value = 1;

    translateX.value = withTiming(endPosition.x, {
      duration: 500,
      easing: Easing.out(Easing.quad),
    });
    translateY.value = withTiming(endPosition.y, {
      duration: 500,
      easing: Easing.out(Easing.quad),
    });
    scale.value = withSequence(
      withTiming(1.2, { duration: 120 }),
      withTiming(0.3, { duration: 380 })
    );
    opacity.value = withSequence(
      withTiming(1, { duration: 350 }),
      withTiming(0, { duration: 150 }, (finished) => {
        if (finished && onComplete) {
          runOnJS(onComplete)();
        }
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <Animated.View
      style={[styles.icon, animatedStyle]}
      pointerEvents="none"
      testID="fly-to-cart-animation"
    >
      <Ionicons name="book" size={16} color={colors.background} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  icon: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
    elevation: 20,
  },
});

export default FlyToCartAnimation;

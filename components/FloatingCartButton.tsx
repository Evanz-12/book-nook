import { Ionicons } from '@expo/vector-icons';
import React, { forwardRef, useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { colors } from '../constants/theme';
import useCartStore from '../store/cartStore';
import useFabStore from '../store/fabStore';

interface FloatingCartButtonProps {
  onPress: () => void;
}

const FAB_SIZE = 56;
const DEFAULT_BOTTOM = 80;
const DEFAULT_RIGHT = 16;
// Small gap kept between the FAB and the literal screen edge once it snaps.
const EDGE_MARGIN = 8;
// Below this much finger movement, a gesture counts as a tap, not a drag.
const TAP_MOVEMENT_THRESHOLD = 6;

// Floating shortcut to the cart. Draggable anywhere on screen (position is
// remembered between screens), dismissible via the small close badge, and
// reappears automatically the next time an item is added. Tapping it
// (without dragging) opens the Cart screen directly rather than a preview,
// since the Cart tab already shows every item, quantity, and the running
// total in one place.
const FloatingCartButton = forwardRef<View, FloatingCartButtonProps>(
  ({ onPress }, ref) => {
    const { width, height } = useWindowDimensions();
    const totalItems = useCartStore((state) => state.getTotalItems());
    const storedPosition = useFabStore((state) => state.position);
    const setStoredPosition = useFabStore((state) => state.setPosition);
    const dismissed = useFabStore((state) => state.dismissed);
    const dismiss = useFabStore((state) => state.dismiss);

    const defaultPosition = useMemo(
      () => ({
        x: width - DEFAULT_RIGHT - FAB_SIZE,
        y: height - DEFAULT_BOTTOM - FAB_SIZE,
      }),
      [width, height]
    );

    const bounds = useMemo(
      () => ({ maxX: width - FAB_SIZE, maxY: height - FAB_SIZE }),
      [width, height]
    );

    const pan = useRef(
      new Animated.ValueXY(storedPosition ?? defaultPosition)
    ).current;

    // Tracks the live numeric position without reaching into Animated.Value
    // internals — updated on every frame of the gesture via addListener.
    const currentPosition = useRef(storedPosition ?? defaultPosition);
    const dragDistance = useRef(0);

    useEffect(() => {
      const id = pan.addListener((value) => {
        currentPosition.current = value;
      });
      return () => pan.removeListener(id);
    }, [pan]);

    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_, gesture) =>
          Math.abs(gesture.dx) > TAP_MOVEMENT_THRESHOLD ||
          Math.abs(gesture.dy) > TAP_MOVEMENT_THRESHOLD,
        onPanResponderGrant: () => {
          dragDistance.current = 0;
          pan.setOffset(currentPosition.current);
          pan.setValue({ x: 0, y: 0 });
        },
        onPanResponderMove: (event, gesture) => {
          dragDistance.current = Math.abs(gesture.dx) + Math.abs(gesture.dy);
          Animated.event([null, { dx: pan.x, dy: pan.y }], {
            useNativeDriver: false,
          })(event, gesture);
        },
        onPanResponderRelease: () => {
          pan.flattenOffset();

          if (dragDistance.current <= TAP_MOVEMENT_THRESHOLD) {
            onPress();
            return;
          }

          // Snap to whichever side edge is closer, keeping only the
          // vertical drop position — like a typical chat-head bubble.
          const releasedX = currentPosition.current.x;
          const clampedY = Math.max(
            0,
            Math.min(bounds.maxY, currentPosition.current.y)
          );
          const snapToRight = releasedX + FAB_SIZE / 2 > width / 2;
          const snappedX = snapToRight
            ? width - EDGE_MARGIN - FAB_SIZE
            : EDGE_MARGIN;

          Animated.spring(pan, {
            toValue: { x: snappedX, y: clampedY },
            useNativeDriver: false,
            friction: 7,
          }).start(() => {
            setStoredPosition({ x: snappedX, y: clampedY });
          });
        },
      })
    ).current;

    // Stays mounted (just invisible/untappable) even when hidden, so its
    // on-screen position can always be measured as a fly-to-cart animation
    // target — including for the very first item ever added.
    const visible = totalItems > 0 && !dismissed;

    return (
      <Animated.View
        ref={ref}
        style={[
          styles.fab,
          // Bound to real layout (left/top), not a transform — on Android,
          // measureInWindow can report a transformed view's pre-transform
          // layout position instead of where it's actually drawn, which
          // sent the fly-to-cart animation to the wrong spot there.
          { left: pan.x, top: pan.y },
          !visible && styles.hidden,
        ]}
        pointerEvents={visible ? 'auto' : 'none'}
        {...panResponder.panHandlers}
        testID="floating-cart-button"
      >
        <Ionicons name="cart" size={24} color={colors.background} />

        {visible && (
          <>
            <View style={styles.badge} testID="floating-cart-badge">
              <Text style={styles.badgeText}>{totalItems}</Text>
            </View>

            <Pressable
              style={styles.closeButton}
              onPress={dismiss}
              hitSlop={8}
              testID="floating-cart-dismiss"
            >
              <Ionicons name="close" size={12} color={colors.background} />
            </Pressable>
          </>
        )}
      </Animated.View>
    );
  }
);

FloatingCartButton.displayName = 'FloatingCartButton';

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    width: FAB_SIZE,
    height: FAB_SIZE,
    borderRadius: FAB_SIZE / 2,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  hidden: {
    opacity: 0,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: colors.background,
  },
  badgeText: {
    color: colors.textPrimary,
    fontSize: 11,
    fontWeight: '700',
  },
  closeButton: {
    position: 'absolute',
    top: -4,
    left: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.background,
  },
});

export default FloatingCartButton;

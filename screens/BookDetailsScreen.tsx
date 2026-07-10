import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import BookDetails from '../components/BookDetails';
import FlyToCartAnimation, { Point } from '../components/FlyToCartAnimation';
import { colors, radius } from '../constants/theme';
import { CART_ICON_POSITION } from '../constants/layout';
import { useBookDetails } from '../hooks/useBookDetails';
import useCartStore from '../store/cartStore';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'BookDetails'>;

const BookDetailsScreen: React.FC<Props> = ({ route }) => {
  const { id } = route.params;
  const { book, loading, error } = useBookDetails(id);
  const addToCart = useCartStore((state) => state.addToCart);

  const [coverPosition, setCoverPosition] = useState<Point>({ x: 0, y: 0 });
  const [flyTrigger, setFlyTrigger] = useState(0);

  const handleAddToCart = useCallback(() => {
    if (!book) return;
    addToCart(book);
    setFlyTrigger((prev) => prev + 1);
  }, [addToCart, book]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (error || !book) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>
          {error ?? 'Book not found.'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <BookDetails book={book} onCoverLayout={setCoverPosition} />
      </ScrollView>

      <Pressable
        style={styles.addButton}
        onPress={handleAddToCart}
        testID="add-to-cart-button"
      >
        <Text style={styles.addButtonText}>Add to Cart</Text>
      </Pressable>

      {flyTrigger > 0 && (
        <FlyToCartAnimation
          trigger={flyTrigger}
          startPosition={coverPosition}
          endPosition={CART_ICON_POSITION}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 24,
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
    textAlign: 'center',
  },
  addButton: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: colors.primary,
    borderRadius: radius.button,
    paddingVertical: 16,
    alignItems: 'center',
  },
  addButtonText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: '600',
  },
});

export default BookDetailsScreen;

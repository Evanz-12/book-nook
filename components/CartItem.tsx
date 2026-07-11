import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '../constants/theme';
import { CartItem as CartItemType } from '../types';
import CoverImage from './CoverImage';
import PriceDisplay from './PriceDisplay';

interface CartItemProps {
  item: CartItemType;
  onRemove: (bookId: string) => void;
  onUpdateQuantity: (bookId: string, quantity: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({
  item,
  onRemove,
  onUpdateQuantity,
}) => {
  const { book, quantity } = item;

  return (
    <View style={styles.card} testID={`cart-item-${book.id}`}>
      <CoverImage
        uri={book.cover}
        style={styles.cover}
        iconSize={20}
        title={book.title}
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>
        <PriceDisplay price={book.price * quantity} size="small" />
      </View>
      <View style={styles.controls}>
        <View style={styles.quantityRow}>
          <Pressable
            style={styles.quantityButton}
            onPress={() => onUpdateQuantity(book.id, quantity - 1)}
            testID={`decrease-${book.id}`}
          >
            <Text style={styles.quantityButtonText}>−</Text>
          </Pressable>
          <Text style={styles.quantityValue}>{quantity}</Text>
          <Pressable
            style={styles.quantityButton}
            onPress={() => onUpdateQuantity(book.id, quantity + 1)}
            testID={`increase-${book.id}`}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </Pressable>
        </View>
        <Pressable onPress={() => onRemove(book.id)}>
          <Text style={styles.remove}>Remove</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: 10,
    marginHorizontal: 16,
    marginVertical: 6,
  },
  cover: {
    width: 60,
    height: 90,
    borderRadius: 8,
    backgroundColor: colors.background,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontFamily: fonts.serifSemiBold,
    color: colors.textPrimary,
  },
  author: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
    marginBottom: 6,
  },
  controls: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '700',
  },
  quantityValue: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
    marginHorizontal: 10,
    minWidth: 16,
    textAlign: 'center',
  },
  remove: {
    color: colors.error,
    fontSize: 12,
    marginTop: 8,
  },
});

export default CartItem;

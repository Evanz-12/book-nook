import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import PriceDisplay from '../components/PriceDisplay';
import { colors, fonts, radius } from '../constants/theme';
import useCartStore from '../store/cartStore';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

const CheckoutScreen: React.FC<Props> = ({ navigation }) => {
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);
  const [placed, setPlaced] = useState(false);

  const handlePlaceOrder = useCallback(() => {
    clearCart();
    setPlaced(true);
  }, [clearCart]);

  const handleDone = useCallback(() => {
    navigation.navigate('MainTabs', { screen: 'Home' });
  }, [navigation]);

  if (placed) {
    return (
      <View style={styles.centered}>
        <Text style={styles.successTitle}>Order placed!</Text>
        <Text style={styles.successBody}>
          Thanks for shopping with The Book Nook.
        </Text>
        <Pressable style={styles.doneButton} onPress={handleDone}>
          <Text style={styles.doneButtonText}>Back to Home</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Order Summary</Text>
      {items.map((item) => (
        <View key={item.book.id} style={styles.summaryRow}>
          <Text style={styles.summaryText} numberOfLines={1}>
            {item.book.title} × {item.quantity}
          </Text>
          <PriceDisplay price={item.book.price * item.quantity} size="small" />
        </View>
      ))}

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <PriceDisplay price={getTotalPrice()} size="large" />
      </View>

      <Pressable
        style={styles.placeOrderButton}
        onPress={handlePlaceOrder}
        testID="place-order-button"
      >
        <Text style={styles.placeOrderText}>Place Order</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.cardBorder,
  },
  summaryText: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 14,
    marginRight: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.cardBorder,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  placeOrderButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.button,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 32,
  },
  placeOrderText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: '600',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 24,
  },
  successTitle: {
    fontSize: 24,
    fontFamily: fonts.serif,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  successBody: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  doneButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.button,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  doneButtonText: {
    color: colors.background,
    fontWeight: '600',
  },
});

export default CheckoutScreen;

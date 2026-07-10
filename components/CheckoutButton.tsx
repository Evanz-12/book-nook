import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../constants/theme';
import PriceDisplay from './PriceDisplay';

interface CheckoutButtonProps {
  total: number;
  disabled?: boolean;
  onPress: () => void;
}

const CheckoutButton: React.FC<CheckoutButtonProps> = ({
  total,
  disabled = false,
  onPress,
}) => {
  return (
    <Pressable
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
      testID="checkout-button"
    >
      <Text style={styles.label}>Checkout</Text>
      <View testID="checkout-total">
        <PriceDisplay price={total} size="large" color={colors.background} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.button,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginHorizontal: 16,
    marginVertical: 12,
  },
  disabled: {
    backgroundColor: colors.card,
    opacity: 0.6,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.background,
  },
});

export default CheckoutButton;

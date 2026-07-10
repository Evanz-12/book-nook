import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors } from '../constants/theme';

interface PriceDisplayProps {
  price: number;
  size?: 'small' | 'large';
  color?: string;
}

const formatPrice = (price: number): string => `$${price.toFixed(2)}`;

const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  size = 'small',
  color,
}) => {
  return (
    <Text
      style={[
        size === 'large' ? styles.large : styles.small,
        color ? { color } : null,
      ]}
      testID="price-display"
    >
      {formatPrice(price)}
    </Text>
  );
};

const styles = StyleSheet.create({
  small: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  large: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
  },
});

export default PriceDisplay;

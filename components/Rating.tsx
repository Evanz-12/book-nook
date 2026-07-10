import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

interface RatingProps {
  value: number;
  size?: number;
  color?: string;
}

const Rating: React.FC<RatingProps> = ({
  value,
  size = 12,
  color = colors.secondary,
}) => {
  return (
    <View style={styles.row}>
      <Ionicons name="star" size={size} color={color} />
      <Text style={[styles.text, { fontSize: size, color }]}>
        {value.toFixed(1)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  text: {
    fontWeight: '600',
  },
});

export default Rating;

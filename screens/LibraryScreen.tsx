import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../constants/theme';

// Placeholder tab: no order-history backend exists in this assessment build,
// so this simply reserves the spot in the tab bar called for by the design.
const LibraryScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Library</Text>
      <View style={styles.centered}>
        <Text style={styles.emptyText}>
          Your library is empty. Books you purchase will appear here.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenTitle: {
    fontSize: 28,
    fontFamily: fonts.serif,
    color: colors.textPrimary,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
  },
});

export default LibraryScreen;

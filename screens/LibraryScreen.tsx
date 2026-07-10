import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FilterChip from '../components/FilterChip';
import { colors, fonts, radius } from '../constants/theme';
import { MainTabParamList, RootStackParamList } from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Library'>,
  NativeStackScreenProps<RootStackParamList>
>;

const LIBRARY_TABS = ['Current Reads', 'Archive', 'Reading Lists'] as const;
type LibraryTab = (typeof LIBRARY_TABS)[number];

// No purchase/read-history backend exists in this build, so every tab is
// an honest empty state — real content only, no fabricated "history".
const EMPTY_MESSAGE: Record<LibraryTab, string> = {
  'Current Reads': 'Books you purchase will appear here.',
  Archive: "Books you've finished will appear here.",
  'Reading Lists': "Lists you save for later will appear here.",
};

const LibraryScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<LibraryTab>(LIBRARY_TABS[0]);

  const handleBrowsePress = useCallback(() => {
    navigation.navigate('Home');
  }, [navigation]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.screenTitle}>Library</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsRow}
        contentContainerStyle={styles.tabsContent}
      >
        {LIBRARY_TABS.map((tab) => (
          <FilterChip
            key={tab}
            label={tab}
            active={tab === activeTab}
            onPress={() => setActiveTab(tab)}
          />
        ))}
      </ScrollView>

      <View style={styles.centered}>
        <Text style={styles.emptyText}>{EMPTY_MESSAGE[activeTab]}</Text>

        <Pressable
          style={styles.discoverBanner}
          onPress={handleBrowsePress}
          testID="discover-more-banner"
        >
          <Text style={styles.discoverText}>
            Discover more stories to add to your library
          </Text>
          <View style={styles.browseButton}>
            <Text style={styles.browseButtonText}>Browse stories</Text>
          </View>
        </Pressable>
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
    paddingTop: 8,
    paddingBottom: 16,
  },
  tabsRow: {
    flexGrow: 0,
    flexShrink: 0,
  },
  tabsContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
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
    marginBottom: 24,
  },
  discoverBanner: {
    width: '100%',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.card,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  discoverText: {
    fontSize: 16,
    fontFamily: fonts.serifSemiBold,
    color: colors.textPrimary,
    marginBottom: 16,
  },
  browseButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: radius.button,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  browseButtonText: {
    color: colors.background,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default LibraryScreen;

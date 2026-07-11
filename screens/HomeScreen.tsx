import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FeaturedBanner from '../components/FeaturedBanner';
import FilterChip from '../components/FilterChip';
import SectionHeader from '../components/SectionHeader';
import ShelfBookCard from '../components/ShelfBookCard';
import { CATEGORIES } from '../constants/categories';
import { colors, fonts, radius } from '../constants/theme';
import { useBooks } from '../hooks/useBooks';
import { Book, MainTabParamList, RootStackParamList } from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

const FEATURED_COUNT = 4;
const SHELF_COUNT = 12;

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const { books, loading, error, loadMore, refresh, search } = useBooks(
    activeCategory.query,
    { seedWithMockData: true }
  );
  const [refreshing, setRefreshing] = useState(false);

  // Multiple named shelves (Netflix/Wattpad style) sourced from the same
  // genre-filtered pool, just sliced/ordered differently for visual
  // variety — Open Library has no separate "popular" or "new" endpoints,
  // so this avoids firing three extra live searches per genre switch.
  // The primary shelf shows the full (paginated) list so scrolling it to
  // the end loads the next page of the bookstore's inventory; the other
  // two are bounded slices/reorderings of that same data.
  const featuredBooks = useMemo(() => books.slice(0, FEATURED_COUNT), [books]);
  const popularBooks = useMemo(
    () => [...books].reverse().slice(0, SHELF_COUNT),
    [books]
  );
  const newArrivalsBooks = useMemo(() => {
    const secondHalf = books.slice(SHELF_COUNT, SHELF_COUNT * 2);
    return secondHalf.length > 0
      ? secondHalf
      : [...books].sort(() => 0.5 - Math.random()).slice(0, SHELF_COUNT);
  }, [books]);

  const handleCategoryPress = useCallback(
    (category: (typeof CATEGORIES)[number]) => {
      setActiveCategory(category);
      search(category.query);
    },
    [search]
  );

  const handleSeeAllPress = useCallback(() => {
    // Opens the Search tab pre-filtered to whichever genre this shelf is
    // currently showing, so the chevron actually leads somewhere — it
    // previously always reset back to "All" regardless of the active chip.
    navigation.navigate('Search', {
      query: activeCategory.query,
      label: activeCategory.label,
      key: Date.now(),
    });
  }, [navigation, activeCategory]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  }, [refresh]);

  const handleBookPress = useCallback(
    (book: Book) => {
      navigation.navigate('BookDetails', { id: book.id });
    },
    [navigation]
  );

  const renderShelf = useCallback(
    (shelfBooks: Book[]) => (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.shelfContent}
      >
        {shelfBooks.map((book) => (
          <ShelfBookCard key={book.id} book={book} onPress={handleBookPress} />
        ))}
      </ScrollView>
    ),
    [handleBookPress]
  );

  const renderShelfBook = useCallback(
    ({ item }: { item: Book }) => (
      <ShelfBookCard book={item} onPress={handleBookPress} />
    ),
    [handleBookPress]
  );

  const shelfKeyExtractor = useCallback((item: Book) => item.id, []);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
    >
      <Text style={styles.greeting}>{getGreeting()}</Text>
      <Text style={styles.appName}>The Book Nook</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsRow}
        contentContainerStyle={styles.chipsContent}
      >
        {CATEGORIES.map((category) => (
          <FilterChip
            key={category.label}
            label={category.label}
            active={category.label === activeCategory.label}
            onPress={() => handleCategoryPress(category)}
          />
        ))}
      </ScrollView>

      {error && books.length > 0 && (
        <View style={styles.inlineBanner}>
          <Text style={styles.inlineBannerText} numberOfLines={1}>
            Showing saved picks — {error}
          </Text>
          <Pressable onPress={refresh} testID="inline-retry-button">
            <Text style={styles.inlineBannerRetry}>Retry</Text>
          </Pressable>
        </View>
      )}

      {error && books.length === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable
            style={styles.retryButton}
            onPress={refresh}
            testID="retry-button"
          >
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        </View>
      ) : loading && books.length === 0 ? (
        <ActivityIndicator
          style={styles.loader}
          color={colors.primary}
          size="large"
        />
      ) : (
        <>
          <FeaturedBanner books={featuredBooks} onPress={handleBookPress} />

          <SectionHeader
            title={
              activeCategory.shelfTitle ??
              `Because you like ${activeCategory.label}`
            }
            onSeeAllPress={handleSeeAllPress}
          />
          <FlatList
            data={books}
            keyExtractor={shelfKeyExtractor}
            renderItem={renderShelfBook}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.shelfContent}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              loading && books.length > 0 ? (
                <ActivityIndicator
                  style={styles.shelfFooterLoader}
                  color={colors.primary}
                />
              ) : null
            }
          />

          <View style={styles.sectionSpacer}>
            <SectionHeader title="Popular This Week" />
            {renderShelf(popularBooks)}
          </View>

          <View style={styles.sectionSpacer}>
            <SectionHeader title="New Arrivals" />
            {renderShelf(newArrivalsBooks)}
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  greeting: {
    fontSize: 14,
    color: colors.textSecondary,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  appName: {
    fontSize: 28,
    fontFamily: fonts.serif,
    color: colors.textPrimary,
    paddingHorizontal: 16,
    paddingTop: 2,
    paddingBottom: 16,
  },
  chipsRow: {
    flexGrow: 0,
    flexShrink: 0,
  },
  chipsContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  inlineBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.button,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  inlineBannerText: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: 12,
    marginRight: 12,
  },
  inlineBannerRetry: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  sectionSpacer: {
    marginTop: 24,
  },
  shelfContent: {
    paddingHorizontal: 16,
  },
  shelfFooterLoader: {
    marginLeft: 8,
    alignSelf: 'center',
  },
  loader: {
    marginTop: 60,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.button,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  retryText: {
    color: colors.background,
    fontWeight: '600',
  },
});

export default HomeScreen;

import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React, { useCallback, useState } from 'react';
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
import BookCard from '../components/BookCard';
import FilterChip from '../components/FilterChip';
import { CATEGORIES } from '../constants/categories';
import { colors, fonts, radius } from '../constants/theme';
import { useBooks } from '../hooks/useBooks';
import { Book, MainTabParamList, RootStackParamList } from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

const SKELETON_COUNT = 4;

const BookCardSkeleton: React.FC = () => (
  <View style={styles.skeletonCard}>
    <View style={styles.skeletonCover} />
    <View style={styles.skeletonLineWide} />
    <View style={styles.skeletonLineNarrow} />
  </View>
);

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const { books, loading, error, loadMore, refresh, search } = useBooks(
    activeCategory.query
  );
  const [refreshing, setRefreshing] = useState(false);

  const handleCategoryPress = useCallback(
    (category: (typeof CATEGORIES)[number]) => {
      setActiveCategory(category);
      search(category.query);
    },
    [search]
  );

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    refresh();
    setRefreshing(false);
  }, [refresh]);

  const handleBookPress = useCallback(
    (book: Book) => {
      navigation.navigate('BookDetails', { id: book.id });
    },
    [navigation]
  );

  const renderBook = useCallback(
    ({ item }: { item: Book }) => (
      <BookCard book={item} onPress={handleBookPress} />
    ),
    [handleBookPress]
  );

  const keyExtractor = useCallback((item: Book) => item.id, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={colors.primary}
        />
      }
    >
      <Text style={styles.screenTitle}>The Book Nook</Text>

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
        <View style={styles.skeletonRow}>
          {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
            <BookCardSkeleton key={index} />
          ))}
        </View>
      ) : (
        <FlatList
          data={books}
          keyExtractor={keyExtractor}
          renderItem={renderBook}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={
            <View style={styles.centered}>
              <Text style={styles.emptyText}>No books found.</Text>
            </View>
          }
          ListFooterComponent={
            loading && books.length > 0 ? (
              <ActivityIndicator
                style={styles.footerLoader}
                color={colors.primary}
              />
            ) : null
          }
        />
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
  screenTitle: {
    fontSize: 28,
    fontFamily: fonts.serif,
    color: colors.textPrimary,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  chipsRow: {
    flexGrow: 0,
  },
  chipsContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  list: {
    paddingHorizontal: 16,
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
  emptyText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  footerLoader: {
    marginHorizontal: 16,
    alignSelf: 'center',
  },
  skeletonRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  skeletonCard: {
    width: 130,
    backgroundColor: colors.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginRight: 12,
    padding: 8,
    aspectRatio: 2 / 3,
  },
  skeletonCover: {
    flex: 1,
    borderRadius: 8,
    backgroundColor: '#2A2A2A',
  },
  skeletonLineWide: {
    height: 10,
    borderRadius: 4,
    backgroundColor: '#2A2A2A',
    marginTop: 10,
    width: '80%',
  },
  skeletonLineNarrow: {
    height: 10,
    borderRadius: 4,
    backgroundColor: '#2A2A2A',
    marginTop: 6,
    width: '50%',
  },
});

export default HomeScreen;

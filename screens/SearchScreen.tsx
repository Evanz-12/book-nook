import { Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BookListRow from '../components/BookListRow';
import { colors, fonts, radius } from '../constants/theme';
import { useBooks } from '../hooks/useBooks';
import { Book, MainTabParamList, RootStackParamList } from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Search'>,
  NativeStackScreenProps<RootStackParamList>
>;

const SEARCH_DEBOUNCE_MS = 400;

const SearchScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { books, loading, error, loadMore, refresh, search } = useBooks();
  const [searchText, setSearchText] = useState(route.params?.label ?? '');
  const [refreshing, setRefreshing] = useState(false);

  // When arriving from a Home shelf's "See all" chevron, run that genre's
  // real query immediately and skip the very next debounced search below
  // (which would otherwise re-search using the friendly label text, e.g.
  // "Mystery", instead of the actual query, e.g. "subject:mystery").
  const skipNextDebounceRef = useRef(false);

  useEffect(() => {
    if (!route.params?.query) return;
    setSearchText(route.params.label);
    search(route.params.query);
    skipNextDebounceRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.params?.key]);

  const handleSearchSubmit = useCallback(() => {
    search(searchText.trim() || 'fiction');
  }, [search, searchText]);

  // Search live as the user types, so results update without needing to
  // find/press the keyboard's return key first.
  useEffect(() => {
    if (skipNextDebounceRef.current) {
      skipNextDebounceRef.current = false;
      return;
    }

    const handle = setTimeout(() => {
      search(searchText.trim() || 'fiction');
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(handle);
  }, [searchText, search]);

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

  const renderBook = useCallback(
    ({ item }: { item: Book }) => (
      <BookListRow book={item} onPress={handleBookPress} />
    ),
    [handleBookPress]
  );

  const keyExtractor = useCallback((item: Book) => item.id, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.screenTitle}>Search</Text>

      <View style={styles.searchRow}>
        <Pressable onPress={handleSearchSubmit} hitSlop={8}>
          <Ionicons
            name="search"
            size={18}
            color={colors.textSecondary}
            style={styles.searchIcon}
          />
        </Pressable>
        <TextInput
          style={styles.searchInput}
          placeholder="Search books..."
          placeholderTextColor={colors.textSecondary}
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearchSubmit}
          returnKeyType="search"
          testID="search-input"
        />
        {searchText.length > 0 && (
          <Pressable onPress={() => setSearchText('')} hitSlop={8}>
            <Ionicons
              name="close-circle"
              size={18}
              color={colors.textSecondary}
            />
          </Pressable>
        )}
      </View>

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
      ) : (
        <FlatList
          data={books}
          keyExtractor={keyExtractor}
          renderItem={renderBook}
          contentContainerStyle={styles.list}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          ListEmptyComponent={
            !loading ? (
              <View style={styles.centered}>
                <Text style={styles.emptyText}>No books found.</Text>
              </View>
            ) : null
          }
          ListFooterComponent={
            loading ? (
              <ActivityIndicator
                style={styles.footerLoader}
                color={colors.primary}
              />
            ) : null
          }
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
  screenTitle: {
    fontSize: 28,
    fontFamily: fonts.serif,
    color: colors.textPrimary,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.button,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    color: colors.textPrimary,
    fontSize: 14,
  },
  list: {
    paddingBottom: 24,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 80,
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
    marginVertical: 16,
  },
});

export default SearchScreen;

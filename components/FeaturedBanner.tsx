import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { colors, fonts, radius } from '../constants/theme';
import { Book } from '../types';
import CoverImage from './CoverImage';

interface FeaturedBannerProps {
  books: Book[];
  onPress: (book: Book) => void;
}

const BANNER_HEIGHT = 160;

// Large swipeable promo card at the top of Home — one page per featured
// book, with pagination dots below. Each page is a full screen-width slot
// so native paging snaps cleanly; the card itself sits inset within it.
const FeaturedBanner: React.FC<FeaturedBannerProps> = ({ books, onPress }) => {
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(event.nativeEvent.contentOffset.x / width);
      setActiveIndex(index);
    },
    [width]
  );

  if (books.length === 0) return null;

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
      >
        {books.map((book) => (
          <View key={book.id} style={{ width }}>
            <Pressable
              style={({ pressed }) => [
                styles.cardShadow,
                pressed && styles.pressed,
              ]}
              onPress={() => onPress(book)}
              testID={`featured-banner-${book.id}`}
            >
              <LinearGradient
                colors={['#1E2A30', '#16323D', '#0F1416']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
              >
                <View style={styles.info}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>Featured</Text>
                  </View>
                  <Text style={styles.title} numberOfLines={2}>
                    {book.title}
                  </Text>
                  <Text style={styles.author} numberOfLines={1}>
                    {book.author}
                  </Text>
                </View>
                <View style={styles.coverShadow}>
                  <CoverImage
                    uri={book.cover}
                    style={styles.cover}
                    title={book.title}
                  />
                </View>
              </LinearGradient>
            </Pressable>
          </View>
        ))}
      </ScrollView>

      {books.length > 1 && (
        <View style={styles.dots} testID="featured-banner-dots">
          {books.map((book, index) => (
            <View
              key={book.id}
              style={[styles.dot, index === activeIndex && styles.dotActive]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  cardShadow: {
    marginHorizontal: 16,
    borderRadius: radius.card,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 10,
  },
  card: {
    flexDirection: 'row',
    height: BANNER_HEIGHT,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: 'rgba(150, 191, 204, 0.35)',
    padding: 16,
    alignItems: 'center',
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.9,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: radius.chip,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.background,
  },
  title: {
    fontSize: 20,
    fontFamily: fonts.serif,
    color: colors.textPrimary,
  },
  author: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 6,
  },
  coverShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  cover: {
    width: 84,
    height: 126,
    borderRadius: radius.button,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.cardBorder,
    marginHorizontal: 3,
  },
  dotActive: {
    backgroundColor: colors.primary,
    width: 16,
  },
});

export default FeaturedBanner;

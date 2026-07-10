import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, fonts, radius } from '../constants/theme';
import { Book } from '../types';
import PriceDisplay from './PriceDisplay';

interface BookCardProps {
  book: Book;
  onPress: (book: Book) => void;
}

const CARD_WIDTH = 130;

// Vertical card used in the Home screen's horizontal-scrolling sections.
const BookCard: React.FC<BookCardProps> = ({ book, onPress }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(book)}
      testID={`book-card-${book.id}`}
    >
      <View style={styles.coverContainer}>
        {!imageLoaded && (
          <ActivityIndicator
            style={styles.coverLoader}
            size="small"
            color={colors.secondary}
          />
        )}
        <Image
          source={{ uri: book.cover }}
          style={styles.cover}
          onLoad={() => setImageLoaded(true)}
          resizeMode="cover"
        />
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>
        <View style={styles.footer}>
          <PriceDisplay price={book.price} size="small" />
          <Text style={styles.rating}>★ {book.rating.toFixed(1)}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginRight: 12,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.7,
  },
  coverContainer: {
    width: '100%',
    aspectRatio: 2 / 3,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverLoader: {
    position: 'absolute',
  },
  cover: {
    width: '100%',
    height: '100%',
  },
  info: {
    padding: 8,
  },
  title: {
    fontSize: 16,
    fontFamily: fonts.serifSemiBold,
    color: colors.textPrimary,
  },
  author: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  rating: {
    fontSize: 12,
    color: colors.secondary,
  },
});

export default React.memo(BookCard);

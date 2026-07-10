import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, fonts } from '../constants/theme';
import { Book } from '../types';
import PriceDisplay from './PriceDisplay';

interface BookListRowProps {
  book: Book;
  onPress: (book: Book) => void;
}

// Full-width row used for search results: cover thumbnail left,
// title/author/price/rating right.
const BookListRow: React.FC<BookListRowProps> = ({ book, onPress }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      onPress={() => onPress(book)}
      testID={`book-row-${book.id}`}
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
  row: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: 8,
    marginHorizontal: 16,
    marginVertical: 6,
  },
  pressed: {
    opacity: 0.7,
  },
  coverContainer: {
    width: 60,
    height: 90,
    borderRadius: 8,
    overflow: 'hidden',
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
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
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
    paddingRight: 8,
  },
  rating: {
    fontSize: 12,
    color: colors.secondary,
  },
});

export default React.memo(BookListRow);

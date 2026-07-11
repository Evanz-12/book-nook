import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../constants/theme';
import { Book } from '../types';
import CoverImage from './CoverImage';
import PriceDisplay from './PriceDisplay';
import Rating from './Rating';

interface BookListRowProps {
  book: Book;
  onPress: (book: Book) => void;
}

// Full-width row used for search results: cover thumbnail left,
// title/author/price/rating right.
const BookListRow: React.FC<BookListRowProps> = ({ book, onPress }) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      onPress={() => onPress(book)}
      testID={`book-row-${book.id}`}
    >
      <CoverImage
        uri={book.cover}
        style={styles.coverContainer}
        iconSize={22}
        title={book.title}
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>
        <View style={styles.footer}>
          <PriceDisplay price={book.price} size="small" />
          <Rating value={book.rating} />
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  pressed: {
    opacity: 0.7,
  },
  coverContainer: {
    width: 60,
    height: 90,
    borderRadius: 8,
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
});

export default React.memo(BookListRow);

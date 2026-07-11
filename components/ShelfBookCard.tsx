import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '../constants/theme';
import { Book } from '../types';
import CoverImage from './CoverImage';

interface ShelfBookCardProps {
  book: Book;
  onPress: (book: Book) => void;
}

const CARD_WIDTH = 100;
const COVER_HEIGHT = 150;

// Compact cover-forward card used in Home/Library's named horizontal
// shelves (Netflix/Wattpad style) — packed close together like a real shelf.
const ShelfBookCard: React.FC<ShelfBookCardProps> = ({ book, onPress }) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(book)}
      testID={`shelf-book-card-${book.id}`}
    >
      <View style={styles.coverShadow}>
        <CoverImage uri={book.cover} style={styles.cover} title={book.title} />
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {book.title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    marginRight: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  coverShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 6,
  },
  cover: {
    width: CARD_WIDTH,
    height: COVER_HEIGHT,
    borderRadius: radius.button,
  },
  title: {
    fontSize: 12,
    fontFamily: fonts.serifSemiBold,
    color: colors.textPrimary,
    marginTop: 6,
    textAlign: 'center',
  },
});

export default React.memo(ShelfBookCard);

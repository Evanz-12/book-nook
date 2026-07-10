import React, { useRef } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '../constants/theme';
import { Book } from '../types';
import PriceDisplay from './PriceDisplay';

interface BookDetailsProps {
  book: Book;
  onCoverLayout?: (position: { x: number; y: number }) => void;
}

const BookDetails: React.FC<BookDetailsProps> = ({ book, onCoverLayout }) => {
  const coverRef = useRef<View>(null);

  return (
    <View>
      <View style={styles.header}>
        <View
          ref={coverRef}
          onLayout={() => {
            coverRef.current?.measureInWindow((x, y, width, height) => {
              onCoverLayout?.({ x: x + width / 2, y: y + height / 2 });
            });
          }}
        >
          <Image
            source={{ uri: book.cover }}
            style={styles.cover}
            resizeMode="cover"
          />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.title}>{book.title}</Text>
          <Text style={styles.author}>{book.author}</Text>
          <Text style={styles.rating}>
            ★ {book.rating.toFixed(1)} · {book.reviews.length} reviews
          </Text>
          <PriceDisplay price={book.price} size="large" />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{book.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Reviews</Text>
        {book.reviews.map((review) => (
          <View key={review.id} style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <Text style={styles.reviewUser}>{review.user}</Text>
              <Text style={styles.reviewRating}>★ {review.rating}</Text>
            </View>
            <Text style={styles.reviewComment}>{review.comment}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    padding: 16,
  },
  cover: {
    width: 120,
    height: 180,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    backgroundColor: colors.card,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontFamily: fonts.serif,
    color: colors.textPrimary,
  },
  author: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textSecondary,
    marginTop: 4,
  },
  rating: {
    fontSize: 14,
    color: colors.secondary,
    marginTop: 8,
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  reviewCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: 12,
    marginBottom: 10,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  reviewUser: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  reviewRating: {
    fontSize: 14,
    color: colors.primary,
  },
  reviewComment: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
});

export default BookDetails;

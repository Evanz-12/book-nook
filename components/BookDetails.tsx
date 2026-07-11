import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '../constants/theme';
import { Book } from '../types';
import { stripMarkdown } from '../utils/stripMarkdown';
import CoverImage from './CoverImage';
import PriceDisplay from './PriceDisplay';
import Rating from './Rating';

interface BookDetailsProps {
  book: Book;
}

export interface BookDetailsHandle {
  // Measures the cover's current on-screen position. Called at the moment
  // "Add to Cart" is pressed (not just once on mount) so the fly-to-cart
  // animation starts from the right spot even if the user has scrolled.
  measureCover: (callback: (position: { x: number; y: number }) => void) => void;
}

const BookDetails = forwardRef<BookDetailsHandle, BookDetailsProps>(
  ({ book }, ref) => {
    const coverRef = useRef<View>(null);

    useImperativeHandle(ref, () => ({
      measureCover: (callback) => {
        coverRef.current?.measureInWindow((x, y, width, height) => {
          callback({ x: x + width / 2, y: y + height / 2 });
        });
      },
    }));

    return (
      <View>
        <View style={styles.header}>
          <View ref={coverRef}>
            <CoverImage
              uri={book.cover}
              style={styles.cover}
              iconSize={36}
              title={book.title}
            />
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>{book.author}</Text>
            <View style={styles.ratingRow}>
              <Rating value={book.rating} size={14} />
              <Text style={styles.reviewCount}>
                · {book.reviews.length} reviews
              </Text>
            </View>
            <PriceDisplay price={book.price} size="large" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            {stripMarkdown(book.description)}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reviews</Text>
          {book.reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Text style={styles.reviewUser}>{review.user}</Text>
                <Rating value={review.rating} color={colors.primary} />
              </View>
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  }
);

BookDetails.displayName = 'BookDetails';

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
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  reviewCount: {
    fontSize: 14,
    color: colors.secondary,
    marginLeft: 4,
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
  reviewComment: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
});

export default BookDetails;

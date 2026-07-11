import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageStyle,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { colors, fonts } from '../constants/theme';

interface CoverImageProps {
  uri: string;
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  iconSize?: number;
  // Book title, used to render a styled "no cover" placeholder (tinted
  // card + initial letter) instead of a plain icon when one is known.
  title?: string;
}

// A handful of muted, dark-theme-friendly tints so "no cover" placeholders
// don't all look identical — picked deterministically from the title so
// the same book always gets the same placeholder color.
const PLACEHOLDER_TINTS = ['#2A3B40', '#3A3225', '#2F2A3D', '#243B2E', '#3D2A2A'];

const hashTitle = (title: string): number => {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = (hash << 5) - hash + title.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

// Wraps a book cover Image with a loading spinner and a graceful fallback
// if the cover fails to load — several seed covers 404 since not every
// ISBN has an Open Library scan on file. When a title is known, the
// fallback is a tinted card with the book's initial rather than a generic
// icon, so a missing cover reads as an intentional placeholder, not a
// broken image.
const CoverImage: React.FC<CoverImageProps> = ({
  uri,
  style,
  imageStyle,
  iconSize = 28,
  title,
}) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    'loading'
  );

  const renderFallback = () => {
    const initial = title?.trim().charAt(0).toUpperCase();

    if (!initial) {
      return (
        <Ionicons
          name="book-outline"
          size={iconSize}
          color={colors.textSecondary}
        />
      );
    }

    const tint = PLACEHOLDER_TINTS[hashTitle(title!) % PLACEHOLDER_TINTS.length];

    return (
      <View style={[StyleSheet.absoluteFill, styles.placeholder, { backgroundColor: tint }]}>
        <Text style={[styles.placeholderInitial, { fontSize: iconSize * 1.5 }]}>
          {initial}
        </Text>
        <Ionicons
          name="book-outline"
          size={iconSize * 0.5}
          color={colors.textPrimary}
          style={styles.placeholderIcon}
        />
      </View>
    );
  };

  return (
    <View style={[styles.container, style]}>
      {status === 'loading' && (
        <ActivityIndicator
          style={styles.centered}
          size="small"
          color={colors.secondary}
        />
      )}
      {status === 'error' ? (
        renderFallback()
      ) : (
        <Image
          source={{ uri }}
          style={[StyleSheet.absoluteFill, imageStyle]}
          resizeMode="cover"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centered: {
    position: 'absolute',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderInitial: {
    fontFamily: fonts.serif,
    color: colors.textPrimary,
    opacity: 0.9,
  },
  placeholderIcon: {
    marginTop: 6,
    opacity: 0.7,
  },
});

export default CoverImage;

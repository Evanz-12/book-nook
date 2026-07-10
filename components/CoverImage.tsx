import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageStyle,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { colors } from '../constants/theme';

interface CoverImageProps {
  uri: string;
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  iconSize?: number;
}

// Wraps a book cover Image with a loading spinner and a graceful
// Ionicons fallback (instead of a blank dark box) if the cover fails
// to load — several seed covers 404 since not every ISBN has an
// Open Library scan on file.
const CoverImage: React.FC<CoverImageProps> = ({
  uri,
  style,
  imageStyle,
  iconSize = 28,
}) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    'loading'
  );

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
        <Ionicons
          name="book-outline"
          size={iconSize}
          color={colors.textSecondary}
        />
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
});

export default CoverImage;

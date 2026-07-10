export const colors = {
  background: '#111111',
  card: '#1E1E1E',
  cardBorder: '#2A2A2A',
  primary: '#96BFCC',
  secondary: '#BCBFA0',
  textPrimary: '#F5F5F5',
  textSecondary: '#9B9B9B',
  surface: '#FFFFFF',
  error: '#E05555',
  success: '#4CAF50',
};

export const fonts = {
  serif: 'PlayfairDisplay_700Bold',
  serifSemiBold: 'PlayfairDisplay_600SemiBold',
};

export const typography = {
  screenTitle: { fontSize: 28, fontWeight: '700' as const, fontFamily: fonts.serif },
  bookTitle: { fontSize: 16, fontWeight: '600' as const, fontFamily: fonts.serifSemiBold },
  author: { fontSize: 13, fontWeight: '400' as const },
  price: { fontSize: 15, fontWeight: '700' as const },
  body: { fontSize: 14, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '400' as const },
};

export const radius = {
  card: 12,
  button: 8,
  chip: 20,
};

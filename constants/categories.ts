export interface Category {
  label: string;
  query: string;
  // Full override for Home's shelf header text; defaults to
  // `Because you like ${label}`. "All" gets its own honest title instead
  // of a specific-sounding genre name it doesn't actually filter to.
  shelfTitle?: string;
}

// Filter chips shown on Home; each maps to an Open Library search query
// standing in for a genre since the API has no first-class category field.
export const CATEGORIES: Category[] = [
  { label: 'All', query: 'fiction', shelfTitle: 'Recommended For You' },
  { label: 'Mystery', query: 'subject:mystery' },
  { label: 'Romance', query: 'subject:romance' },
  { label: 'Sci-Fi', query: 'subject:science_fiction' },
  { label: 'Biography', query: 'subject:biography' },
];

export interface Category {
  label: string;
  query: string;
}

// Filter chips shown on Home; each maps to an Open Library search query
// standing in for a genre since the API has no first-class category field.
export const CATEGORIES: Category[] = [
  { label: 'Fiction', query: 'fiction' },
  { label: 'Mystery', query: 'subject:mystery' },
  { label: 'Romance', query: 'subject:romance' },
  { label: 'Sci-Fi', query: 'subject:science_fiction' },
  { label: 'Biography', query: 'subject:biography' },
];

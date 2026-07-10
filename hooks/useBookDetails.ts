import { useEffect, useState } from 'react';
import { MOCK_BOOKS } from '../constants/mockData';
import { fetchBookDetails } from '../services/api';
import { Book } from '../types';

interface UseBookDetailsResult {
  book: Book | null;
  loading: boolean;
  error: string | null;
}

export const useBookDetails = (id: string): UseBookDetailsResult => {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    // Seed catalog entries aren't real Open Library work ids, so resolve
    // them locally instead of hitting the API and getting a 404.
    const mockBook = MOCK_BOOKS.find((candidate) => candidate.id === id);
    if (mockBook) {
      setBook(mockBook);
      setLoading(false);
      setError(null);
      return;
    }

    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchBookDetails(id);
        if (isMounted) setBook(result);
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : 'Failed to load book details.'
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [id]);

  return { book, loading, error };
};

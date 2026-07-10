import { useEffect, useState } from 'react';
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

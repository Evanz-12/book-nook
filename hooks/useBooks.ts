import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchBooks } from '../services/api';
import { Book } from '../types';

interface UseBooksResult {
  books: Book[];
  loading: boolean;
  error: string | null;
  loadMore: () => void;
  refresh: () => void;
  search: (query: string) => void;
}

export const useBooks = (initialQuery: string = 'fiction'): UseBooksResult => {
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  // Guards against stale requests overwriting newer ones when the
  // query changes while a previous fetch is still in flight.
  const requestId = useRef(0);

  const loadBooks = useCallback(
    async (targetQuery: string, targetPage: number, append: boolean) => {
      const currentRequest = ++requestId.current;
      setLoading(true);
      setError(null);

      try {
        const results = await fetchBooks(targetQuery, targetPage);

        if (currentRequest !== requestId.current) return;

        setBooks((prev) => (append ? [...prev, ...results] : results));
        setHasMore(results.length > 0);
      } catch (err) {
        if (currentRequest !== requestId.current) return;
        setError(
          err instanceof Error ? err.message : 'Failed to load books.'
        );
      } finally {
        if (currentRequest === requestId.current) setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    loadBooks(query, 1, false);
  }, [query, loadBooks]);

  const loadMore = useCallback(() => {
    if (loading || !hasMore) return;
    const nextPage = page + 1;
    setPage(nextPage);
    loadBooks(query, nextPage, true);
  }, [loading, hasMore, page, query, loadBooks]);

  const refresh = useCallback(() => {
    setPage(1);
    loadBooks(query, 1, false);
  }, [query, loadBooks]);

  const search = useCallback((newQuery: string) => {
    setPage(1);
    setQuery(newQuery);
  }, []);

  return { books, loading, error, loadMore, refresh, search };
};

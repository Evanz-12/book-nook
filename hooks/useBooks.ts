import { useCallback, useEffect, useRef, useState } from 'react';
import { getMockBooksForQuery } from '../constants/mockData';
import { fetchBooks } from '../services/api';
import { Book } from '../types';

interface UseBooksResult {
  books: Book[];
  loading: boolean;
  error: string | null;
  loadMore: () => void;
  refresh: () => Promise<void>;
  search: (query: string) => void;
}

interface UseBooksOptions {
  // Pre-fills `books` with the local mock catalog so the screen isn't
  // empty on first paint; real results replace it as soon as they arrive,
  // and it stays on screen (instead of a blank error state) if the first
  // fetch fails.
  seedWithMockData?: boolean;
}

export const useBooks = (
  initialQuery: string = 'fiction',
  options: UseBooksOptions = {}
): UseBooksResult => {
  const { seedWithMockData = false } = options;
  const [books, setBooks] = useState<Book[]>(
    seedWithMockData ? getMockBooksForQuery(initialQuery) : []
  );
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
    // Show the genre-matched seed shelf immediately so switching chips
    // never looks empty while the real fetch for the new query is in flight.
    if (seedWithMockData) {
      setBooks(getMockBooksForQuery(query));
    }
    loadBooks(query, 1, false);
  }, [query, loadBooks, seedWithMockData]);

  const loadMore = useCallback(() => {
    if (loading || !hasMore) return;
    const nextPage = page + 1;
    setPage(nextPage);
    loadBooks(query, nextPage, true);
  }, [loading, hasMore, page, query, loadBooks]);

  const refresh = useCallback(() => {
    setPage(1);
    // Returned so callers (pull-to-refresh handlers) can await it — without
    // this, `setRefreshing(false)` ran in the same tick as `setRefreshing(true)`,
    // so RefreshControl's spinner never had a moment where `refreshing` was
    // actually true long enough to render.
    return loadBooks(query, 1, false);
  }, [query, loadBooks]);

  const search = useCallback((newQuery: string) => {
    setPage(1);
    setQuery(newQuery);
  }, []);

  return { books, loading, error, loadMore, refresh, search };
};

import { useState, useEffect } from 'react';
import { useDebounce } from './useDebounce.ts';
import { searchFoods } from '../api/usda.ts';
import { normalizeSearchResults } from '../utils/nutrients.ts';
import type { Food } from '../types/food.ts';

export function useFoodSearch(query: string) {
  const debouncedQuery = useDebounce(query, 300);
  const [results, setResults] = useState<Food[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!debouncedQuery || debouncedQuery.length < 2) {
      setResults([]);
      return;
    }

    const abortController = new AbortController();
    setIsLoading(true);
    setError(null);

    searchFoods(debouncedQuery, { pageSize: 25 }, abortController.signal)
      .then(response => {
        if (!abortController.signal.aborted) {
          setResults(normalizeSearchResults(response.foods));
        }
      })
      .catch(err => {
        if (!abortController.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Search failed');
        }
      })
      .finally(() => {
        if (!abortController.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => abortController.abort();
  }, [debouncedQuery]);

  return { results, isLoading, error };
}

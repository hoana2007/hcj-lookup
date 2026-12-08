import { useEffect, useMemo, useState } from 'react';
import { search } from '../utils/searchIndex';

/** Search với debounce ~150ms như thiết kế. */
export function useSearch(initial = '') {
  const [query, setQuery] = useState(initial);
  const [category, setCategory] = useState('all');
  const [debounced, setDebounced] = useState(initial);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query), 150);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (initial !== undefined) setQuery(initial);
  }, [initial]);

  const results = useMemo(() => search(debounced, category), [debounced, category]);

  return { query, setQuery, category, setCategory, debounced, results };
}

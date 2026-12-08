import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'hcj-recent';
const MAX_ITEMS = 8;

function readRecent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, MAX_ITEMS) : [];
  } catch {
    return [];
  }
}

export function useRecent() {
  const [recent, setRecent] = useState(readRecent);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recent));
    } catch {
      // bỏ qua
    }
  }, [recent]);

  const addRecent = useCallback((id) => {
    if (!id) return;
    setRecent((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, MAX_ITEMS));
  }, []);

  const clearRecent = useCallback(() => setRecent([]), []);

  return { recent, addRecent, clearRecent };
}

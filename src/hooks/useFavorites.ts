'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'sp_favs';

const readFavorites = (): string[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
};

export default function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setFavorites(readFavorites());
  }, []);

  const toggleFavorite = useCallback((fontId: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(fontId)
        ? prev.filter((id) => id !== fontId)
        : [...prev, fontId];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isFavorite = useCallback(
    (fontId: string) => favorites.includes(fontId),
    [favorites]
  );

  return { favorites, isFavorite, toggleFavorite };
}

import { createContext, use, useEffect, useState, type PropsWithChildren } from 'react';

import { loadFavorites, saveFavorites } from '@/services/favorites';
import type { Verse } from '@/types/bible';

interface FavoritesValue {
  favorites: Verse[];
  isFavorite: (id: string) => boolean;
  toggle: (verse: Verse) => void;
}

const FavoritesContext = createContext<FavoritesValue | null>(null);

export function FavoritesProvider({ children }: PropsWithChildren) {
  // null = ainda carregando; assim nunca gravamos uma lista vazia por cima da salva.
  const [favorites, setFavorites] = useState<Verse[] | null>(null);

  useEffect(() => {
    loadFavorites().then(setFavorites);
  }, []);

  useEffect(() => {
    if (favorites) saveFavorites(favorites);
  }, [favorites]);

  const list = favorites ?? [];
  const value: FavoritesValue = {
    favorites: list,
    isFavorite: (id) => list.some((verse) => verse.id === id),
    toggle: (verse) =>
      setFavorites((current) => {
        if (!current) return current;
        return current.some((item) => item.id === verse.id)
          ? current.filter((item) => item.id !== verse.id)
          : [verse, ...current];
      }),
  };

  return <FavoritesContext value={value}>{children}</FavoritesContext>;
}

export function useFavorites() {
  const value = use(FavoritesContext);
  if (!value) throw new Error('useFavorites precisa estar dentro de FavoritesProvider');
  return value;
}

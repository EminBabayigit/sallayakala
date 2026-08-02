'use client';

import { useState, useEffect, useCallback } from 'react';
import { FavoritesService } from '@/services/FavoritesService';
import type { FavoriteItem, RecentTackle } from '@/types';

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [recentTackles, setRecentTackles] = useState<RecentTackle[]>([]);

  const refresh = useCallback(() => {
    setFavorites(FavoritesService.getFavorites());
    setRecentTackles(FavoritesService.getRecentTackles());
  }, []);

  useEffect(() => {
    setTimeout(refresh, 0);
    const handler = () => refresh();
    window.addEventListener('favorites-changed', handler);
    return () => window.removeEventListener('favorites-changed', handler);
  }, [refresh]);

  const toggleFavorite = useCallback((fishId: string) => {
    const result = FavoritesService.toggleFavorite(fishId);
    refresh();
    return result;
  }, [refresh]);

  const isFavorite = useCallback((fishId: string) => {
    return FavoritesService.isFavorite(fishId);
  }, []);

  const addRecentTackle = useCallback(
    (fishId: string, fishName: string, rigId: string) => {
      FavoritesService.addRecentTackle(fishId, fishName, rigId);
      refresh();
    },
    [refresh]
  );

  return {
    favorites,
    recentTackles,
    toggleFavorite,
    isFavorite,
    addRecentTackle,
  };
}

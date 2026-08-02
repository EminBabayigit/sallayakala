// ============================================
// OLTA AI - Favoriler Servisi
// localStorage tabanlı favori ve son kullanılan
// takım yönetimi. Veritabanı kullanmaz.
// ============================================

import type { FavoriteItem, RecentTackle } from '@/types';

const FAVORITES_KEY = 'olta-ai-favorites';
const RECENT_TACKLES_KEY = 'olta-ai-recent-tackles';
const MAX_RECENT_TACKLES = 10;

class FavoritesServiceClass {
  // --- Favoriler ---
  getFavorites(): FavoriteItem[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(FAVORITES_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  addFavorite(fishId: string): void {
    if (typeof window === 'undefined') return;
    const favorites = this.getFavorites();
    if (favorites.some((f) => f.fishId === fishId)) return;

    favorites.push({
      fishId,
      addedAt: new Date().toISOString(),
    });

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    window.dispatchEvent(new Event('favorites-changed'));
  }

  removeFavorite(fishId: string): void {
    if (typeof window === 'undefined') return;
    const favorites = this.getFavorites().filter((f) => f.fishId !== fishId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    window.dispatchEvent(new Event('favorites-changed'));
  }

  isFavorite(fishId: string): boolean {
    return this.getFavorites().some((f) => f.fishId === fishId);
  }

  toggleFavorite(fishId: string): boolean {
    if (this.isFavorite(fishId)) {
      this.removeFavorite(fishId);
      return false;
    } else {
      this.addFavorite(fishId);
      return true;
    }
  }

  // --- Son Kullanılan Takımlar ---
  getRecentTackles(): RecentTackle[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(RECENT_TACKLES_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  addRecentTackle(fishId: string, fishName: string, rigId: string): void {
    if (typeof window === 'undefined') return;
    let recents = this.getRecentTackles();

    // Aynı balık + takım kombinasyonunu kaldır (yeniden eklenecek)
    recents = recents.filter(
      (r) => !(r.fishId === fishId && r.rigId === rigId)
    );

    recents.unshift({
      fishId,
      fishName,
      rigId,
      usedAt: new Date().toISOString(),
    });

    // Maksimum sayıyı aşma
    if (recents.length > MAX_RECENT_TACKLES) {
      recents = recents.slice(0, MAX_RECENT_TACKLES);
    }

    localStorage.setItem(RECENT_TACKLES_KEY, JSON.stringify(recents));
  }

  clearRecentTackles(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(RECENT_TACKLES_KEY);
  }
}

export const FavoritesService = new FavoritesServiceClass();

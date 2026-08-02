// ============================================
// OLTA AI - AI Öneri Motoru
// JSON tabanlı skor hesaplama sistemi.
// Kullanıcı seçimlerini balık verileriyle eşleştirir.
// ============================================

import type {
  Fish,
  WizardState,
  ScoredFish,
  RecommendationResult,
  TackleRecommendation,
} from '@/types';
import { DataService } from './DataService';

// Ağırlık sabitleri
const WEIGHTS = {
  LOCATION: 30,
  TIME: 25,
  REGION: 20,
  SEASON: 15,
  STYLE: 10,
} as const;

const MIN_SCORE_THRESHOLD = 15;

class RecommendationEngineClass {
  /**
   * Kullanıcının wizard seçimlerine göre balıkları skorlar ve sıralar.
   */
  async getRecommendations(state: WizardState): Promise<RecommendationResult> {
    const allFish = await DataService.getFish();
    const currentMonth = new Date().getMonth() + 1;

    const scoredFish: ScoredFish[] = allFish
      .map((fish) => this.scoreFish(fish, state, currentMonth))
      .filter((sf) => sf.score >= MIN_SCORE_THRESHOLD)
      .sort((a, b) => b.score - a.score);

    return {
      scoredFish,
      totalFound: scoredFish.length,
      filters: state,
    };
  }

  /**
   * Tek bir balık için skor hesaplar.
   */
  private scoreFish(
    fish: Fish,
    state: WizardState,
    currentMonth: number
  ): ScoredFish {
    let score = 0;

    // 1. Lokasyon eşleşmesi (+30)
    const locationMatch =
      state.spot !== null &&
      Array.isArray(fish.allowedLocationTypes) &&
      fish.allowedLocationTypes.includes(state.spot.type);
    if (locationMatch) score += WEIGHTS.LOCATION;

    // 2. Zaman eşleşmesi (+25)
    const timeMatch =
      state.timeOfDay !== null && 
      Array.isArray(fish.bestTime) &&
      fish.bestTime.includes(state.timeOfDay);
    if (timeMatch) score += WEIGHTS.TIME;

    // 3. Bölge eşleşmesi (+20)
    const regionMatch =
      state.cityId !== null && 
      Array.isArray(fish.regions) &&
      fish.regions.includes(state.cityId);
    if (regionMatch) score += WEIGHTS.REGION;

    // 4. Sezon eşleşmesi (+15)
    const seasonMatch = Array.isArray(fish.bestSeason) && fish.bestSeason.includes(currentMonth);
    if (seasonMatch) score += WEIGHTS.SEASON;

    // 5. Stil eşleşmesi (+10)
    const styleMatch =
      !Array.isArray(state.fishingStyles) ||
      state.fishingStyles.length === 0 ||
      (Array.isArray(fish.fishingStyles) && state.fishingStyles.some((style) => fish.fishingStyles?.includes(style)));
    if (styleMatch && Array.isArray(state.fishingStyles) && state.fishingStyles.length > 0) score += WEIGHTS.STYLE;

    // Bonus: Eğer tüm kriterler eşleştiyse +5 bonus
    if (locationMatch && timeMatch && regionMatch && seasonMatch && styleMatch) {
      score += 5;
    }

    // Skor normalize (max 105 -> 0-100 arası)
    const normalizedScore = Math.min(100, Math.round((score / 105) * 100));

    return {
      fish,
      score: normalizedScore,
      matchDetails: {
        locationMatch,
        timeMatch,
        regionMatch,
        seasonMatch,
        styleMatch,
      },
    };
  }

  /**
   * Belirli bir balık için tam takım önerisi döner.
   */
  async getTackleRecommendation(
    fishId: string
  ): Promise<TackleRecommendation | null> {
    const fish = await DataService.getFishById(fishId);
    if (!fish) return null;

    const [rod, reel, line, hook, rig] = await Promise.all([
      DataService.getRodById(fish.bestRodId),
      DataService.getReelById(fish.bestReelId),
      DataService.getLineById(fish.bestLineId),
      DataService.getHookById(fish.bestHookId),
      DataService.getRigById(fish.bestRigId),
    ]);

    // Kurşunları getir
    const allSinkers = await DataService.getSinkers();
    const sinkers = allSinkers.filter((s) =>
      fish.bestSinkerIds.includes(s.id)
    );
    const primarySinker = sinkers[0] ?? allSinkers[0];

    if (!rod || !reel || !line || !hook || !rig) return null;

    return {
      rod,
      reel,
      line,
      hook,
      sinker: primarySinker,
      rig,
      bait: fish.bestBait,
      extras: this.getExtras(fish),
    };
  }

  /**
   * Balığa göre ek malzeme önerileri
   */
  private getExtras(fish: Fish): string[] {
    const extras: string[] = [];

    if (fish.fishingStyles.includes('spin') || fish.fishingStyles.includes('sahte')) {
      extras.push('Snap Klips');
      extras.push('Fluorocarbon Öncül');
    }

    if (fish.fishingStyles.includes('capari')) {
      extras.push('Çelik Takoz (Lüfer için)');
    }

    if (fish.fishingStyles.includes('yemli')) {
      extras.push('Fırdöndü');
      extras.push('Yem Kovası');
    }

    if (fish.fishingStyles.includes('samandirali')) {
      extras.push('Şamandıra');
      extras.push('Şamandıra Stoperi');
      extras.push('Kesme Kurşun');
    }

    extras.push('Makas');
    extras.push('Pense');
    extras.push('Sülük / Bez');

    return extras;
  }
}

export const RecommendationEngine = new RecommendationEngineClass();

// ============================================
// OLTA AI - Veri Servis Katmanı
// Lazy Loading ve Fallback (Varsayılan Değer) Sistemli
// ============================================

import type {
  City,
  District,
  Fish,
  Rod,
  Reel,
  Line,
  Hook,
  Sinker,
  Rig,
  SetupStep,
  Tutorial,
  LocationData,
  Spot,
} from '@/types';

class DataServiceClass {
  // --- Lazy Loading Yardımcıları ---
  private async load<T>(path: string): Promise<T> {
    try {
      // Dinamik import ile Next.js chunking/lazy loading avantajını kullanıyoruz
      const dataModule = await import(`@/data/${path}.json`);
      return dataModule.default as T;
    } catch (e) {
      console.warn(`[DataService] ${path} yüklenemedi, fallback devreye giriyor.`, e);
      return [] as unknown as T;
    }
  }

  // --- Şehirler ---
  async getCities(): Promise<City[]> {
    try {
      const cities = await this.load<City[]>('cities');
      return cities.sort((a, b) => a.name.localeCompare(b.name, 'tr-TR'));
    } catch { return []; }
  }

  async getCityById(id: string): Promise<City | null> {
    try {
      const cities = await this.getCities();
      return cities.find((c) => c.id === id) ?? null;
    } catch { return null; }
  }

  async searchCities(query: string): Promise<City[]> {
    try {
      const cities = await this.getCities();
      const q = query.toLocaleLowerCase('tr-TR').trim();
      if (!q) return cities;
      return cities.filter((c) => c.name.toLocaleLowerCase('tr-TR').includes(q));
    } catch { return []; }
  }

  // --- İlçeler ---
  async getDistrictsByCityId(cityId: string): Promise<District[]> {
    try {
      const districts = await this.load<District[]>('districts');
      return districts
        .filter((d) => d.cityId === cityId)
        .sort((a, b) => a.name.localeCompare(b.name, 'tr-TR'));
    } catch { return []; }
  }

  async getDistrictById(id: string): Promise<District | null> {
    try {
      const districts = await this.load<District[]>('districts');
      return districts.find((d) => d.id === id) ?? null;
    } catch { return null; }
  }

  // --- Lokasyonlar ve Noktalar (Spots) ---
  async getLocationData(cityId: string, districtId: string): Promise<LocationData> {
    try {
      const locations = await this.load<LocationData[]>('locations');
      const data = locations.find((l) => l.cityId === cityId && l.districtId === districtId);
      
      if (data && data.spots && data.spots.length > 0) {
        return data;
      }
      
      // FALLBACK MEKANİZMASI: Eğer bu ilçe için özel bir nokta yoksa genel noktalar dön.
      return {
        cityId,
        districtId,
        spots: [
          { id: `${districtId}-genel-kiyi`, name: 'Genel Kıyı / Sahil', type: 'kiyi', water: 'Deniz' },
          { id: `${districtId}-genel-iskele`, name: 'Genel İskele', type: 'iskele', water: 'Deniz' },
          { id: `${districtId}-genel-tekne`, name: 'Tekne Avı Alanı', type: 'tekne', water: 'Deniz' },
        ],
      };
    } catch {
      // JSON hiç okunamazsa bile uygulama çökmesin
      return {
        cityId,
        districtId,
        spots: [
          { id: 'genel-kiyi', name: 'Genel Kıyı', type: 'kiyi', water: 'Deniz' },
          { id: 'genel-iskele', name: 'Genel İskele', type: 'iskele', water: 'Deniz' },
        ],
      };
    }
  }

  async getSpotById(spotId: string): Promise<Spot | null> {
    try {
      const locations = await this.load<LocationData[]>('locations');
      for (const loc of locations) {
        if (!loc.spots) continue;
        const spot = loc.spots.find((s) => s.id === spotId);
        if (spot) return spot;
      }
      // Eğer spot "genel-kiyi" gibi bir fallback ise sahte obje dön
      if (spotId.includes('genel-kiyi')) return { id: spotId, name: 'Genel Kıyı', type: 'kiyi', water: 'Deniz' };
      if (spotId.includes('genel-iskele')) return { id: spotId, name: 'Genel İskele', type: 'iskele', water: 'Deniz' };
      if (spotId.includes('genel-tekne')) return { id: spotId, name: 'Genel Tekne Avı', type: 'tekne', water: 'Deniz' };
      return null;
    } catch { return null; }
  }

  // --- Balıklar ---
  async getFish(): Promise<Fish[]> {
    try { 
      const rawFish = await this.load<Partial<Fish>[]>('fish');
      return rawFish.map(f => {
        // Validation and Defaults
        if (!f.allowedLocationTypes) {
          console.warn(`[DataService] Fish ${f.name} missing 'allowedLocationTypes'. Using defaults.`);
        }
        
        return {
          ...f,
          // Guarantee arrays
          allowedLocationTypes: Array.isArray(f.allowedLocationTypes) ? f.allowedLocationTypes : [],
          allowedLocations: Array.isArray((f as Record<string, unknown>).allowedLocations) ? (f as Record<string, unknown>).allowedLocations : [],
          bestTime: Array.isArray(f.bestTime) ? f.bestTime : [],
          bestSeason: Array.isArray(f.bestSeason) ? f.bestSeason : [],
          bestBait: Array.isArray(f.bestBait) ? f.bestBait : [],
          tips: Array.isArray(f.tips) ? f.tips : [],
          regions: Array.isArray(f.regions) ? f.regions : [],
          fishingStyles: Array.isArray(f.fishingStyles) ? f.fishingStyles : [],
          allowedWaters: Array.isArray(f.allowedWaters) ? f.allowedWaters : [],
          
          // Guarantee primitive fallbacks
          name: f.name || 'Bilinmeyen Balık',
          description: f.description || 'Kısa açıklama bulunamadı.',
          image: f.image || '/images/fish-placeholder.png',
          difficulty: f.difficulty ?? 1,
          catchProbability: f.catchProbability ?? 50,
          popularityScore: f.popularityScore ?? 1,
          legalLimit: f.legalLimit ?? f.legalSize ?? f.minimumSize ?? 0,
        } as Fish;
      });
    } catch { 
      return []; 
    }
  }

  async getFishById(id: string): Promise<Fish | null> {
    try {
      const fish = await this.getFish();
      return fish.find((f) => f.id === id) ?? null;
    } catch { return null; }
  }

  async searchFish(query: string): Promise<Fish[]> {
    try {
      const fish = await this.getFish();
      const q = query.toLocaleLowerCase('tr-TR').trim();
      if (!q) return fish;
      return fish.filter(
        (f) =>
          f.name.toLocaleLowerCase('tr-TR').includes(q) ||
          f.scientificName.toLocaleLowerCase('tr-TR').includes(q) ||
          f.description.toLocaleLowerCase('tr-TR').includes(q)
      );
    } catch { return []; }
  }

  async getPopularFish(limit: number = 5): Promise<Fish[]> {
    try {
      const fish = await this.getFish();
      return [...fish]
        .sort((a, b) => b.popularityScore - a.popularityScore)
        .slice(0, limit);
    } catch { return []; }
  }

  async getBeginnerFish(): Promise<Fish[]> {
    try {
      const fish = await this.getFish();
      return fish.filter((f) => f.isBeginner);
    } catch { return []; }
  }

  // --- Takım Bileşenleri ---
  async getRods(): Promise<Rod[]> {
    try { return await this.load<Rod[]>('rods'); } catch { return []; }
  }

  async getRodById(id: string): Promise<Rod | null> {
    try { const rods = await this.getRods(); return rods.find((r) => r.id === id) ?? null; } catch { return null; }
  }

  async getReels(): Promise<Reel[]> {
    try { return await this.load<Reel[]>('reels'); } catch { return []; }
  }

  async getReelById(id: string): Promise<Reel | null> {
    try { const reels = await this.getReels(); return reels.find((r) => r.id === id) ?? null; } catch { return null; }
  }

  async getLines(): Promise<Line[]> {
    try { return await this.load<Line[]>('lines'); } catch { return []; }
  }

  async getLineById(id: string): Promise<Line | null> {
    try { const lines = await this.getLines(); return lines.find((l) => l.id === id) ?? null; } catch { return null; }
  }

  async getHooks(): Promise<Hook[]> {
    try { return await this.load<Hook[]>('hooks'); } catch { return []; }
  }

  async getHookById(id: string): Promise<Hook | null> {
    try { const hooks = await this.getHooks(); return hooks.find((h) => h.id === id) ?? null; } catch { return null; }
  }

  async getSinkers(): Promise<Sinker[]> {
    try { return await this.load<Sinker[]>('sinkers'); } catch { return []; }
  }

  async getSinkerById(id: string): Promise<Sinker | null> {
    try { const sinkers = await this.getSinkers(); return sinkers.find((s) => s.id === id) ?? null; } catch { return null; }
  }

  async getRigs(): Promise<Rig[]> {
    try { return await this.load<Rig[]>('rigs'); } catch { return []; }
  }

  async getRigById(id: string): Promise<Rig | null> {
    try { const rigs = await this.getRigs(); return rigs.find((r) => r.id === id) ?? null; } catch { return null; }
  }

  // --- Kurulum Adımları ---
  async getSetupSteps(rigId: string): Promise<SetupStep[]> {
    try {
      const setupStepsData = await this.load<SetupStep[]>('setup-steps');
      const steps = setupStepsData
        .filter((s) => s.rigId === rigId)
        .sort((a, b) => a.stepNumber - b.stepNumber);
        
      if (steps.length === 0) {
        return [
          { rigId: 'fallback', stepNumber: 1, title: 'Kamışı Hazırla', description: 'Kamışı kılıfından çıkarın ve yüzükleri hizalayarak dikkatlice açın.', icon: '🎣', tip: 'En uç kısımdan başlayarak açmak kamışın ömrünü uzatır.', id: 'fb1' },
          { rigId: 'fallback', stepNumber: 2, title: 'Makineyi Tak', description: 'Makineyi kamışın üzerindeki yuvaya oturtun ve somununu sıkarak sabitleyin.', icon: '⚙️', tip: 'Çok fazla sıkmaktan kaçının, tatlı sert bir ayar yeterlidir.', id: 'fb2' },
          { rigId: 'fallback', stepNumber: 3, title: 'Misinayı Geçir', description: 'Misinayı makinenin yüzüğünü açarak sırayla tüm kamış halkalarından geçirin.', icon: '🧵', tip: 'Halkaları atlamadığınızdan emin olun.', id: 'fb3' },
          { rigId: 'fallback', stepNumber: 4, title: 'Takımı Bağla', description: 'Kurşunu, iğneli bedeni ve ana bedeni uygun düğümlerle birleştirin.', icon: '🪢', tip: 'Clinch veya Palomar düğümü kullanabilirsiniz.', id: 'fb4' },
          { rigId: 'fallback', stepNumber: 5, title: 'Yemi Tak', description: 'Hedef balığınıza uygun yemi iğnenin ucuna zarar vermeden takın.', icon: '🪱', tip: 'Yemin ucu iğnenin ucunu hafifçe kapatmalı.', id: 'fb5' },
        ];
      }
      return steps;
    } catch { return []; }
  }

  // --- Eğitimler ---
  async getTutorials(): Promise<Tutorial[]> {
    try { return await this.load<Tutorial[]>('tutorials'); } catch { return []; }
  }

  async getTutorialById(id: string): Promise<Tutorial | null> {
    try {
      const tutorials = await this.getTutorials();
      return tutorials.find((t) => t.id === id) ?? null;
    } catch { return null; }
  }
}

// Singleton pattern
export const DataService = new DataServiceClass();

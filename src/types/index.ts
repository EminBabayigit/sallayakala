// ============================================
// OLTA AI - TypeScript Tip Tanımları
// ============================================

// --- Coğrafi Veriler ---
export interface City {
  id: string;
  name: string;
  region: string;
}

export interface District {
  id: string;
  cityId: string;
  name: string;
  hasCoast: boolean;
  hasLake: boolean;
  hasRiver: boolean;
}

// --- Avlanma Yeri ---
export type LocationTypeId =
  | 'kiyi'
  | 'iskele'
  | 'tekne'
  | 'marina'
  | 'kayalik'
  | 'liman'
  | 'sahil'
  | 'acik-deniz'
  | 'golet'
  | 'baraj'
  | 'nehir';

export interface Spot {
  id: string;
  name: string;
  type: LocationTypeId;
  water: 'Deniz' | 'Göl' | 'Nehir' | 'Baraj';
}

export interface LocationData {
  cityId: string;
  districtId: string;
  spots: Spot[];
}

export interface LocationType {
  id: LocationTypeId;
  name: string;
  icon: string;
  description: string;
}

// --- Zaman ---
export type TimeOfDay = 'gun-dogumu' | 'gunduz' | 'gun-batimi' | 'gece';

export interface TimeOption {
  id: TimeOfDay;
  name: string;
  icon: string;
  hours: string;
}

// --- Balıkçılık Stili ---
export type FishingStyle =
  | 'yemli'
  | 'sahte'
  | 'capari'
  | 'samandirali'
  | 'spin'
  | 'lrf';

export interface FishingStyleOption {
  id: FishingStyle;
  name: string;
  icon: string;
  description: string;
}

// --- Balık ---
export interface Fish {
  id: string;
  name: string;
  scientificName?: string;
  description?: string;
  image?: string;
  difficulty?: 1 | 2 | 3 | 4 | 5 | number;
  bestSeason?: number[]; // ay numaraları 1-12
  bestTime?: TimeOfDay[];
  allowedLocationTypes?: LocationTypeId[];
  allowedWaters?: ('Deniz' | 'Göl' | 'Nehir' | 'Baraj')[];
  recommendedRig?: string;
  recommendedHook?: string;
  recommendedLine?: string;
  recommendedWeight?: string;
  recommendedRod?: string;
  recommendedReel?: string;
  recommendedBait?: string[];
  bestBait?: string[]; // Legacy support
  bestSinkerIds?: string[]; // Legacy support
  bestRodId?: string; // Legacy support
  bestReelId?: string; // Legacy support
  bestLineId?: string; // Legacy support
  bestHookId?: string; // Legacy support
  bestRigId?: string; // Legacy support
  legalLimit?: number; // cm
  legalSize?: number; // cm
  minimumSize?: number; // cm
  maximumSize?: number; // cm
  maxWeight?: number; // kg
  habitat?: string;
  tips?: string[];
  technique?: string;
  regions?: string[];
  fishingStyles?: FishingStyle[];
  popularityScore?: number;
  isBeginner?: boolean;
  catchProbability?: number;
}

// --- Takım Bileşenleri ---
export interface Rod {
  id: string;
  name: string;
  type: string;
  length: string;
  action: string;
  power: string;
  bestFor: string[];
  description: string;
  priceRange: string;
}

export interface Reel {
  id: string;
  name: string;
  type: string;
  size: string;
  gearRatio: string;
  bestFor: string[];
  description: string;
  priceRange: string;
}

export interface Line {
  id: string;
  name: string;
  type: string;
  diameter: string;
  strength: string;
  bestFor: string[];
  description: string;
  color: string;
}

export interface Hook {
  id: string;
  name: string;
  type: string;
  size: string;
  bestFor: string[];
  description: string;
}

export interface Sinker {
  id: string;
  name: string;
  type: string;
  weight: string;
  bestFor: string[];
  description: string;
}

export interface Rig {
  id: string;
  name: string;
  description: string;
  type: string;
  components: string[];
  bestFor: string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  image: string;
}

// --- Takım Önerisi (Sonuç) ---
export interface TackleRecommendation {
  rod: Rod;
  reel: Reel;
  line: Line;
  hook: Hook;
  sinker: Sinker;
  rig: Rig;
  bait: string[];
  extras: string[];
}

// --- Kurulum Adımları ---
export interface SetupStep {
  id: string;
  rigId: string;
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
  tip: string;
}

// --- Av Rehberi ---
export interface GuideStep {
  id: string;
  fishId: string;
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
  animationType: 'cast' | 'wait' | 'reel' | 'strike' | 'hold' | 'land';
}

// --- Eğitim ---
export interface Tutorial {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'beginner' | 'intermediate' | 'advanced';
  steps: TutorialStep[];
}

export interface TutorialStep {
  title: string;
  content: string;
  icon: string;
}

export interface WizardState {
  currentStep: number;
  cityId: string | null;
  districtId: string | null;
  spot: Spot | null;
  timeOfDay: TimeOfDay | null;
  fishingStyles: FishingStyle[];
}

export type WizardStepName =
  | 'city'
  | 'district'
  | 'location'
  | 'time'
  | 'filter';

// --- Öneri Motoru ---
export interface ScoredFish {
  fish: Fish;
  score: number;
  matchDetails: {
    locationMatch: boolean;
    timeMatch: boolean;
    regionMatch: boolean;
    seasonMatch: boolean;
    styleMatch: boolean;
  };
}

export interface RecommendationResult {
  scoredFish: ScoredFish[];
  totalFound: number;
  filters: WizardState;
}

// --- Favoriler ---
export interface FavoriteItem {
  fishId: string;
  addedAt: string; // ISO date
}

export interface RecentTackle {
  fishId: string;
  fishName: string;
  rigId: string;
  usedAt: string; // ISO date
}

// --- Tema ---
export type ThemeMode = 'dark' | 'light' | 'system';

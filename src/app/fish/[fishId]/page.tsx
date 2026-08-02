'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { DataService } from '@/services/DataService';
import type { Fish } from '@/types';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DifficultyBadge, CatchBadge } from '@/components/ui/Badge';
import { useFavorites } from '@/hooks/useFavorites';
import { Skeleton } from '@/components/ui/Skeleton';
import { notFound } from 'next/navigation';

export default function FishDetailPage({ params }: { params: Promise<{ fishId: string }> }) {
  const router = useRouter();
  const { fishId } = use(params);
  const [fish, setFish] = useState<Fish | null>(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(fishId);

  useEffect(() => {
    async function load() {
      const f = await DataService.getFishById(fishId);
      setFish(f);
      setLoading(false);
    }
    load();
  }, [fishId]);

  if (loading) {
    return (
      <PageTransition>
        <div className="flex flex-col h-[100dvh] bg-bg-primary">
          <Header title="Yükleniyor..." showBack transparent />
          <div className="p-4 space-y-4">
            <Skeleton className="h-64 w-full rounded-3xl" />
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-32" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
            <Skeleton className="h-24 w-full rounded-xl" />
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-20 w-full rounded-xl" />
              <Skeleton className="h-20 w-full rounded-xl" />
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (!fish) return notFound();

  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header 
          title={fish.name} 
          showBack 
          transparent
          rightAction={
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={() => toggleFavorite(fishId)}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <svg 
                className="w-6 h-6 transition-colors" 
                fill={favorite ? "#f59e0b" : "none"} 
                viewBox="0 0 24 24" 
                stroke={favorite ? "#f59e0b" : "currentColor"} 
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
            </motion.button>
          }
        />

        <div className="flex-1 overflow-y-auto px-4 pb-24">
          <div className="relative h-64 rounded-3xl overflow-hidden mb-6 bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border border-white/10 flex items-center justify-center">
            <span className="text-9xl">🐟</span>
          </div>

          <div className="flex items-start justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-text-primary">{fish.name}</h1>
              <p className="text-text-muted italic">{fish.scientificName}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <DifficultyBadge level={fish.difficulty} />
            <CatchBadge probability={fish.catchProbability} />
            <span className="bg-white/5 border border-white/10 px-2 py-1 rounded-full text-xs text-text-secondary">
              Limit: {fish.legalLimit}cm
            </span>
          </div>

          <p className="text-text-secondary leading-relaxed mb-6">
            {fish.description}
          </p>

          <h3 className="text-lg font-semibold text-text-primary mb-3">İpuçları</h3>
          <Card padding="md" className="mb-6 bg-white/5 border-white/10">
            <ul className="space-y-3">
              {(fish.tips ?? []).length > 0 ? (
                (fish.tips ?? []).map((tip, i) => (
                  <li key={i} className="flex gap-3 text-sm text-text-secondary">
                    <span className="text-accent-cyan shrink-0">✓</span>
                    <span>{tip}</span>
                  </li>
                ))
              ) : (
                <li className="text-sm text-text-muted">Bu balık için henüz ipucu eklenmemiş.</li>
              )}
            </ul>
          </Card>

          <h3 className="text-lg font-semibold text-text-primary mb-3">Avlanma Detayları</h3>
          <div className="grid grid-cols-2 gap-3 mb-8">
            <Card padding="sm" className="bg-bg-card-hover">
              <span className="text-xs text-text-muted block mb-1">Mekanlar</span>
              <div className="text-sm font-medium text-text-primary capitalize">
                {(fish.allowedLocationTypes ?? []).join(', ') || 'Tüm Kıyı Bölgeleri'}
              </div>
            </Card>
            <Card padding="sm" className="bg-bg-card-hover">
              <span className="text-xs text-text-muted block mb-1">Zaman</span>
              <div className="text-sm font-medium text-text-primary capitalize">
                {(fish.bestTime ?? []).join(', ').replace(/-/g, ' ') || 'Her Zaman'}
              </div>
            </Card>
            <Card padding="sm" className="bg-bg-card-hover">
              <span className="text-xs text-text-muted block mb-1">Yemler</span>
              <div className="text-sm font-medium text-text-primary">
                {(fish.bestBait ?? []).slice(0, 3).join(', ') || 'Genel Yemler'}
              </div>
            </Card>
            <Card padding="sm" className="bg-bg-card-hover">
              <span className="text-xs text-text-muted block mb-1">Stiller</span>
              <div className="text-sm font-medium text-text-primary capitalize">
                {(fish.fishingStyles ?? []).join(', ') || 'Genel'}
              </div>
            </Card>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 glass rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] max-w-md mx-auto">
          <Button
            size="xl"
            fullWidth
            onClick={() => router.push(`/tackle/${fishId}`)}
            className="shadow-cyan-500/30"
          >
            Takımı Hazırla
          </Button>
        </div>
      </div>
    </PageTransition>
  );
}

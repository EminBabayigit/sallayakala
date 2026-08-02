'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { RecommendationEngine } from '@/services/RecommendationEngine';
import type { WizardState, RecommendationResult, TimeOfDay, FishingStyle } from '@/types';
import { DataService } from '@/services/DataService';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { DifficultyBadge, CatchBadge } from '@/components/ui/Badge';
import { CardSkeleton } from '@/components/ui/Skeleton';
import Link from 'next/link';

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const spotId = searchParams.get('spot');
      const spot = spotId ? await DataService.getSpotById(spotId) : null;
      
      const state: WizardState = {
        currentStep: 4,
        cityId: searchParams.get('city'),
        districtId: searchParams.get('district'),
        spot,
        timeOfDay: searchParams.get('time') as TimeOfDay | null,
        fishingStyles: searchParams.get('styles') ? (searchParams.get('styles') as string).split(',') as FishingStyle[] : [],
      };

      const res = await RecommendationEngine.getRecommendations(state);
      setResult(res);
      setLoading(false);
    }
    load();
  }, [searchParams]);

  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title="Önerilen Balıklar" showBack />

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          <div className="text-center space-y-2 mb-6">
            <h2 className="text-2xl font-bold text-text-primary">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                {result?.totalFound || 0} Balık
              </span> Bulundu
            </h2>
            <p className="text-text-muted text-sm">
              Seçimlerine en uygun olanlar yukarıda sıralandı.
            </p>
          </div>

          <div className="space-y-4">
            {loading ? (
              <>
                <CardSkeleton />
                <CardSkeleton />
                <CardSkeleton />
              </>
            ) : result?.scoredFish.length === 0 ? (
              <div className="text-center py-12">
                <span className="text-6xl block mb-4">🎣</span>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Uygun Balık Bulunamadı</h3>
                <p className="text-text-muted text-sm mb-6">Farklı filtreler deneyerek tekrar arama yapabilirsin.</p>
                <Button variant="secondary" onClick={() => router.back()}>Geri Dön</Button>
              </div>
            ) : (
              result?.scoredFish.map((item, i) => (
                <motion.div
                  key={item.fish.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card padding="none" glow={i === 0} className="overflow-hidden flex flex-col sm:flex-row group">
                    <div className="h-48 sm:h-auto sm:w-1/3 bg-gradient-to-br from-slate-800 to-slate-900 relative flex items-center justify-center shrink-0 border-b sm:border-b-0 sm:border-r border-border-default">
                      <span className="text-7xl transform group-hover:scale-110 transition-transform duration-300">🐟</span>
                      <div className="absolute top-2 left-2">
                        <div className="bg-white/10 backdrop-blur-md rounded-lg px-2 py-1 text-xs font-medium text-white flex items-center gap-1 border border-white/10">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          %{item.score} Uyum
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-text-primary">{item.fish.name}</h3>
                          <p className="text-xs text-text-muted italic">{item.fish.scientificName}</p>
                        </div>
                        <CatchBadge probability={item.fish.catchProbability} />
                      </div>
                      
                      <p className="text-sm text-text-muted mb-4 line-clamp-2">
                        {item.fish.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <DifficultyBadge level={item.fish.difficulty} />
                        {item.matchDetails.locationMatch && <span className="text-xs bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded-md border border-cyan-500/20">Yer Uygun</span>}
                        {item.matchDetails.timeMatch && <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-md border border-emerald-500/20">Zaman Uygun</span>}
                      </div>

                      <div className="mt-auto pt-4 border-t border-border-default flex gap-3">
                        <Link href={`/fish/${item.fish.id}`} className="flex-1 block">
                          <Button variant="secondary" className="w-full">
                            İncele
                          </Button>
                        </Link>
                        <Link href={`/tackle/${item.fish.id}`} className="flex-1 block">
                          <Button className="w-full shadow-cyan-500/20">
                            Takımı Hazırla
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title="Önerilen Balıklar" showBack />
        <div className="flex-1 px-4 py-6 space-y-4">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { DataService } from '@/services/DataService';
import type { Fish } from '@/types';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { Card } from '@/components/ui/Card';
import { SearchInput } from '@/components/ui/SearchInput';
import { DifficultyBadge, CatchBadge } from '@/components/ui/Badge';
import { CardSkeleton } from '@/components/ui/Skeleton';

export default function FishListPage() {
  const router = useRouter();
  const [fish, setFish] = useState<Fish[]>([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await DataService.searchFish(query);
      setFish(data);
      setLoading(false);
    }
    load();
  }, [query]);

  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title="Balık Kataloğu" />

        <div className="px-4 py-4 z-10 bg-bg-primary/80 backdrop-blur-md sticky top-14">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Balık adı veya türü ara..."
          />
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-24 space-y-3">
          {loading ? (
            <>
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </>
          ) : fish.length === 0 ? (
            <div className="text-center py-12 text-text-muted">
              Aramanızla eşleşen balık bulunamadı.
            </div>
          ) : (
            fish.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.3) }}
              >
                <Card
                  variant="interactive"
                  padding="sm"
                  onClick={() => router.push(`/fish/${f.id}`)}
                  className="flex gap-4 group"
                >
                  <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-4xl shrink-0 group-hover:bg-cyan-900/40 transition-colors">
                    🐟
                  </div>
                  
                  <div className="flex-1 min-w-0 py-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-text-primary truncate pr-2">{f.name}</h3>
                      <CatchBadge probability={f.catchProbability} />
                    </div>
                    <p className="text-[11px] text-text-muted italic truncate mb-2">{f.scientificName}</p>
                    
                    <div className="flex flex-wrap gap-1.5">
                      <DifficultyBadge level={f.difficulty} />
                      {f.isBeginner && (
                        <span className="text-[10px] bg-accent-blue/10 text-accent-blue px-1.5 py-0.5 rounded border border-accent-blue/20">
                          Yeni Başlayan
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </PageTransition>
  );
}

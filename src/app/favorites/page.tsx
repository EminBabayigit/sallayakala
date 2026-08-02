'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { DataService } from '@/services/DataService';
import type { Fish } from '@/types';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useFavorites } from '@/hooks/useFavorites';
import { Skeleton } from '@/components/ui/Skeleton';

export default function FavoritesPage() {
  const router = useRouter();
  const { favorites, toggleFavorite } = useFavorites();
  const [favoriteFish, setFavoriteFish] = useState<Fish[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const allFish = await DataService.getFish();
      const favIds = (favorites ?? []).map(f => f.fishId);
      setFavoriteFish(allFish.filter(f => favIds.includes(f.id)));
      setLoading(false);
    }
    load();
  }, [favorites]);

  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title="Favorilerim" showBack />
        
        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-24 w-full rounded-2xl" />
              <Skeleton className="h-24 w-full rounded-2xl" />
              <Skeleton className="h-24 w-full rounded-2xl" />
            </div>
          ) : (favoriteFish ?? []).length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                <span className="text-2xl opacity-50">❤️</span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Henüz Favori Yok</h3>
              <p className="text-sm text-text-muted mb-6 max-w-[250px]">
                Ava Başla asistanı veya balık kütüphanesinden favori balıklarınızı ekleyebilirsiniz.
              </p>
              <Button onClick={() => router.push('/fish')} variant="secondary">
                Balıkları Keşfet
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {(favoriteFish ?? []).map((f, i) => (
                  <motion.div
                    key={f.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, x: -50 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card
                      variant="interactive"
                      padding="sm"
                      onClick={() => router.push(`/fish/${f.id}`)}
                      className="flex items-center gap-4"
                    >
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-white/10 flex items-center justify-center shrink-0">
                        <span className="text-3xl">🐟</span>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-text-primary mb-1 truncate">{f.name}</h4>
                        <div className="flex gap-2">
                          <span className="text-[10px] uppercase tracking-wider text-text-muted bg-white/5 px-2 py-0.5 rounded border border-white/5">
                            {f.difficulty === 1 ? 'Kolay' : f.difficulty === 2 ? 'Orta' : 'Zor'}
                          </span>
                          <span className="text-[10px] uppercase tracking-wider text-text-muted bg-white/5 px-2 py-0.5 rounded border border-white/5">
                            {f.legalLimit}cm
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(f.id);
                        }}
                        className="p-2 -m-2 text-accent-cyan hover:text-red-400 transition-colors"
                      >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                        </svg>
                      </button>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

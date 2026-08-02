'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { RecommendationEngine } from '@/services/RecommendationEngine';
import type { TackleRecommendation, Fish } from '@/types';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { DataService } from '@/services/DataService';
import { Skeleton } from '@/components/ui/Skeleton';
import Link from 'next/link';

export default function TacklePage({ params }: { params: Promise<{ fishId: string }> }) {
  const { fishId } = use(params);
  const [tackle, setTackle] = useState<TackleRecommendation | null>(null);
  const [fish, setFish] = useState<Fish | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const f = await DataService.getFishById(fishId);
      const t = await RecommendationEngine.getTackleRecommendation(fishId);
      setFish(f);
      setTackle(t);
      setLoading(false);
    }
    load();
  }, [fishId]);

  if (loading) {
    return (
      <PageTransition>
        <div className="flex flex-col h-[100dvh] bg-bg-primary">
          <Header title="Takım Rehberi" showBack transparent />
          <div className="px-4 py-2 pb-24 space-y-6 mt-4">
            <div className="flex items-center gap-4 mb-6">
              <Skeleton className="w-16 h-16 rounded-2xl" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-4 w-48" />
              </div>
            </div>
            <Skeleton className="h-32 w-full rounded-2xl mb-6" />
            <Skeleton className="h-20 w-full rounded-xl" />
            <Skeleton className="h-20 w-full rounded-xl" />
            <Skeleton className="h-20 w-full rounded-xl" />
          </div>
        </div>
      </PageTransition>
    );
  }
  if (!fish || !tackle) return <div>Bulunamadı</div>;

  const tackleItems = [
    { title: 'Kamış', item: tackle.rod, icon: '🎣' },
    { title: 'Makine', item: tackle.reel, icon: '⚙️' },
    { title: 'Misina', item: tackle.line, icon: '🧵' },
    { title: 'İğne', item: tackle.hook, icon: '🪝' },
    { title: 'Kurşun', item: tackle.sinker, icon: '⬛' },
  ];

  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title="Takım Rehberi" showBack transparent />

        <div className="flex-1 overflow-y-auto px-4 py-2 pb-24">
          <div className="mb-6 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-3xl">
              🐟
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">{fish.name} Takımı</h1>
              <p className="text-text-muted text-sm">Bu balık için en ideal ekipmanlar</p>
            </div>
          </div>

          <Card variant="highlight" padding="md" className="mb-6 border-cyan-500/30">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center text-2xl shrink-0">
                ✨
              </div>
              <div>
                <h2 className="font-bold text-text-primary text-lg">{tackle.rig.name}</h2>
                <p className="text-sm text-text-muted mt-1 mb-3">{tackle.rig.description}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded-md text-text-secondary">
                    Zorluk: {'⭐'.repeat(tackle.rig.difficulty)}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <h3 className="text-lg font-semibold text-text-primary mb-3">Ekipman Listesi</h3>
          <div className="space-y-3 mb-8">
            {tackleItems.map((group, i) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card padding="sm" className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-border-default flex items-center justify-center text-2xl shrink-0">
                    {group.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-0.5">{group.title}</p>
                    <p className="font-medium text-text-primary text-wrap">{group.item.name}</p>
                    <p className="text-[11px] text-text-muted text-wrap mt-0.5">{group.item.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <h3 className="text-lg font-semibold text-text-primary mb-3">Önerilen Yemler</h3>
          <div className="flex flex-wrap gap-2 mb-8">
            {(tackle.bait ?? []).length > 0 ? (
              (tackle.bait ?? []).map((b) => (
                <span key={b} className="px-3 py-1.5 rounded-lg bg-white/5 border border-border-default text-sm text-text-primary">
                  🪱 {b}
                </span>
              ))
            ) : (
              <span className="text-sm text-text-muted">Genel Yemler</span>
            )}
          </div>

          <h3 className="text-lg font-semibold text-text-primary mb-3">Ekstra Gerekli Malzemeler</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {(tackle.extras ?? []).length > 0 ? (
              (tackle.extras ?? []).map((e) => (
                <span key={e} className="px-3 py-1.5 rounded-lg bg-bg-card border border-border-default text-sm text-text-secondary">
                  {e}
                </span>
              ))
            ) : (
              <span className="text-sm text-text-muted">Ekstra malzeme gerekmiyor.</span>
            )}
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 glass rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] max-w-md mx-auto">
          <Link href={`/setup/${fishId}`} className="block w-full">
            <Button
              size="xl"
              fullWidth
              icon={<span className="text-xl">🛠️</span>}
              className="shadow-cyan-500/30"
            >
              Adım Adım Kurulum
            </Button>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { DataService } from '@/services/DataService';
import type { Fish } from '@/types';
import { Card } from '@/components/ui/Card';
import { DifficultyBadge, CatchBadge } from '@/components/ui/Badge';

export function PopularFish() {
  const [fish, setFish] = useState<Fish[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function load() {
      const data = await DataService.getPopularFish(4);
      setFish(data);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="w-[200px] shrink-0 h-[220px] rounded-2xl bg-bg-card border border-border-default shimmer" />
        ))}
      </div>
    );
  }

  return (
    <section className="py-2">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">En Çok Tutulanlar</h2>
        <button
          onClick={() => router.push('/fish')}
          className="text-sm font-medium text-accent-cyan hover:text-cyan-400 transition-colors"
        >
          Tümünü Gör
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 snap-x snap-mandatory">
        {fish.map((f, i) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="w-[200px] shrink-0 snap-center"
          >
            <Card
              variant="interactive"
              padding="none"
              onClick={() => router.push(`/fish/${f.id}`)}
              className="h-full flex flex-col group"
            >
              {/* Image Container */}
              <div className="h-[120px] w-full bg-gradient-to-br from-slate-800 to-slate-900 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-cyan-500/5 group-hover:bg-cyan-500/20 transition-colors duration-300" />
                <span className="text-5xl transform group-hover:scale-110 transition-transform duration-300">
                  🐟
                </span>
                <div className="absolute top-2 right-2">
                  <CatchBadge probability={f.catchProbability} />
                </div>
              </div>

              {/* Content */}
              <div className="p-3 flex flex-col flex-1">
                <h3 className="font-semibold text-text-primary mb-1">{f.name}</h3>
                <p className="text-xs text-text-muted line-clamp-1 mb-2">{f.description}</p>
                <div className="mt-auto flex gap-1 flex-wrap">
                  <DifficultyBadge level={f.difficulty} />
                  {f.isBeginner && (
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-accent-blue/10 text-accent-blue text-[10px] font-medium border border-accent-blue/20">
                      Yeni Başlayan
                    </span>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

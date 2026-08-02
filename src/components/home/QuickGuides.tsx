'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { DataService } from '@/services/DataService';
import type { Tutorial } from '@/types';
import { Card } from '@/components/ui/Card';

export function QuickGuides() {
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const router = useRouter();

  useEffect(() => {
    async function load() {
      const data = await DataService.getTutorials();
      setTutorials(data.filter((t) => t.category === 'beginner').slice(0, 3));
    }
    load();
  }, []);

  return (
    <section className="py-2">
      <h2 className="text-lg font-semibold text-text-primary mb-4">Hızlı Rehberler</h2>

      <div className="flex flex-col gap-3">
        {tutorials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.3 }}
          >
            <Card
              variant="interactive"
              padding="sm"
              onClick={() => router.push(`/tutorial/${t.id}`)}
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 border border-border-default flex items-center justify-center text-2xl group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 transition-colors">
                {t.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-text-primary group-hover:text-cyan-400 transition-colors">
                  {t.title}
                </h3>
                <p className="text-xs text-text-muted line-clamp-1">{t.description}</p>
              </div>
              <div className="w-8 flex justify-center text-text-muted group-hover:text-text-primary transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

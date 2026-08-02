'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { DataService } from '@/services/DataService';
import type { Tutorial } from '@/types';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';

export default function TutorialPage({ params }: { params: Promise<{ tutorialId: string }> }) {
  const router = useRouter();
  const { tutorialId } = use(params);
  const [tutorial, setTutorial] = useState<Tutorial | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await DataService.getTutorialById(tutorialId);
      setTutorial(data);
      setLoading(false);
    }
    load();
  }, [tutorialId]);

  if (loading) {
    return (
      <PageTransition>
        <div className="flex flex-col h-[100dvh] bg-bg-primary">
          <Header title="Rehber" showBack transparent />
          <div className="px-4 space-y-4">
            <Skeleton className="h-32 w-full rounded-2xl" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <div className="space-y-2 mt-8">
              <Skeleton className="h-24 w-full rounded-xl" />
              <Skeleton className="h-24 w-full rounded-xl" />
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (!tutorial) {
    return (
      <div className="flex flex-col h-[100dvh] bg-bg-primary justify-center items-center">
        <span className="text-6xl mb-4">📖</span>
        <h2 className="text-xl font-bold text-text-primary">Rehber Bulunamadı</h2>
        <button onClick={() => router.back()} className="mt-4 text-accent-cyan">Geri Dön</button>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title={tutorial.title} showBack transparent />

        <div className="flex-1 overflow-y-auto px-4 py-2 pb-24 space-y-6">
          <div className="text-center space-y-2 mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.1 }}
              className="w-24 h-24 mx-auto bg-cyan-500/10 border border-cyan-500/20 rounded-full flex items-center justify-center text-5xl mb-4"
            >
              {tutorial.icon}
            </motion.div>
            <h1 className="text-2xl font-bold text-text-primary">{tutorial.title}</h1>
            <p className="text-text-muted text-sm">{tutorial.description}</p>
          </div>

          <div className="space-y-4">
            {tutorial.steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.2 }}
              >
                <Card padding="md" className="border-border-default bg-bg-card-hover relative overflow-hidden">
                  <div className="flex items-start gap-4 z-10 relative">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl shrink-0">
                      {step.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-text-primary text-lg mb-1">{step.title}</h3>
                      <p className="text-text-secondary leading-relaxed text-sm">
                        {step.content}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none text-8xl transform translate-x-4 -translate-y-4">
                    {step.icon}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

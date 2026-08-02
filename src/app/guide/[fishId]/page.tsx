'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { DataService } from '@/services/DataService';
import type { Fish } from '@/types';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { Button } from '@/components/ui/Button';
import { ProgressBar, StepIndicator } from '@/components/ui/ProgressBar';
import Link from 'next/link';

export default function GuidePage({ params }: { params: Promise<{ fishId: string }> }) {
  const router = useRouter();
  const { fishId } = use(params);
  const [fish, setFish] = useState<Fish | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    async function load() {
      const f = await DataService.getFishById(fishId);
      setFish(f);
    }
    load();
  }, [fishId]);

  if (!fish) return null;

  const steps = [
    {
      title: 'Nasıl Tutulur?',
      icon: '🎣',
      content: 'Kamışı sıkı ama rahat bir şekilde kavrayın. Eliniz makinenin ayaklığını sarmalıdır.',
    },
    {
      title: 'Nasıl Atılır?',
      icon: '🌊',
      content: fish.fishingStyles.includes('spin') 
        ? 'Kamışı geriye doğru alın, yemi arkaya salın. Kamışı hızlıca ileri iterken parmağınızı misinadan çekerek yemi hedef noktaya fırlatın.'
        : 'Kamışı dik tutun, kurşunu arkaya doğru sarkıtın. İleri doğru pürüzsüz bir hareketle fırlatın.',
    },
    {
      title: 'Nasıl Beklenir?',
      icon: '⏳',
      content: fish.fishingStyles.includes('spin')
        ? 'Spin avında beklenmez! Yem suya düşer düşmez sarmaya başlayın. Yemi yaralı bir balık gibi hareket ettirmek için kamışın ucunu hafifçe zıplatabilirsiniz.'
        : 'Yem dibe oturunca misinanın boşluğunu alın. Kamışı sabitleyin ve ucunu dikkatle izleyin.',
    },
    {
      title: 'Balık Vurunca Ne Yapılır?',
      icon: '⚡',
      content: 'Kamışın ucu sertçe eğildiğinde balık yemi almıştır. Kamışı hızla yukarı doğru çekerek (tasma atarak) iğnenin balığın ağzına oturmasını sağlayın.',
    },
    {
      title: 'Nasıl Sarılır?',
      icon: '🔄',
      content: `Kamışı dik tutarak makineyi düzenli hızda sarın. Balık çok direniyorsa (${fish.difficulty >= 3 ? 'bu balık güçlüdür!' : 'kalama ayarını kontrol edin'}), zorlamayın, yorulmasını bekleyin.`,
    },
    {
      title: 'Balık Nasıl Alınır?',
      icon: '🐟',
      content: 'Balık kıyıya geldiğinde hemen havaya kaldırmayın. Eğer büyükse bir kepçe kullanın, küçükse yavaşça kayalıklara veya iskeleye kaydırarak alın.',
    }
  ];

  const currentStep = steps[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === steps.length - 1;
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const handleNext = () => {
    if (!isLastStep) {
      setDirection(1);
      setCurrentStepIndex((p) => p + 1);
    }
  };

  const handleBack = () => {
    if (isFirstStep) {
      router.back();
    } else {
      setDirection(-1);
      setCurrentStepIndex((p) => p - 1);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title="Av Rehberi" showBack onBack={handleBack} transparent />

        <div className="px-4 py-2">
          <ProgressBar progress={progress} />
          <div className="mt-4">
            <StepIndicator currentStep={currentStepIndex} totalSteps={steps.length} />
          </div>
        </div>

        <div className="flex-1 relative overflow-hidden px-4 mt-6">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentStepIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute inset-0 px-4 flex flex-col"
            >
              <div className="flex-1 flex flex-col items-center text-center pt-8">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-32 h-32 rounded-full bg-cyan-500/10 border-4 border-cyan-500/20 flex items-center justify-center text-6xl shadow-glow-cyan mb-8"
                >
                  {currentStep.icon}
                </motion.div>

                <h2 className="text-3xl font-bold text-text-primary mb-4">
                  {currentStep.title}
                </h2>
                
                <p className="text-lg text-text-secondary leading-relaxed mb-8 max-w-[280px]">
                  {currentStep.content}
                </p>

                {isLastStep && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-auto mb-32 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 w-full text-left flex gap-3 items-start"
                  >
                    <span className="text-emerald-500 text-xl">📏</span>
                    <div>
                      <h4 className="font-semibold text-emerald-500 text-sm mb-1">Yasal Uyarı</h4>
                      <p className="text-emerald-400/80 text-sm">
                        {fish.name} için yasal avlanma limiti <strong className="text-emerald-400">{fish.legalLimit}cm</strong>&apos;dir. Lütfen ufak balıkları suya iade edelim.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 glass rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-10 relative">
          {isLastStep ? (
            <Link href="/" className="block w-full">
              <Button
                size="xl"
                fullWidth
                icon={<span className="text-xl">🏠</span>}
                variant="primary"
                className="shadow-cyan-500/30"
              >
                Ana Sayfaya Dön
              </Button>
            </Link>
          ) : (
            <Button
              size="xl"
              fullWidth
              onClick={handleNext}
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              }
              className="flex-row-reverse shadow-cyan-500/30"
            >
              Sonraki Adım
            </Button>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useWizard } from '@/hooks/useWizard';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { ProgressBar, StepIndicator } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';

// Steps
import { CityStep } from '@/components/wizard/CityStep';
import { DistrictStep } from '@/components/wizard/DistrictStep';
import { LocationStep } from '@/components/wizard/LocationStep';
import { TimeStep } from '@/components/wizard/TimeStep';
import { FilterStep } from '@/components/wizard/FilterStep';

export default function WizardPage() {
  const router = useRouter();
  const {
    state,
    currentStepName,
    totalSteps,
    isFirstStep,
    isLastStep,
    progress,
    canGoNext,
    goNext,
    goBack,
    setCity,
    setDistrict,
    setLocation,
    setTime,
    toggleStyle,
  } = useWizard();

  const [direction, setDirection] = useState(1);

  const handleNext = () => {
    if (isLastStep) {
      // JSON olarak filtreleri query parametrelerine ekle
      const params = new URLSearchParams();
      if (state.cityId) params.append('city', state.cityId);
      if (state.districtId) params.append('district', state.districtId);
      if (state.spot) params.append('spot', state.spot.id);
      if (state.timeOfDay) params.append('time', state.timeOfDay);
      if (state.fishingStyles.length > 0) params.append('styles', state.fishingStyles.join(','));
      
      router.push(`/results?${params.toString()}`);
    } else {
      setDirection(1);
      goNext();
    }
  };

  const handleBack = () => {
    if (isFirstStep) {
      router.back();
    } else {
      setDirection(-1);
      goBack();
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };

  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header 
          title="Ava Başla" 
          showBack 
          onBack={handleBack} 
          transparent
        />

        <div className="px-4 py-2">
          <ProgressBar progress={progress} />
          <div className="mt-4">
            <StepIndicator currentStep={state.currentStep} totalSteps={totalSteps} />
          </div>
        </div>

        <div className="flex-1 relative overflow-hidden px-4">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={state.currentStep}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="absolute inset-0 px-4"
            >
              {currentStepName === 'city' && (
                <CityStep selectedId={state.cityId} onSelect={setCity} />
              )}
              {currentStepName === 'district' && (
                <DistrictStep cityId={state.cityId} selectedId={state.districtId} onSelect={setDistrict} />
              )}
              {currentStepName === 'location' && (
                <LocationStep 
                  cityId={state.cityId} 
                  districtId={state.districtId} 
                  selectedId={state.spot?.id ?? null} 
                  onSelect={setLocation} 
                />
              )}
              {currentStepName === 'time' && (
                <TimeStep selectedId={state.timeOfDay} onSelect={setTime} />
              )}
              {currentStepName === 'filter' && (
                <FilterStep selectedStyles={state.fishingStyles} onToggle={toggleStyle} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 glass rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
          <Button
            size="xl"
            fullWidth
            onClick={handleNext}
            disabled={!canGoNext()}
            icon={!isLastStep ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            )}
            className="flex-row-reverse shadow-cyan-500/30"
          >
            {isLastStep ? 'Sonuçları Gör' : 'İleri'}
          </Button>
        </div>
      </div>
    </PageTransition>
  );
}

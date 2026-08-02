'use client';

import { useState, useCallback } from 'react';
import type { WizardState, WizardStepName, TimeOfDay, FishingStyle, Spot } from '@/types';

const STEP_ORDER: WizardStepName[] = ['city', 'district', 'location', 'time', 'filter'];

const initialState: WizardState = {
  currentStep: 0,
  cityId: null,
  districtId: null,
  spot: null,
  timeOfDay: null,
  fishingStyles: [],
};

export function useWizard() {
  const [state, setState] = useState<WizardState>(initialState);

  const currentStepName = STEP_ORDER[state.currentStep];
  const totalSteps = STEP_ORDER.length;
  const isFirstStep = state.currentStep === 0;
  const isLastStep = state.currentStep === totalSteps - 1;
  const progress = ((state.currentStep + 1) / totalSteps) * 100;

  const canGoNext = useCallback((): boolean => {
    switch (currentStepName) {
      case 'city': return state.cityId !== null;
      case 'district': return state.districtId !== null;
      case 'location': return state.spot !== null;
      case 'time': return state.timeOfDay !== null;
      case 'filter': return true; // Opsiyonel
      default: return false;
    }
  }, [currentStepName, state]);

  const goNext = useCallback(() => {
    if (state.currentStep < totalSteps - 1) {
      setState((prev) => ({ ...prev, currentStep: prev.currentStep + 1 }));
    }
  }, [state.currentStep, totalSteps]);

  const goBack = useCallback(() => {
    if (state.currentStep > 0) {
      setState((prev) => ({ ...prev, currentStep: prev.currentStep - 1 }));
    }
  }, [state.currentStep]);

  const setCity = useCallback((cityId: string) => {
    setState((prev) => ({ ...prev, cityId, districtId: null }));
  }, []);

  const setDistrict = useCallback((districtId: string) => {
    setState((prev) => ({ ...prev, districtId }));
  }, []);

  const setLocation = useCallback((spot: Spot) => {
    setState((prev) => ({ ...prev, spot }));
  }, []);

  const setTime = useCallback((timeOfDay: TimeOfDay) => {
    setState((prev) => ({ ...prev, timeOfDay }));
  }, []);

  const toggleStyle = useCallback((style: FishingStyle) => {
    setState((prev) => {
      const styles = prev.fishingStyles.includes(style)
        ? prev.fishingStyles.filter((s) => s !== style)
        : [...prev.fishingStyles, style];
      return { ...prev, fishingStyles: styles };
    });
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  return {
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
    reset,
  };
}

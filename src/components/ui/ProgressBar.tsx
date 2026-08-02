'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number; // 0-100
  showLabel?: boolean;
}

export function ProgressBar({ progress, showLabel = false }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="h-1.5 bg-bg-card rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
      {showLabel && (
        <p className="text-xs text-text-muted mt-1 text-right">{Math.round(progress)}%</p>
      )}
    </div>
  );
}

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  labels?: string[];
}

export function StepIndicator({ currentStep, totalSteps, labels }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2" role="progressbar" aria-valuenow={currentStep + 1} aria-valuemin={1} aria-valuemax={totalSteps}>
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <motion.div
            className={`
              flex items-center justify-center rounded-full font-medium text-xs transition-all duration-300
              ${
                i === currentStep
                  ? 'w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                  : i < currentStep
                  ? 'w-8 h-8 bg-accent-green/20 text-accent-green border border-accent-green/30'
                  : 'w-8 h-8 bg-bg-card text-text-muted border border-border-default'
              }
            `}
            animate={i === currentStep ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            {i < currentStep ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              i + 1
            )}
          </motion.div>
          {i < totalSteps - 1 && (
            <div
              className={`w-6 sm:w-10 h-0.5 rounded-full transition-colors duration-300 ${
                i < currentStep ? 'bg-accent-green/50' : 'bg-border-default'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

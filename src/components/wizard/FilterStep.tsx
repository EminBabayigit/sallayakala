'use client';

import { motion } from 'framer-motion';
import type { FishingStyle, FishingStyleOption } from '@/types';
import { Card } from '@/components/ui/Card';

const styleOptions: FishingStyleOption[] = [
  { id: 'yemli', name: 'Yemli Ota', icon: '🪱', description: 'Doğal yemlerle dip veya şamandıralı av' },
  { id: 'spin', name: 'Spin (At-Çek)', icon: '🎯', description: 'Sahte yemlerle yırtıcı balık avı' },
  { id: 'capari', name: 'Çapari', icon: '✨', description: 'Çok iğneli takımla sürü balığı avı' },
  { id: 'lrf', name: 'LRF', icon: '🪶', description: 'Ultra hafif takımla kayalık avcılığı' },
];

interface FilterStepProps {
  selectedStyles: FishingStyle[];
  onToggle: (style: FishingStyle) => void;
}

export function FilterStep({ selectedStyles, onToggle }: FilterStepProps) {
  return (
    <div className="flex flex-col h-full space-y-4 pt-4">
      <div className="text-center space-y-2 mb-4">
        <h2 className="text-2xl font-bold text-text-primary">Son Bir Şey (Opsiyonel)</h2>
        <p className="text-text-muted text-sm">Sadece belli bir tarzda avlanmak istiyorsan seç.</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 -mx-2 px-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {styleOptions.map((style, i) => {
            const isSelected = selectedStyles.includes(style.id);
            return (
              <motion.div
                key={style.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card
                  variant={isSelected ? 'highlight' : 'interactive'}
                  padding="sm"
                  onClick={() => onToggle(style.id)}
                  className={`flex flex-col gap-2 h-full ${
                    isSelected ? 'ring-2 ring-accent-cyan bg-cyan-500/5' : ''
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-2xl">{style.icon}</span>
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                      isSelected ? 'border-accent-cyan bg-accent-cyan text-white' : 'border-border-default'
                    }`}>
                      {isSelected && (
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{style.name}</h3>
                    <p className="text-xs text-text-muted mt-1">{style.description}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-8 text-center p-4 rounded-xl bg-white/5 border border-border-default">
          <p className="text-sm text-text-muted">
            Hiçbirini seçmezsen sana en uygun tüm alternatifleri önereceğiz.
          </p>
        </div>
      </div>
    </div>
  );
}

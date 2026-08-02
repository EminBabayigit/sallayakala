'use client';

import { motion } from 'framer-motion';
import type { TimeOfDay, TimeOption } from '@/types';
import { Card } from '@/components/ui/Card';

const timeOptions: TimeOption[] = [
  { id: 'gun-dogumu', name: 'Gün Doğumu', icon: '🌅', hours: '05:00 - 08:00' },
  { id: 'gunduz', name: 'Gündüz', icon: '☀️', hours: '08:00 - 16:00' },
  { id: 'gun-batimi', name: 'Gün Batımı', icon: '🌇', hours: '16:00 - 20:00' },
  { id: 'gece', name: 'Gece', icon: '🌙', hours: '20:00 - 05:00' },
];

interface TimeStepProps {
  selectedId: TimeOfDay | null;
  onSelect: (id: TimeOfDay) => void;
}

export function TimeStep({ selectedId, onSelect }: TimeStepProps) {
  return (
    <div className="flex flex-col h-full space-y-4 pt-4">
      <div className="text-center space-y-2 mb-4">
        <h2 className="text-2xl font-bold text-text-primary">Ne Zaman?</h2>
        <p className="text-text-muted text-sm">Günün hangi saatinde avlanacaksın?</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 -mx-2 px-2">
        <div className="grid grid-cols-1 gap-4">
          {timeOptions.map((time, i) => {
            const isSelected = selectedId === time.id;
            return (
              <motion.div
                key={time.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card
                  variant={isSelected ? 'highlight' : 'interactive'}
                  padding="md"
                  onClick={() => onSelect(time.id)}
                  className={`flex items-center gap-4 ${
                    isSelected ? 'ring-2 ring-accent-cyan bg-cyan-500/5' : ''
                  }`}
                >
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/5 border border-border-default flex items-center justify-center text-3xl">
                    {time.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-text-primary text-lg">{time.name}</h3>
                    <p className="text-sm text-accent-cyan font-medium mt-1">{time.hours}</p>
                  </div>
                  
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    isSelected ? 'border-accent-cyan bg-accent-cyan text-white' : 'border-border-default'
                  }`}>
                    {isSelected && (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

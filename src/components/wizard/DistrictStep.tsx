'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DataService } from '@/services/DataService';
import type { District } from '@/types';
import { Card } from '@/components/ui/Card';

interface DistrictStepProps {
  cityId: string | null;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function DistrictStep({ cityId, selectedId, onSelect }: DistrictStepProps) {
  const [districts, setDistricts] = useState<District[]>([]);

  useEffect(() => {
    async function load() {
      if (cityId) {
        const data = await DataService.getDistrictsByCityId(cityId);
        setDistricts(data);
      }
    }
    load();
  }, [cityId]);

  return (
    <div className="flex flex-col h-full space-y-4 pt-4">
      <div className="text-center space-y-2 mb-4">
        <h2 className="text-2xl font-bold text-text-primary">İlçe Seçimi</h2>
        <p className="text-text-muted text-sm">Nereye gitmeyi planlıyorsun?</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 -mx-2 px-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {districts.map((district, i) => {
            const isSelected = selectedId === district.id;
            return (
              <motion.div
                key={district.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.5) }}
              >
                <Card
                  variant={isSelected ? 'highlight' : 'interactive'}
                  padding="sm"
                  onClick={() => onSelect(district.id)}
                  className={`flex items-center justify-between ${
                    isSelected ? 'ring-2 ring-accent-cyan' : ''
                  }`}
                >
                  <div>
                    <span className="font-medium text-text-primary block">{district.name}</span>
                    <div className="flex gap-2 mt-1">
                      {district.hasCoast && <span className="text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded">Deniz Kıyısı</span>}
                      {district.hasLake && <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">Göl</span>}
                      {district.hasRiver && <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded">Nehir</span>}
                    </div>
                  </div>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 rounded-full bg-accent-cyan text-white flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            );
          })}
          
          {districts.length === 0 && (
            <div className="col-span-full py-12 text-center text-text-muted">
              Bu şehre ait ilçe bulunamadı.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

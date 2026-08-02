'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DataService } from '@/services/DataService';
import type { Spot } from '@/types';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';

interface LocationStepProps {
  cityId: string | null;
  districtId: string | null;
  selectedId: string | null;
  onSelect: (spot: Spot) => void;
}

export function LocationStep({ cityId, districtId, selectedId, onSelect }: LocationStepProps) {
  const [spots, setSpots] = useState<Spot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (cityId && districtId) {
        setLoading(true);
        const data = await DataService.getLocationData(cityId, districtId);
        setSpots(data.spots || []);
        setLoading(false);
      }
    }
    load();
  }, [cityId, districtId]);

  if (loading) {
    return (
      <div className="flex flex-col h-full space-y-4 pt-4">
        <div className="text-center space-y-2 mb-4">
          <Skeleton className="h-8 w-48 mx-auto" />
          <Skeleton className="h-4 w-64 mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  const getIconForWater = (water: string) => {
    if (water === 'Deniz') return '🌊';
    if (water === 'Göl') return '🏞️';
    if (water === 'Nehir') return '🏞️';
    if (water === 'Baraj') return '🧱';
    return '💧';
  };

  return (
    <div className="flex flex-col h-full space-y-4 pt-4">
      <div className="text-center space-y-2 mb-4">
        <h2 className="text-2xl font-bold text-text-primary">Avlanma Noktası</h2>
        <p className="text-text-muted text-sm">Tam olarak nerede avlanacaksın?</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 -mx-2 px-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {spots.map((spot, i) => {
            const isSelected = selectedId === spot.id;
            return (
              <motion.div
                key={spot.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.5) }}
              >
                <Card
                  variant={isSelected ? 'highlight' : 'interactive'}
                  padding="sm"
                  onClick={() => onSelect(spot)}
                  className={`flex items-center gap-3 ${
                    isSelected ? 'ring-2 ring-accent-cyan' : ''
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-border-default flex items-center justify-center text-2xl shrink-0">
                    {getIconForWater(spot.water)}
                  </div>
                  
                  <div className="flex-1">
                    <span className="font-medium text-text-primary block">{spot.name}</span>
                    <span className="text-[11px] text-text-muted capitalize">{spot.water} • {spot.type}</span>
                  </div>
                  
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 rounded-full bg-accent-cyan text-white flex items-center justify-center shrink-0"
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
          
          {spots.length === 0 && (
            <div className="col-span-full py-12 text-center text-text-muted">
              Bu ilçe için uygun nokta bulunamadı.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

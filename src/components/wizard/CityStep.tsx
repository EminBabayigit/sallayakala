'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DataService } from '@/services/DataService';
import type { City } from '@/types';
import { SearchInput } from '@/components/ui/SearchInput';
import { Card } from '@/components/ui/Card';

interface CityStepProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function CityStep({ selectedId, onSelect }: CityStepProps) {
  const [cities, setCities] = useState<City[]>([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    async function load() {
      const data = await DataService.searchCities(query);
      setCities(data);
    }
    load();
  }, [query]);

  return (
    <div className="flex flex-col h-full space-y-4 pt-4">
      <div className="text-center space-y-2 mb-2">
        <h2 className="text-2xl font-bold text-text-primary">Hangi şehirdesin?</h2>
        <p className="text-text-muted text-sm">Avlanacağın ili seçerek başlayalım.</p>
      </div>

      <SearchInput value={query} onChange={setQuery} placeholder="Şehir ara..." />

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 -mx-2 px-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {cities.map((city, i) => {
            const isSelected = selectedId === city.id;
            return (
              <motion.div
                key={city.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.5) }}
              >
                <Card
                  variant={isSelected ? 'highlight' : 'interactive'}
                  padding="sm"
                  onClick={() => onSelect(city.id)}
                  className={`flex items-center justify-between ${
                    isSelected ? 'ring-2 ring-accent-cyan' : ''
                  }`}
                >
                  <div>
                    <span className="font-medium text-text-primary block">{city.name}</span>
                    <span className="text-xs text-text-muted">{city.region} Bölgesi</span>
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
          
          {cities.length === 0 && (
            <div className="col-span-full py-12 text-center text-text-muted">
              Sonuç bulunamadı
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useRouter } from 'next/navigation';
import { PageTransition } from '@/components/layout/PageTransition';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function NotFound() {
  const router = useRouter();

  const suggestedFishes = [
    { id: 'fish-0', name: 'İstavrit' },
    { id: 'fish-3', name: 'Lüfer' },
    { id: 'fish-2', name: 'Levrek' },
    { id: 'fish-6', name: 'Palamut' },
  ];

  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title="Bulunamadı" />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <span className="text-6xl mb-6 opacity-80">🧐</span>
          <h2 className="text-2xl font-bold text-text-primary mb-3">Bu Sayfa Bulunamadı</h2>
          <p className="text-text-secondary mb-8 leading-relaxed max-w-xs">
            Aradığınız balık veya sayfa sistemde kayıtlı görünmüyor. 
          </p>
          
          <div className="w-full max-w-xs text-left mb-8">
            <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3">Bunlara Göz Atabilirsiniz:</h3>
            <div className="grid grid-cols-2 gap-3">
              {suggestedFishes.map((fish) => (
                <Card 
                  key={fish.id} 
                  padding="sm" 
                  variant="interactive"
                  onClick={() => router.push(`/fish/${fish.id}`)}
                  className="text-center font-medium"
                >
                  {fish.name}
                </Card>
              ))}
            </div>
          </div>
          
          <Button fullWidth onClick={() => router.push('/')} variant="secondary" className="max-w-xs">
            Ana Sayfaya Dön
          </Button>
        </div>
      </div>
    </PageTransition>
  );
}

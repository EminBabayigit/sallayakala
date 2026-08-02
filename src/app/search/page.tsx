'use client';

import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';

export default function SearchPage() {
  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title="Arama" showBack />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <span className="text-6xl mb-6">🔍</span>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Arama Yakında</h2>
          <p className="text-text-muted">Balık, ekipman ve makale arama özelliği çok yakında eklenecektir.</p>
        </div>
      </div>
    </PageTransition>
  );
}

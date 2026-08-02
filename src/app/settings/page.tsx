'use client';

import { useTheme } from '@/providers/ThemeProvider';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { Card } from '@/components/ui/Card';
import type { ThemeMode } from '@/types';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  const themes: { id: ThemeMode; name: string; icon: string }[] = [
    { id: 'dark', name: 'Koyu Tema (Okyanus)', icon: '🌙' },
    { id: 'light', name: 'Açık Tema (Gündüz)', icon: '☀️' },
    { id: 'system', name: 'Sistem Teması', icon: '⚙️' },
  ];

  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title="Ayarlar" />

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8 pb-24">
          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-4">Görünüm</h2>
            <div className="space-y-3">
              {themes.map((t) => (
                <Card
                  key={t.id}
                  variant={theme === t.id ? 'highlight' : 'interactive'}
                  padding="sm"
                  onClick={() => setTheme(t.id)}
                  className={`flex items-center gap-4 ${
                    theme === t.id ? 'ring-2 ring-accent-cyan bg-cyan-500/5' : ''
                  }`}
                >
                  <div className="text-2xl">{t.icon}</div>
                  <div className="flex-1 font-medium text-text-primary">{t.name}</div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    theme === t.id ? 'border-accent-cyan bg-accent-cyan text-white' : 'border-border-default'
                  }`}>
                    {theme === t.id && (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-text-primary mb-4">Hakkında</h2>
            <Card padding="md" className="space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">🎣</span>
                <div>
                  <h3 className="font-bold text-text-primary">OLTA AI</h3>
                  <p className="text-xs text-text-muted">Versiyon 1.0.0</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary">
                Türkiye amatör balıkçılar için tasarlanmış veritabanısız, offline çalışabilen yapay zeka destekli balık avı rehberi.
              </p>
              <div className="pt-4 border-t border-border-default flex gap-2">
                <span className="text-xs bg-bg-card-hover px-2 py-1 rounded text-text-muted">
                  PWA Destekli
                </span>
                <span className="text-xs bg-bg-card-hover px-2 py-1 rounded text-text-muted">
                  Offline Çalışır
                </span>
              </div>
            </Card>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}

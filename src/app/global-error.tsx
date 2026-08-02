'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PageTransition } from '@/components/layout/PageTransition';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/Button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    // Hatayı logluyoruz, veritabanı veya Sentry'e de gönderilebilir.
    console.error('[GlobalError] Yakalanan Hata:', error);
  }, [error]);

  return (
    <html>
      <body>
        <PageTransition>
          <div className="flex flex-col h-[100dvh] bg-bg-primary">
            <Header title="Sistem Hatası" />
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-24 h-24 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center mb-6">
                <span className="text-4xl">⚠️</span>
              </div>
              <h2 className="text-2xl font-bold text-text-primary mb-3">Bir Hata Oluştu</h2>
              <p className="text-text-secondary mb-8 leading-relaxed max-w-sm">
                İşleminizi gerçekleştirirken beklenmeyen bir durumla karşılaştık. Lütfen tekrar deneyin.
              </p>
              
              <div className="w-full max-w-sm space-y-3">
                <Button fullWidth onClick={() => reset()} className="shadow-cyan-500/30">
                  Yeniden Dene
                </Button>
                <Button fullWidth variant="secondary" onClick={() => router.push('/')}>
                  Ana Sayfaya Dön
                </Button>
              </div>
            </div>
          </div>
        </PageTransition>
      </body>
    </html>
  );
}

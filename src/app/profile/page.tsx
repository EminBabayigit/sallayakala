'use client';

import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';

export default function ProfilePage() {
  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary">
        <Header title="Profil" showBack />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <span className="text-6xl mb-6">👤</span>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Kullanıcı Profili</h2>
          <p className="text-text-muted">Profil sayfası, geçmiş avlarınız ve kişisel ayarlarınız yakında aktif edilecek.</p>
        </div>
      </div>
    </PageTransition>
  );
}

import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { BottomNav } from '@/components/layout/BottomNav';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0e1a' },
    { media: '(prefers-color-scheme: light)', color: '#f0f9ff' },
  ],
};

export const metadata: Metadata = {
  title: 'OLTA AI - Balık Avı Rehberin',
  description: 'Türkiye amatör balıkçılar için veritabanısız, yapay zeka destekli balık avı rehberi.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'OLTA AI',
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased min-h-[100dvh] flex flex-col overflow-x-hidden`}>
        <ThemeProvider>
          {/* Mobil Cihaz Çerçevesi (Masaüstünde ortalanmış app görünümü) */}
          <main className="flex-1 flex flex-col w-full max-w-md mx-auto relative min-h-[100dvh] bg-bg-primary shadow-2xl pb-safe">
            {children}
            <BottomNav />
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}

'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';

export function HeroCard() {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative w-full rounded-[2rem] overflow-hidden p-6 sm:p-8 mt-2 shadow-2xl shadow-cyan-500/10 border border-white/10"
    >
      {/* Background with animated gradient and glass effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/40 via-blue-900/40 to-slate-900/80 backdrop-blur-xl z-0" />
      
      {/* Abstract shapes for premium feel */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-medium text-cyan-100">Yapay Zeka Destekli Rehber</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Bugün Nerede <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Balık Tutacaksın?
            </span>
          </h1>
          <p className="text-slate-300 text-sm max-w-[280px] mx-auto mt-2">
            Zaman, mekan ve havaya göre en uygun balığı ve takımı senin için bulalım.
          </p>
        </div>

        <div className="w-full pt-4">
          <Button
            size="xl"
            fullWidth
            onClick={() => router.push('/wizard')}
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            className="shadow-cyan-500/30"
          >
            Ava Başla
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

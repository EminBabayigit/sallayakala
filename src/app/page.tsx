import { HeroCard } from '@/components/home/HeroCard';
import { PopularFish } from '@/components/home/PopularFish';
import { QuickGuides } from '@/components/home/QuickGuides';
import { PageTransition } from '@/components/layout/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <div className="flex flex-col h-[100dvh] bg-bg-primary overflow-y-auto pb-32 gradient-hero relative">
        <div className="px-4 py-2 gap-8 flex flex-col">
          {/* Top bar / Logo */}
          <div className="flex items-center justify-center pt-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎣</span>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
              OLTA AI
            </span>
          </div>
        </div>

        <HeroCard />
        <PopularFish />
        <QuickGuides />
        </div>
      </div>
    </PageTransition>
  );
}

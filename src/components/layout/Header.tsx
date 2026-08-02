'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  transparent?: boolean;
}

export function Header({
  title,
  showBack = false,
  onBack,
  rightAction,
  transparent = false,
}: HeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <header
      className={`
        sticky top-0 z-40 w-full transition-colors duration-300
        ${transparent ? 'bg-transparent' : 'glass border-b border-border-default shadow-sm'}
      `}
    >
      <div className="flex items-center justify-between h-14 px-4 max-w-md mx-auto w-full">
        {/* Left: Back Button */}
        <div className="w-10 flex-shrink-0 flex items-center justify-start">
          {showBack && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleBack}
              className="p-2 -ml-2 rounded-full hover:bg-white/10 text-text-primary transition-colors"
              aria-label="Geri"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
          )}
        </div>

        {/* Center: Title */}
        <div className="flex-1 text-center truncate px-2">
          {title && (
            <h1 className="text-base font-semibold text-text-primary truncate">
              {title}
            </h1>
          )}
        </div>

        {/* Right: Actions */}
        <div className="w-10 flex-shrink-0 flex items-center justify-end">
          {rightAction}
        </div>
      </div>
    </header>
  );
}

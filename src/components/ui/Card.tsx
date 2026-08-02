'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'interactive' | 'highlight';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  glow?: boolean;
}

const paddingClasses = {
  none: '',
  sm: 'p-3',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-6',
};

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  glow = false,
  className = '',
  ...props
}: CardProps) {
  const baseClasses = `
    rounded-2xl overflow-hidden
    ${paddingClasses[padding]}
  `;

  const variantClasses = {
    default: `
      bg-bg-card/80 dark:bg-bg-card/80
      border border-border-default
      shadow-card
    `,
    glass: `
      glass
      shadow-card
    `,
    interactive: `
      bg-bg-card/80 dark:bg-bg-card/80
      border border-border-default
      shadow-card
      hover:shadow-card-hover
      hover:border-border-hover
      cursor-pointer
      transition-all duration-300
    `,
    highlight: `
      bg-gradient-to-br from-cyan-500/10 to-blue-500/10
      border border-cyan-500/20
      shadow-card
    `,
  };

  const lightOverrides = `
    light:bg-white/90 light:border-slate-200
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={variant === 'interactive' ? { y: -2, scale: 1.01 } : undefined}
      whileTap={variant === 'interactive' ? { scale: 0.98 } : undefined}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${glow ? 'glow-cyan' : ''}
        ${className}
      `.trim()}
      {...props}
    >
      {children}
    </motion.div>
  );
}

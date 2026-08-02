'use client';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'cyan';
  size?: 'sm' | 'md';
}

const variantClasses = {
  default: 'bg-bg-card text-text-secondary border-border-default',
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  danger: 'bg-red-500/10 text-red-400 border-red-500/20',
  info: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
};

export function Badge({ children, variant = 'default', size = 'sm' }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1 rounded-full border font-medium
        ${variantClasses[variant]}
        ${sizeClasses[size]}
      `}
    >
      {children}
    </span>
  );
}

// Zorluk seviyesi badge'i
interface DifficultyBadgeProps {
  level: 1 | 2 | 3 | 4 | 5;
}

export function DifficultyBadge({ level }: DifficultyBadgeProps) {
  const labels = ['Çok Kolay', 'Kolay', 'Orta', 'Zor', 'Çok Zor'];
  const variants: BadgeProps['variant'][] = ['success', 'success', 'warning', 'danger', 'danger'];

  return (
    <Badge variant={variants[level - 1]} size="sm">
      {'⭐'.repeat(level)} {labels[level - 1]}
    </Badge>
  );
}

// Tutulma ihtimali badge'i
interface CatchBadgeProps {
  probability: number;
}

export function CatchBadge({ probability }: CatchBadgeProps) {
  const variant: BadgeProps['variant'] =
    probability >= 70 ? 'success' : probability >= 40 ? 'warning' : 'danger';

  return (
    <Badge variant={variant} size="sm">
      🎯 %{probability}
    </Badge>
  );
}

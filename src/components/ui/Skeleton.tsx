'use client';

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`bg-bg-card-hover rounded-xl shimmer ${className}`}
      aria-hidden="true"
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-bg-card/80 border border-border-default rounded-2xl p-4 sm:p-5 shimmer">
      <div className="flex gap-4">
        <Skeleton className="w-24 h-24 rounded-xl shrink-0" />
        <div className="flex-1 space-y-3 py-1">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <div className="flex gap-2 pt-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

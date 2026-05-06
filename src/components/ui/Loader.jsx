'use client';

import { cn } from '@/utils/helpers';

const sizeMap = {
  xs: 'h-3.5 w-3.5 border-[1.5px]',
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-[3px]',
};

export default function Loader({ size = 'md', className, label = 'Loading…' }) {
  return (
    <div className={cn('flex items-center justify-center', className)} role="status" aria-label={label}>
      <div
        className={cn(
          'rounded-full border-brand-500 border-t-transparent animate-spin',
          sizeMap[size]
        )}
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function SkeletonLine({ className }) {
  return (
    <div
      className={cn(
        'h-4 rounded-lg bg-white/10 animate-pulse',
        className
      )}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="glass p-6 space-y-4 animate-pulse">
      <div className="h-5 w-2/5 bg-white/10 rounded-lg" />
      <div className="h-8 w-1/3 bg-white/10 rounded-lg" />
      <div className="h-3 w-3/5 bg-white/10 rounded-lg" />
    </div>
  );
}

export function SkeletonTable({ rows = 5, cols = 4 }) {
  return (
    <div className="glass overflow-hidden">
      <div className="grid gap-0">
        {/* Header */}
        <div className="grid gap-4 px-6 py-4 border-b border-white/10" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: cols }).map((_, i) => (
            <div key={i} className="h-4 bg-white/10 rounded animate-pulse" />
          ))}
        </div>
        {/* Rows */}
        {Array.from({ length: rows }).map((_, r) => (
          <div
            key={r}
            className="grid gap-4 px-6 py-4 border-b border-white/5"
            style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
          >
            {Array.from({ length: cols }).map((_, c) => (
              <div key={c} className="h-4 bg-white/8 rounded animate-pulse" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

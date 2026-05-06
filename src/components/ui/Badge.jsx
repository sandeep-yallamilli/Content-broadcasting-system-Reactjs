'use client';

import { cn, getStatusInfo } from '@/utils/helpers';

const colorMap = {
  success: 'badge-approved',
  warning: 'badge-pending',
  danger:  'badge-rejected',
  brand:   'bg-brand-500/20 text-brand-400 border border-brand-500/30',
  info:    'bg-blue-500/20 text-blue-400 border border-blue-500/30',
};

export default function Badge({ status, label, variant, dot = true, className }) {
  // If status is provided, use STATUS_MAP. Otherwise use variant prop.
  const info = status ? getStatusInfo(status) : null;
  const displayLabel = label || info?.label || status;
  const colorClass   = colorMap[variant || info?.color] || colorMap.brand;

  return (
    <span className={cn('badge', colorClass, className)}>
      {dot && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-50 bg-current" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
        </span>
      )}
      {displayLabel}
    </span>
  );
}

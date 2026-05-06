'use client';

import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

export default function StatsCard({ icon: Icon, label, value, accent = 'brand', delay = 0 }) {
  const accentMap = {
    brand:   'from-brand-500/20 to-brand-600/10 border-brand-500/30 text-brand-400',
    success: 'from-success-500/20 to-success-600/10 border-success-500/30 text-success-400',
    warning: 'from-warning-500/20 to-warning-600/10 border-warning-500/30 text-warning-400',
    danger:  'from-danger-500/20 to-danger-600/10 border-danger-500/30 text-danger-400',
  };

  const iconBgMap = {
    brand:   'bg-brand-600/25',
    success: 'bg-success-600/25',
    warning: 'bg-warning-600/25',
    danger:  'bg-danger-600/25',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.01, boxShadow: '0 10px 40px -10px rgba(0,0,0,0.5)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.4, delay, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        'relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 transition-colors cursor-default',
        accentMap[accent]
      )}
    >
      {/* Glow background */}
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-current opacity-[0.05] blur-2xl" />

      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-surface-300">{label}</p>
          <p className="text-3xl font-bold text-white tracking-tight">{value ?? '—'}</p>
        </div>
        <div className={cn('p-3 rounded-xl', iconBgMap[accent])}>
          {Icon && <Icon size={22} className="text-current" />}
        </div>
      </div>
    </motion.div>
  );
}

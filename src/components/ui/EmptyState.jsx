'use client';

import { motion } from 'framer-motion';
import { Inbox } from 'lucide-react';
import { cn } from '@/utils/helpers';

export default function EmptyState({ icon: Icon = Inbox, title, description, action, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn('glass p-12 text-center flex flex-col items-center gap-4', className)}
    >
      <div className="w-16 h-16 rounded-2xl bg-brand-600/20 flex items-center justify-center">
        <Icon size={28} className="text-brand-400" />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-white">{title || 'Nothing here yet'}</h3>
        {description && <p className="text-sm text-surface-400 max-w-md mx-auto">{description}</p>}
      </div>
      {action && <div className="mt-2">{action}</div>}
    </motion.div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

export default function Card({ children, className, hover = false, delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        hover ? 'glass-hover' : 'glass',
        'p-6',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

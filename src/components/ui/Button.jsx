'use client';

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';
import Loader from './Loader';

const variants = {
  primary: 'bg-gradient-brand text-white hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]',
  secondary: 'bg-white/10 text-white border border-white/20 hover:bg-white/15 hover:border-white/30',
  danger:  'bg-danger-600 text-white hover:bg-danger-500 hover:shadow-[0_0_20px_rgba(239,68,68,0.35)]',
  ghost:   'text-surface-300 hover:text-white hover:bg-white/8',
  outline: 'border border-brand-500/50 text-brand-400 hover:bg-brand-600/20 hover:border-brand-500',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs gap-1.5',
  md: 'px-4 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-base gap-2',
};

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size    = 'md',
    loading = false,
    disabled = false,
    className,
    ...props
  },
  ref
) {
  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.97 }}
      disabled={disabled || loading}
      aria-busy={loading}
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus-ring',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && <Loader size="xs" className="mr-1" />}
      {children}
    </motion.button>
  );
});

export default Button;

'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function ErrorPage({ error, reset }) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-danger-500/10 rounded-full blur-[128px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md relative z-10"
      >
        <div className="w-16 h-16 rounded-2xl bg-danger-500/20 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle size={28} className="text-danger-400" />
        </div>
        <h1 className="text-2xl font-bold text-white">Something went wrong</h1>
        <p className="text-surface-400 mt-2">
          An unexpected error occurred. Please try again.
        </p>
        <div className="mt-8">
          <Button onClick={() => reset()} size="lg">
            <RefreshCw size={18} /> Try Again
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

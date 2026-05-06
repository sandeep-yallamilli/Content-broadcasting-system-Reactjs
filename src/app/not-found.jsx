'use client';

import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-600/10 rounded-full blur-[128px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center relative z-10"
      >
        <motion.h1
          className="text-[120px] font-extrabold gradient-text leading-none"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          404
        </motion.h1>
        <h2 className="text-2xl font-bold text-white mt-2">Page Not Found</h2>
        <p className="text-surface-400 mt-2 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-3 mt-8">
          <Link to="/">
            <Button variant="primary" size="lg">
              <Home size={18} /> Go Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

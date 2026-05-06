'use client';

import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, WifiOff, MonitorPlay } from 'lucide-react';
import Loader from '@/components/ui/Loader';
import EmptyState from '@/components/ui/EmptyState';
import { useLiveContent } from '@/hooks/useContent';
import { useState, useEffect, useMemo } from 'react';

export default function LivePage() {
  const params    = useParams();
  const teacherId = params?.teacherId;
  const { data, isLoading, isError } = useLiveContent(teacherId);

  const items = useMemo(() => data?.data || data || [], [data]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOnline, setIsOnline]         = useState(true);

  // Detect online/offline
  useEffect(() => {
    const handleOnline  = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online',  handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online',  handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Auto-rotate content
  useEffect(() => {
    if (items.length <= 1) return;
    const duration = (items[currentIndex]?.rotationDuration || 30) * 1000;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, duration);
    return () => clearInterval(timer);
  }, [items, currentIndex]);

  // Reset index when items change
  useEffect(() => {
    setCurrentIndex(0);
  }, [items.length]);

  const current = items[currentIndex];

  return (
    <div className="min-h-screen bg-surface-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-600/8 rounded-full blur-[128px]" />
      </div>

      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-20 bg-surface-900/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
              <Radio size={16} className="text-white" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-white">EduBroadcast Live</h1>
              <p className="text-xs text-surface-400">Content Broadcasting</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {items.length > 1 && (
              <div className="flex items-center gap-1.5">
                {items.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex
                        ? 'bg-brand-500 w-6'
                        : 'bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Show slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}

            <div className="flex items-center gap-1.5 text-xs">
              {isOnline ? (
                <>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-success-400" />
                  </span>
                  <span className="text-success-400">Live</span>
                </>
              ) : (
                <>
                  <WifiOff size={12} className="text-danger-400" />
                  <span className="text-danger-400">Offline</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="pt-16 min-h-screen flex items-center justify-center px-4 py-8">
        {isLoading ? (
          <div className="text-center space-y-4">
            <Loader size="lg" />
            <p className="text-surface-400 text-sm">Loading broadcast…</p>
          </div>
        ) : isError ? (
          <EmptyState
            icon={WifiOff}
            title="Connection Error"
            description="Unable to load broadcast content. Retrying automatically…"
          />
        ) : items.length === 0 ? (
          <EmptyState
            icon={MonitorPlay}
            title="No Content Available"
            description="There is no active content broadcasting at this time. Content will appear here when available."
          />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={current?._id || current?.id || currentIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="w-full max-w-4xl"
            >
              <div className="glass border border-white/15 overflow-hidden shadow-card">
                {/* Image */}
                {current?.fileUrl && (
                  <div className="relative bg-surface-800 flex items-center justify-center">
                    <img
                      src={current.fileUrl}
                      alt={current.title}
                      className="w-full max-h-[60vh] object-contain"
                    />
                  </div>
                )}

                {/* Info bar */}
                <div className="p-6 border-t border-white/10 bg-white/[0.02]">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-white">{current?.title}</h2>
                      <p className="text-sm text-surface-400 mt-0.5">{current?.subject}</p>
                    </div>
                    {current?.description && (
                      <p className="text-sm text-surface-300 max-w-md">{current.description}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Progress bar for rotation */}
              {items.length > 1 && (
                <div className="mt-4 h-1 bg-surface-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-brand rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: current?.rotationDuration || 30, ease: 'linear' }}
                    key={`progress-${currentIndex}`}
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

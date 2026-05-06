'use client';

import { motion } from 'framer-motion';
import { BarChart3, Clock, CheckCircle, XCircle } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import StatsCard from '@/components/dashboard/StatsCard';
import ContentTable from '@/components/dashboard/ContentTable';
import { SkeletonCard, SkeletonTable } from '@/components/ui/Loader';
import EmptyState from '@/components/ui/EmptyState';
import { useMyContent } from '@/hooks/useContent';
import { buildDashboardStats } from '@/utils/helpers';

export default function TeacherDashboard() {
  const { data, isLoading, isError } = useMyContent();
  const items = data?.data || data || [];
  const stats = buildDashboardStats(items);

  return (
    <DashboardLayout requiredRole="teacher">
      <motion.div
        className="space-y-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, staggerChildren: 0.1 }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">Teacher Dashboard</h1>
          <p className="text-sm text-surface-400 mt-1">Overview of your uploaded content</p>
        </motion.div>

        {/* Stats Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <StatsCard icon={BarChart3}   label="Total Uploaded" value={stats.total}    accent="brand"   delay={0} />
            <StatsCard icon={Clock}       label="Pending"        value={stats.pending}  accent="warning" delay={0.1} />
            <StatsCard icon={CheckCircle} label="Approved"       value={stats.approved} accent="success" delay={0.2} />
            <StatsCard icon={XCircle}     label="Rejected"       value={stats.rejected} accent="danger"  delay={0.3} />
          </motion.div>
        )}

        {/* Recent content */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-white mb-4">Recent Content</h2>
          {isLoading ? (
            <SkeletonTable rows={5} cols={5} />
          ) : isError ? (
            <EmptyState
              title="Failed to load content"
              description="Please check your connection and try again."
            />
          ) : items.length === 0 ? (
            <EmptyState
              title="No content yet"
              description="Start by uploading your first piece of content."
            />
          ) : (
            <div className="rounded-2xl border border-white/10 bg-surface-900/50 shadow-glass overflow-hidden">
              <ContentTable data={items.slice(0, 10)} />
            </div>
          )}
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}

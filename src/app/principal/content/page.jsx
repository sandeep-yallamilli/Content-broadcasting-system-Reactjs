'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ContentTable from '@/components/dashboard/ContentTable';
import FilterBar from '@/components/dashboard/FilterBar';
import { SkeletonTable } from '@/components/ui/Loader';
import EmptyState from '@/components/ui/EmptyState';
import Pagination from '@/components/ui/Pagination';
import { useAllContent } from '@/hooks/useContent';

export default function PrincipalAllContentPage() {
  const { data, isLoading, isError } = useAllContent();
  const [search, setSearch]             = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage]   = useState(1);
  const itemsPerPage = 10;

  const items = useMemo(() => data?.data || data || [], [data]);

  const filtered = useMemo(() => {
    let result = items;
    if (statusFilter) result = result.filter((i) => i.status === statusFilter);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (i) =>
          i.title?.toLowerCase().includes(q) ||
          i.subject?.toLowerCase().includes(q) ||
          i.teacherName?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [items, search, statusFilter]);

  // Reset page when filters change
  useMemo(() => setCurrentPage(1), [search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage]);

  return (
    <DashboardLayout requiredRole="principal">
      <motion.div 
        className="space-y-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, staggerChildren: 0.1 }}
      >
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">All Content</h1>
          <p className="text-sm text-surface-400 mt-1">Browse and search all submitted content</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <FilterBar
            searchValue={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />
        </motion.div>

        {isLoading ? (
          <SkeletonTable rows={8} cols={6} />
        ) : isError ? (
          <EmptyState title="Failed to load" description="Please check your connection." />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No content found"
            description={search || statusFilter ? 'Try adjusting your filters.' : 'No content has been submitted yet.'}
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-white/10 bg-surface-900/50 shadow-glass overflow-hidden">
              <ContentTable data={paginatedData} showTeacher />
            </div>
            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={setCurrentPage} 
            />
          </motion.div>
        )}
      </motion.div>
    </DashboardLayout>
  );
}

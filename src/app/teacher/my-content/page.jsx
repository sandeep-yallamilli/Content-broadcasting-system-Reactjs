'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FileText, AlertCircle } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ContentTable from '@/components/dashboard/ContentTable';
import FilterBar from '@/components/dashboard/FilterBar';
import { SkeletonTable } from '@/components/ui/Loader';
import EmptyState from '@/components/ui/EmptyState';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Pagination from '@/components/ui/Pagination';
import { useMyContent } from '@/hooks/useContent';
import { useDisclosure } from '@/hooks/useUtils';
import { formatDate, getScheduleStatus } from '@/utils/helpers';

export default function TeacherMyContentPage() {
  const { data, isLoading, isError }    = useMyContent();
  const [search, setSearch]             = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const { isOpen, open, close }         = useDisclosure();
  const [selected, setSelected]         = useState(null);
  const [currentPage, setCurrentPage]   = useState(1);
  const itemsPerPage = 10;

  const items = useMemo(() => data?.data || data || [], [data]);

  const filtered = useMemo(() => {
    let result = items;
    if (statusFilter) result = result.filter((i) => i.status === statusFilter);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (i) => i.title?.toLowerCase().includes(q) || i.subject?.toLowerCase().includes(q)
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

  const handleRowClick = (row) => {
    setSelected(row);
    open();
  };

  return (
    <DashboardLayout requiredRole="teacher">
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
          <h1 className="text-3xl font-bold text-white tracking-tight">My Content</h1>
          <p className="text-sm text-surface-400 mt-1">View and manage your uploaded content</p>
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
          <SkeletonTable rows={6} cols={5} />
        ) : isError ? (
          <EmptyState title="Failed to load" description="Please check your connection." />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No content found"
            description={search || statusFilter ? 'Try adjusting your filters.' : 'Upload your first content to get started.'}
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-white/10 bg-surface-900/50 shadow-glass overflow-hidden">
              <ContentTable data={paginatedData} onRowClick={handleRowClick} />
            </div>
            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={setCurrentPage} 
            />
          </motion.div>
        )}

        {/* Detail modal */}
        <Modal isOpen={isOpen} onClose={close} title="Content Details" size="lg" footer={<Button variant="secondary" onClick={close}>Close</Button>}>
          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-surface-400">Title</p>
                  <p className="text-sm text-white font-medium">{selected.title}</p>
                </div>
                <div>
                  <p className="text-xs text-surface-400">Subject</p>
                  <p className="text-sm text-white">{selected.subject}</p>
                </div>
                <div>
                  <p className="text-xs text-surface-400">Status</p>
                  <Badge status={selected.status} />
                </div>
                <div>
                  <p className="text-xs text-surface-400">Created</p>
                  <p className="text-sm text-surface-300">{formatDate(selected.createdAt)}</p>
                </div>
                <div>
                  <p className="text-xs text-surface-400">Start Time</p>
                  <p className="text-sm text-surface-300">{formatDate(selected.startTime)}</p>
                </div>
                <div>
                  <p className="text-xs text-surface-400">End Time</p>
                  <p className="text-sm text-surface-300">{formatDate(selected.endTime)}</p>
                </div>
                <div>
                  <p className="text-xs text-surface-400">Schedule Status</p>
                  {(() => {
                    const sched = getScheduleStatus(selected.startTime, selected.endTime);
                    return sched ? <Badge label={sched.label} variant={sched.color} /> : <span className="text-surface-400">—</span>;
                  })()}
                </div>
              </div>
              {selected.description && (
                <div>
                  <p className="text-xs text-surface-400">Description</p>
                  <p className="text-sm text-surface-200 mt-1">{selected.description}</p>
                </div>
              )}
              {selected.status === 'rejected' && selected.rejectionReason && (
                <div className="p-3 rounded-xl bg-danger-500/10 border border-danger-500/30">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertCircle size={14} className="text-danger-400" />
                    <span className="text-xs font-semibold text-danger-400">Rejection Reason</span>
                  </div>
                  <p className="text-sm text-surface-200">{selected.rejectionReason}</p>
                </div>
              )}
              {selected.fileUrl && (
                <div>
                  <p className="text-xs text-surface-400 mb-2">Preview</p>
                  <div className="rounded-xl overflow-hidden border border-white/10 bg-surface-800">
                    <img src={selected.fileUrl} alt={selected.title} className="w-full max-h-64 object-contain" />
                  </div>
                </div>
              )}
            </div>
          )}
        </Modal>
      </motion.div>
    </DashboardLayout>
  );
}

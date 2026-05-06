'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Eye, ClipboardCheck } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { SkeletonTable } from '@/components/ui/Loader';
import EmptyState from '@/components/ui/EmptyState';
import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import RejectModal from '@/components/forms/RejectModal';
import Pagination from '@/components/ui/Pagination';
import { usePendingContent, useApproveContent } from '@/hooks/useApprovals';
import { useDisclosure } from '@/hooks/useUtils';
import { formatDate, truncate } from '@/utils/helpers';

export default function PrincipalPendingPage() {
  const { data, isLoading, isError } = usePendingContent();
  const approveMutation = useApproveContent();

  const [selected, setSelected] = useState(null);
  const previewModal = useDisclosure();
  const rejectModal  = useDisclosure();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const items = data?.data || data || [];
  const totalPages = Math.ceil(items.length / itemsPerPage);
  const paginatedItems = items.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleApprove = async (id) => {
    await approveMutation.mutateAsync(id);
  };

  const columns = [
    {
      key: 'title',
      label: 'Title',
      render: (val) => <span className="font-medium text-white">{truncate(val, 35)}</span>,
    },
    {
      key: 'subject',
      label: 'Subject',
      render: (val) => <span className="text-surface-300">{val}</span>,
    },
    {
      key: 'teacherName',
      label: 'Teacher',
      render: (val) => <span className="text-surface-300">{val || '—'}</span>,
    },
    {
      key: 'startTime',
      label: 'Schedule',
      render: (val, row) => (
        <div className="text-xs text-surface-400">
          <p>{formatDate(val)}</p>
          <p className="text-surface-500">to {formatDate(row.endTime)}</p>
        </div>
      ),
    },
    {
      key: '_actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => { e.stopPropagation(); setSelected(row); previewModal.open(); }}
            aria-label="Preview"
          >
            <Eye size={15} />
          </Button>
          <Button
            variant="outline"
            size="sm"
            loading={approveMutation.isPending}
            onClick={(e) => { e.stopPropagation(); handleApprove(row._id || row.id); }}
            aria-label="Approve"
          >
            <CheckCircle size={15} />
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={(e) => { e.stopPropagation(); setSelected(row); rejectModal.open(); }}
            aria-label="Reject"
          >
            <XCircle size={15} />
          </Button>
        </div>
      ),
    },
  ];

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
          <h1 className="text-3xl font-bold text-white tracking-tight">Pending Approval</h1>
          <p className="text-sm text-surface-400 mt-1">Review and approve or reject submitted content</p>
        </motion.div>

        {isLoading ? (
          <SkeletonTable rows={5} cols={5} />
        ) : isError ? (
          <EmptyState title="Failed to load" description="Please check your connection." />
        ) : items.length === 0 ? (
          <EmptyState
            icon={ClipboardCheck}
            title="All caught up!"
            description="There are no pending content items to review."
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <Badge label={`${items.length} pending`} variant="warning" />
            </div>
            <div className="rounded-2xl border border-white/10 bg-surface-900/50 shadow-glass overflow-hidden">
              <Table columns={columns} data={paginatedItems} />
            </div>
            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={setCurrentPage} 
            />
          </motion.div>
        )}

        {/* Preview Modal */}
        <Modal
          isOpen={previewModal.isOpen}
          onClose={previewModal.close}
          title="Content Preview"
          size="lg"
          footer={
            <>
              <Button variant="secondary" onClick={previewModal.close}>Close</Button>
              <Button
                variant="primary"
                onClick={() => { handleApprove(selected?._id || selected?.id); previewModal.close(); }}
              >
                <CheckCircle size={16} /> Approve
              </Button>
              <Button
                variant="danger"
                onClick={() => { previewModal.close(); rejectModal.open(); }}
              >
                <XCircle size={16} /> Reject
              </Button>
            </>
          }
        >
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
                  <p className="text-xs text-surface-400">Teacher</p>
                  <p className="text-sm text-surface-300">{selected.teacherName || '—'}</p>
                </div>
                <div>
                  <p className="text-xs text-surface-400">Schedule</p>
                  <p className="text-sm text-surface-300">{formatDate(selected.startTime)} – {formatDate(selected.endTime)}</p>
                </div>
              </div>
              {selected.description && (
                <div>
                  <p className="text-xs text-surface-400">Description</p>
                  <p className="text-sm text-surface-200 mt-1">{selected.description}</p>
                </div>
              )}
              {selected.fileUrl && (
                <div>
                  <p className="text-xs text-surface-400 mb-2">File Preview</p>
                  <div className="rounded-xl overflow-hidden border border-white/10 bg-surface-800">
                    <img src={selected.fileUrl} alt={selected.title} className="w-full max-h-72 object-contain" />
                  </div>
                </div>
              )}
            </div>
          )}
        </Modal>

        {/* Reject Modal */}
        <RejectModal
          isOpen={rejectModal.isOpen}
          onClose={rejectModal.close}
          contentId={selected?._id || selected?.id}
          contentTitle={selected?.title}
        />
      </motion.div>
    </DashboardLayout>
  );
}

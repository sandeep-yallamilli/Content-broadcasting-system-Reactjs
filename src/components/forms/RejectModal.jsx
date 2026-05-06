'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { rejectSchema } from '@/utils/schemas';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { useRejectContent } from '@/hooks/useApprovals';

export default function RejectModal({ isOpen, onClose, contentId, contentTitle }) {
  const rejectMutation = useRejectContent();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(rejectSchema),
    defaultValues: { reason: '' },
  });

  const onSubmit = async ({ reason }) => {
    await rejectMutation.mutateAsync(
      { id: contentId, reason },
      {
        onSuccess: () => {
          reset();
          onClose();
        },
      }
    );
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Reject Content"
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button variant="danger" loading={rejectMutation.isPending} onClick={handleSubmit(onSubmit)}>
            Reject Content
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <p className="text-sm text-surface-300">
          You are rejecting:{' '}
          <span className="font-semibold text-white">&quot;{contentTitle}&quot;</span>
        </p>
        <div>
          <label htmlFor="reject-reason" className="text-sm font-medium text-surface-200 mb-1.5 block">
            Reason <span className="text-danger-400">*</span>
          </label>
          <textarea
            id="reject-reason"
            rows={4}
            placeholder="Please provide a reason for rejection…"
            className={`field resize-none ${errors.reason ? 'field-error' : ''}`}
            {...register('reason')}
          />
          {errors.reason && (
            <p className="text-xs text-danger-400 mt-1">{errors.reason.message}</p>
          )}
        </div>
      </div>
    </Modal>
  );
}

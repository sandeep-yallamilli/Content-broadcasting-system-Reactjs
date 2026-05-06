import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { approvalService } from '@/services/approval.service';
import toast from 'react-hot-toast';

export const APPROVAL_KEYS = {
  pending: (params) => ['approvals', 'pending', params],
};

export function usePendingContent(params = {}) {
  return useQuery({
    queryKey: APPROVAL_KEYS.pending(params),
    queryFn:  () => approvalService.getPending(params),
    staleTime: 20_000,
  });
}

export function useApproveContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => approvalService.approveContent(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['approvals'] });
      qc.invalidateQueries({ queryKey: ['content'] });
      toast.success('Content approved!');
    },
    onError: () => toast.error('Approval failed.'),
  });
}

export function useRejectContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }) => approvalService.rejectContent(id, reason),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['approvals'] });
      qc.invalidateQueries({ queryKey: ['content'] });
      toast.success('Content rejected.');
    },
    onError: () => toast.error('Rejection failed.'),
  });
}

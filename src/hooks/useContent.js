import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { contentService } from '@/services/content.service';
import toast from 'react-hot-toast';

export const CONTENT_KEYS = {
  all:     ['content'],
  my:      (params) => ['content', 'my', params],
  list:    (params) => ['content', 'all', params],
  detail:  (id)     => ['content', id],
  live:    (id)     => ['content', 'live', id],
};

export function useMyContent(params = {}) {
  return useQuery({
    queryKey: CONTENT_KEYS.my(params),
    queryFn:  () => contentService.getMyContent(params),
    staleTime: 30_000,
  });
}

export function useAllContent(params = {}) {
  return useQuery({
    queryKey: CONTENT_KEYS.list(params),
    queryFn:  () => contentService.getAllContent(params),
    staleTime: 30_000,
  });
}

export function useLiveContent(teacherId) {
  return useQuery({
    queryKey:  CONTENT_KEYS.live(teacherId),
    queryFn:   () => contentService.getLiveContent(teacherId),
    refetchInterval: 10_000,
    enabled:   !!teacherId,
    staleTime: 0,
  });
}

export function useUploadContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ formData, onProgress }) =>
      contentService.uploadContent(formData, onProgress),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: CONTENT_KEYS.all });
      toast.success('Content uploaded successfully!');
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || 'Upload failed. Please try again.');
    },
  });
}

export function useDeleteContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => contentService.deleteContent(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: CONTENT_KEYS.all });
      toast.success('Content deleted.');
    },
    onError: () => toast.error('Failed to delete content.'),
  });
}

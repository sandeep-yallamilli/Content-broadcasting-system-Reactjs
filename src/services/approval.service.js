import apiClient from '@/lib/apiClient';
import { mockGetPending, mockApprove, mockReject } from '@/lib/mockAdapter';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const approvalService = {
  async getPending(params = {}) {
    if (USE_MOCK) return mockGetPending();
    try {
      const { data } = await apiClient.get('/approvals/pending', { params });
      return data;
    } catch (err) {
      if (!err.response) return mockGetPending();
      throw err;
    }
  },

  async approveContent(id) {
    if (USE_MOCK) return mockApprove(id);
    try {
      const { data } = await apiClient.patch(`/approvals/${id}/approve`);
      return data;
    } catch (err) {
      if (!err.response) return mockApprove(id);
      throw err;
    }
  },

  async rejectContent(id, reason) {
    if (USE_MOCK) return mockReject(id, reason);
    try {
      const { data } = await apiClient.patch(`/approvals/${id}/reject`, { reason });
      return data;
    } catch (err) {
      if (!err.response) return mockReject(id, reason);
      throw err;
    }
  },
};

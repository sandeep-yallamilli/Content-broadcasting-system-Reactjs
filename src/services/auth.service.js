import apiClient from '@/lib/apiClient';
import { mockLogin } from '@/lib/mockAdapter';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const authService = {
  async login({ email, password }) {
    if (USE_MOCK) return mockLogin({ email, password });
    try {
      const { data } = await apiClient.post('/auth/login', { email, password });
      return data;
    } catch (err) {
      // Fallback to mock if API unreachable (network error, no backend running)
      if (!err.response) return mockLogin({ email, password });
      throw err;
    }
  },

  async logout() {
    try {
      if (!USE_MOCK) await apiClient.post('/auth/logout');
    } catch {
      /* ignore */
    } finally {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('cbs_token');
        localStorage.removeItem('cbs_user');
      }
    }
  },

  async getUser() {
    if (USE_MOCK) {
      const stored = typeof window !== 'undefined' ? localStorage.getItem('cbs_user') : null;
      return stored ? JSON.parse(stored) : null;
    }
    const { data } = await apiClient.get('/auth/me');
    return data;
  },
};

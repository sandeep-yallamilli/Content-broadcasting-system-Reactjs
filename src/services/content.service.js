import apiClient from '@/lib/apiClient';
import {
  mockGetMyContent,
  mockGetAllContent,
  mockGetLiveContent,
  mockUploadContent,
} from '@/lib/mockAdapter';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export const contentService = {
  async uploadContent(formData, onUploadProgress) {
    if (USE_MOCK) return mockUploadContent(formData);
    try {
      const { data } = await apiClient.post('/content', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      });
      return data;
    } catch (err) {
      if (!err.response) return mockUploadContent(formData);
      throw err;
    }
  },

  async getMyContent(params = {}) {
    if (USE_MOCK) return mockGetMyContent();
    try {
      const { data } = await apiClient.get('/content/my', { params });
      return data;
    } catch (err) {
      if (!err.response) return mockGetMyContent();
      throw err;
    }
  },

  async getAllContent(params = {}) {
    if (USE_MOCK) return mockGetAllContent();
    try {
      const { data } = await apiClient.get('/content', { params });
      return data;
    } catch (err) {
      if (!err.response) return mockGetAllContent();
      throw err;
    }
  },

  async getContentById(id) {
    const { data } = await apiClient.get(`/content/${id}`);
    return data;
  },

  async getLiveContent(teacherId) {
    if (USE_MOCK) return mockGetLiveContent(teacherId);
    try {
      const { data } = await apiClient.get(`/content/live/${teacherId}`);
      return data;
    } catch (err) {
      if (!err.response) return mockGetLiveContent(teacherId);
      throw err;
    }
  },

  async deleteContent(id) {
    const { data } = await apiClient.delete(`/content/${id}`);
    return data;
  },
};

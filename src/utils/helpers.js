/**
 * helpers.js – Pure utility functions
 */

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(dateStr));
}

export function formatFileSize(bytes) {
  if (!bytes) return '—';
  if (bytes < 1024)         return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function truncate(str, length = 60) {
  if (!str) return '';
  return str.length > length ? `${str.slice(0, length)}…` : str;
}

export const STATUS_MAP = {
  pending:  { label: 'Pending',  color: 'warning' },
  approved: { label: 'Approved', color: 'success' },
  rejected: { label: 'Rejected', color: 'danger'  },
};

export function getStatusInfo(status) {
  return STATUS_MAP[status] || { label: status, color: 'brand' };
}

export function roleRedirect(role) {
  if (role === 'teacher')   return '/teacher/dashboard';
  if (role === 'principal') return '/principal/dashboard';
  return '/login';
}

export function buildDashboardStats(items = []) {
  return {
    total:    items.length,
    pending:  items.filter((i) => i.status === 'pending').length,
    approved: items.filter((i) => i.status === 'approved').length,
    rejected: items.filter((i) => i.status === 'rejected').length,
  };
}

export function getScheduleStatus(startTime, endTime) {
  if (!startTime || !endTime) return null;
  const now = new Date();
  const start = new Date(startTime);
  const end = new Date(endTime);
  if (now < start) return { label: 'Scheduled', color: 'info' };
  if (now > end) return { label: 'Expired', color: 'danger' };
  return { label: 'Active', color: 'success' };
}

import { z } from 'zod';

// ── Auth Schemas ─────────────────────────────────────────────────────────────
export const loginSchema = z.object({
  email:    z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// ── Content Upload Schema ─────────────────────────────────────────────────────
export const contentSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(120, 'Title must not exceed 120 characters'),
  subject: z.string().min(2, 'Subject is required'),
  description: z.string().max(500, 'Description too long').optional(),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
  rotationDuration: z
    .number({ invalid_type_error: 'Must be a number' })
    .min(5, 'Minimum 5 seconds')
    .max(3600, 'Maximum 1 hour'),
}).refine(
  (data) => {
    if (!data.startTime || !data.endTime) return true;
    return new Date(data.endTime) > new Date(data.startTime);
  },
  { message: 'End time must be after start time', path: ['endTime'] }
);

// ── Rejection Schema ─────────────────────────────────────────────────────────
export const rejectSchema = z.object({
  reason: z
    .string()
    .min(10, 'Please provide a reason (min 10 characters)')
    .max(500, 'Reason must not exceed 500 characters'),
});

// ── File Validation ─────────────────────────────────────────────────────────
export const ALLOWED_TYPES  = ['image/jpeg', 'image/png', 'image/gif'];
export const MAX_FILE_SIZE  = 10 * 1024 * 1024; // 10 MB

export function validateFile(file) {
  if (!file) return 'Please select a file';
  if (!ALLOWED_TYPES.includes(file.type)) return 'Only JPG, PNG, GIF files are allowed';
  if (file.size > MAX_FILE_SIZE) return 'File size must not exceed 10MB';
  return null;
}

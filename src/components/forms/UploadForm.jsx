'use client';

import { useState, useRef, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { contentSchema, validateFile, ALLOWED_TYPES } from '@/utils/schemas';
import { formatFileSize, cn } from '@/utils/helpers';
import { useUploadContent } from '@/hooks/useContent';
import { useUploadProgress } from '@/hooks/useUtils';

const SUBJECTS = [
  { value: 'mathematics', label: 'Mathematics' },
  { value: 'science',     label: 'Science' },
  { value: 'english',     label: 'English' },
  { value: 'history',     label: 'History' },
  { value: 'geography',   label: 'Geography' },
  { value: 'computer_science', label: 'Computer Science' },
  { value: 'art',         label: 'Art' },
  { value: 'music',       label: 'Music' },
  { value: 'physical_education', label: 'Physical Education' },
  { value: 'other',       label: 'Other' },
];

export default function UploadForm({ onSuccess }) {
  const [file, setFile]           = useState(null);
  const [fileError, setFileError] = useState(null);
  const [preview, setPreview]     = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef              = useRef(null);
  const uploadMutation            = useUploadContent();
  const { progress, onProgress, reset: resetProgress } = useUploadProgress();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(contentSchema),
    defaultValues: {
      title: '',
      subject: '',
      description: '',
      startTime: '',
      endTime: '',
      rotationDuration: 30,
    },
  });

  const handleFileChange = useCallback((e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    const error = validateFile(selected);
    if (error) {
      setFileError(error);
      setFile(null);
      setPreview(null);
      return;
    }
    setFileError(null);
    setFile(selected);
    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target?.result);
    reader.readAsDataURL(selected);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const selected = e.dataTransfer.files?.[0];
    if (!selected) return;
    const error = validateFile(selected);
    if (error) {
      setFileError(error);
      setFile(null);
      setPreview(null);
      return;
    }
    setFileError(null);
    setFile(selected);
    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target?.result);
    reader.readAsDataURL(selected);
  }, []);

  const removeFile = useCallback(() => {
    setFile(null);
    setPreview(null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, []);

  const onSubmit = async (values) => {
    if (!file) {
      setFileError('Please select a file');
      return;
    }
    const formData = new FormData();
    Object.entries(values).forEach(([key, val]) => formData.append(key, val));
    formData.append('file', file);

    await uploadMutation.mutateAsync(
      { formData, onProgress },
      {
        onSuccess: () => {
          reset();
          removeFile();
          resetProgress();
          onSuccess?.();
        },
      }
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Input
          label="Title"
          required
          placeholder="Enter content title"
          error={errors.title?.message}
          {...register('title')}
        />
        <Select
          label="Subject"
          required
          placeholder="Select subject"
          options={SUBJECTS}
          error={errors.subject?.message}
          {...register('subject')}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-surface-200 mb-1.5 block">Description</label>
        <textarea
          placeholder="Optional description…"
          rows={3}
          className={cn('field resize-none', errors.description && 'field-error')}
          {...register('description')}
        />
        {errors.description && (
          <p className="text-xs text-danger-400 mt-1">{errors.description.message}</p>
        )}
      </div>

      {/* File upload area */}
      <div>
        <label className="text-sm font-medium text-surface-200 mb-1.5 block">
          File Upload <span className="text-danger-400">*</span>
        </label>
        <AnimatePresence mode="wait">
          {!file ? (
            <motion.label
              key="dropzone"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              htmlFor="file-upload"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                'flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-200',
                isDragging ? 'bg-white/10 border-brand-500' : 'hover:bg-white/5 hover:border-brand-500/50',
                fileError ? 'border-danger-500/50 bg-danger-500/5' : (!isDragging && 'border-white/15')
              )}
            >
              <div className="w-12 h-12 rounded-xl bg-brand-600/20 flex items-center justify-center">
                <Upload size={22} className="text-brand-400" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-surface-200">Click to upload or drag & drop</p>
                <p className="text-xs text-surface-400 mt-1">JPG, PNG, GIF up to 10MB</p>
              </div>
              <input
                ref={fileInputRef}
                id="file-upload"
                type="file"
                accept={ALLOWED_TYPES.join(',')}
                onChange={handleFileChange}
                className="hidden"
              />
            </motion.label>
          ) : (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-4"
            >
              <div className="flex items-start gap-4">
                {preview && (
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-sm font-medium text-white truncate">{file.name}</p>
                  <p className="text-xs text-surface-400">{formatFileSize(file.size)}</p>
                  <div className="flex items-center gap-1.5 text-xs text-success-400">
                    <ImageIcon size={12} />
                    <span>Ready to upload</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={removeFile}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-surface-400 hover:text-white transition-colors"
                  aria-label="Remove file"
                >
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {fileError && <p className="text-xs text-danger-400 mt-1.5">{fileError}</p>}
      </div>

      {/* Time fields */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Input
          label="Start Time"
          required
          type="datetime-local"
          error={errors.startTime?.message}
          {...register('startTime')}
        />
        <Input
          label="End Time"
          required
          type="datetime-local"
          error={errors.endTime?.message}
          {...register('endTime')}
        />
        <Input
          label="Rotation (seconds)"
          required
          type="number"
          placeholder="30"
          error={errors.rotationDuration?.message}
          {...register('rotationDuration', { valueAsNumber: true })}
        />
      </div>

      {/* Upload progress bar */}
      {uploadMutation.isPending && progress > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-surface-300">
            <span>Uploading…</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 bg-surface-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-brand rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="secondary"
          onClick={() => { reset(); removeFile(); }}
        >
          Reset
        </Button>
        <Button type="submit" loading={uploadMutation.isPending}>
          <Upload size={16} />
          Upload Content
        </Button>
      </div>
    </form>
  );
}

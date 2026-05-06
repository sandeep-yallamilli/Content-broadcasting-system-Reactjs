'use client';

import { forwardRef } from 'react';
import { cn } from '@/utils/helpers';

const Input = forwardRef(function Input(
  { label, error, hint, className, required, id, ...props },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-surface-200">
          {label}
          {required && <span className="text-danger-400 ml-1" aria-label="required">*</span>}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        className={cn('field', error && 'field-error', className)}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="text-xs text-danger-400" role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={`${inputId}-hint`} className="text-xs text-surface-400">
          {hint}
        </p>
      )}
    </div>
  );
});

export default Input;

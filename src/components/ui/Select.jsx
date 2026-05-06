'use client';

import { forwardRef } from 'react';
import { cn } from '@/utils/helpers';

const Select = forwardRef(function Select(
  { label, error, options = [], placeholder, className, required, id, ...props },
  ref
) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-surface-200">
          {label}
          {required && <span className="text-danger-400 ml-1">*</span>}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        aria-invalid={!!error}
        className={cn(
          'field appearance-none cursor-pointer',
          error && 'field-error',
          className
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option
            key={typeof opt === 'object' ? opt.value : opt}
            value={typeof opt === 'object' ? opt.value : opt}
            className="bg-surface-800"
          >
            {typeof opt === 'object' ? opt.label : opt}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-xs text-danger-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Select;

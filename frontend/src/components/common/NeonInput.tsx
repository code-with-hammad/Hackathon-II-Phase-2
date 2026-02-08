'use client';

import React from 'react';
import clsx from 'clsx';

interface NeonInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  fullWidth?: boolean;
}

export function NeonInput({
  label,
  error,
  helperText,
  startAdornment,
  endAdornment,
  fullWidth = false,
  className,
  ...props
}: NeonInputProps) {
  const wrapperClasses = clsx(
    'space-y-1 w-full',
    {
      'max-w-md': !fullWidth,
    },
    className
  );

  const inputContainerClasses = clsx(
    'relative flex items-center rounded-lg border transition-all duration-200',
    'input-base', // Use the themed input class from globals.css
    {
      'focus-within:shadow-[0_0_10px_rgba(14,165,233,0.3)] focus-within:shadow-[0_0_20px_rgba(99,102,241,0.5)]': // Enhanced glow
        !error,
      'border-status-error focus-within:shadow-[0_0_10px_rgba(239,68,68,0.2)]': error,
    }
  );

  const inputClasses = clsx(
    'w-full bg-transparent placeholder:text-[var(--color-light-text)]/50 py-3 px-3 focus:outline-none',
    'input-base', // Use the themed input class from globals.css
    {
      'pl-10': startAdornment,
      'pr-10': endAdornment,
    }
  );

  return (
    <div className={wrapperClasses}>
      {label && (
        <label className="block text-sm font-medium text-[var(--color-light-text)] mb-1">
          {label}
        </label>
      )}
      <div className={inputContainerClasses}>
        {startAdornment && (
          <div className="absolute left-3 flex items-center pointer-events-none text-[var(--color-light-text)]/50">
            {startAdornment}
          </div>
        )}
        <input
          className={inputClasses}
          {...props}
        />
        {endAdornment && (
          <div className="absolute right-3 flex items-center pointer-events-none text-[var(--color-light-text)]/50">
            {endAdornment}
          </div>
        )}
      </div>
      {helperText && !error && (
        <p className="text-xs text-[var(--color-light-text)]/70">{helperText}</p>
      )}
      {error && (
        <p className="text-xs text-[#ef4444]">{error}</p>
      )}
    </div>
  );
}
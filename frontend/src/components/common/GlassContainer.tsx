'use client';

import React from 'react';
import clsx from 'clsx';

interface GlassContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'panel' | 'card' | 'dialog' | 'sheet';
  elevated?: boolean;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  backdropBlur?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  border?: boolean;
  children: React.ReactNode;
}

export function GlassContainer({
  variant = 'panel',
  elevated = false,
  rounded = 'xl',
  padding = 'md',
  backdropBlur = 'lg',
  border = true,
  className,
  children,
  ...props
}: GlassContainerProps) {
  const containerClasses = clsx(
    'relative bg-[var(--glass-color)]',
    {
      // Backdrop blur levels
      'backdrop-blur-none': backdropBlur === 'none',
      'backdrop-blur-sm': backdropBlur === 'sm',
      'backdrop-blur-md': backdropBlur === 'md',
      'backdrop-blur-lg': backdropBlur === 'lg',
      'backdrop-blur-xl': backdropBlur === 'xl',
      'backdrop-blur-2xl': backdropBlur === '2xl',
      'backdrop-blur-3xl': backdropBlur === '3xl',

      // Rounded corners
      'rounded-sm': rounded === 'sm',
      'rounded-md': rounded === 'md',
      'rounded-lg': rounded === 'lg',
      'rounded-xl': rounded === 'xl',
      'rounded-2xl': rounded === '2xl',
      'rounded-3xl': rounded === '3xl',
      'rounded-full': rounded === 'full',

      // Border
      'border border-[var(--color-border)]/30': border,

      // Shadow variants
      'shadow-glass': !elevated,
      'shadow-glass': elevated,
      'shadow-glass': variant === 'dialog',

      // Padding variants
      'p-0': padding === 'none',
      'p-2': padding === 'sm',
      'p-4': padding === 'md',
      'p-6': padding === 'lg',
      'p-8': padding === 'xl',

      // Variant-specific styles
      'max-w-2xl mx-auto': variant === 'dialog',
      'max-w-4xl mx-auto': variant === 'sheet',
      'max-w-7xl mx-auto': variant === 'panel',
    },
    className
  );

  return (
    <div className={containerClasses} {...props}>
      {children}
    </div>
  );
}
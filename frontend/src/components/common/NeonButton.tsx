'use client';

import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'neon-primary';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export function NeonButton({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  children,
  className,
  disabled,
  ...props
}: NeonButtonProps) {
  const baseClasses = clsx(
    'relative inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 overflow-hidden',
    'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent',
    {
      // Size variations
      'px-3 py-1.5 text-sm': size === 'sm',
      'px-4 py-2 text-base': size === 'md',
      'px-6 py-3 text-lg': size === 'lg',

      // Width
      'w-full': fullWidth,

      // Disabled state
      'opacity-50 cursor-not-allowed': disabled || isLoading,
    },
    className
  );

  // Theme-aware variant classes
  const variantClasses = clsx({
    // Primary variant - updated for both themes
    'btn-primary': variant === 'primary',

    // Secondary variant - updated for both themes
    'btn-secondary': variant === 'secondary',

    // Danger variant - updated for both themes
    'btn-danger': variant === 'danger',

    // Ghost variant - updated for both themes
    'bg-transparent text-[var(--color-indigo-primary)] border border-[var(--color-indigo-primary)] hover:bg-[var(--color-indigo-primary)] hover:text-white dark:hover:bg-[var(--color-dark-surface)] dark:hover:text-[var(--color-indigo-primary)]':
      variant === 'ghost',

    // Neon primary variant - for high emphasis buttons
    'btn-primary': variant === 'neon-primary',
  });

  const hoverEffect = variant !== 'ghost' ? {
    whileHover: { scale: 1.03, y: -1 },
    whileTap: { scale: 0.98 },
  } : {};

  return (
    <motion.button
      className={`${baseClasses} ${variantClasses}`}
      disabled={disabled || isLoading}
      {...hoverEffect}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center justify-center">
          <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></span>
          Loading...
        </span>
      ) : (
        <span className="relative z-10">{children}</span>
      )}

      {/* Glow effect for primary, neon-primary and danger buttons */}
      {(variant === 'primary' || variant === 'neon-primary' || variant === 'danger') && !isLoading && (
        <span
          className={`absolute inset-0 rounded-lg ${
            variant === 'primary' || variant === 'neon-primary'
              ? 'bg-gradient-neon opacity-0 hover:opacity-100 transition-opacity duration-300 -z-0'
              : 'bg-gradient-to-r from-status-error to-status-error opacity-0 hover:opacity-100 transition-opacity duration-300 -z-0'
          }`}
        />
      )}
    </motion.button>
  );
}
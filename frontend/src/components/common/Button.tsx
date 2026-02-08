'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { interactiveAnimation } from '@/lib/animations';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'neon';
  loading?: boolean;
  children: ReactNode;
  className?: string;
}

export function Button({
  variant = 'primary',
  loading = false,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    'px-4 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-resting hover:shadow-raised';

  const variantStyles = {
    primary: 'bg-[var(--color-neon-primary)] text-[var(--color-light-text)] hover:bg-[#0c8bc9] border border-[var(--color-border)]',
    secondary: 'bg-[var(--color-dark-surface)] text-[var(--color-light-text)] hover:bg-[var(--color-dark-card)] border border-[var(--color-border)]',
    danger: 'bg-[#ef4444] text-[var(--color-light-text)] hover:bg-[#d73d3d] border border-[var(--color-border)]',
    neon: 'bg-[var(--color-dark-surface)] text-[var(--color-light-text)] border border-[var(--color-neon-primary)] hover:bg-[var(--color-dark-card)] shadow-[0_0_15px_rgba(14,165,233,0.3)] hover:shadow-[0_0_25px_rgba(14,165,233,0.5)]'
  };

  const buttonClasses = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (variant === 'primary' || variant === 'secondary' || variant === 'danger' || variant === 'neon') {
    return (
      <motion.button
        disabled={disabled || loading}
        className={buttonClasses}
        {...interactiveAnimation} // FR-054, SC-005: Provide feedback within 200ms
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            {children}
          </span>
        ) : (
          children
        )}
      </motion.button>
    );
  }

  return (
    <button
      disabled={disabled || loading}
      className={buttonClasses}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
}

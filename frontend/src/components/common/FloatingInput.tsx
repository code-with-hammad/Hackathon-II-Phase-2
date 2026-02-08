'use client';

import { useState, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  helperText?: string;
  className?: string;
  containerClassName?: string;
}

export function FloatingInput({
  label,
  error,
  leftIcon,
  rightIcon,
  helperText,
  className,
  containerClassName,
  value,
  onChange,
  onFocus,
  onBlur,
  ...props
}: FloatingInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasValue = value !== undefined ? Boolean(value) : false;
  const hasContent = hasValue || isFocused || inputRef.current?.placeholder;

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const borderColor = error
    ? 'border-[#ef4444] focus:border-[#ef4444]'
    : isFocused
      ? 'border-[var(--color-neon-primary)] focus:border-[var(--color-neon-primary)]'
      : 'border-[var(--color-border)] focus:border-[var(--color-neon-primary)]';

  const glowColor = error
    ? 'shadow-[0_0_10px_rgba(239,68,68,0.3)] focus:shadow-[0_0_15px_rgba(239,68,68,0.5)]'
    : isFocused
      ? 'shadow-[0_0_10px_rgba(14,165,233,0.4)] focus:shadow-[0_0_15px_rgba(14,165,233,0.6)]' // Sky blue glow
      : 'shadow-[0_0_5px_rgba(255,255,255,0.05)]';

  return (
    <div className={`relative ${containerClassName}`}>
      <div className={`
        relative flex items-center
        bg-[var(--color-dark-card)] border-[var(--color-border)] rounded-lg px-3 py-4
        transition-all duration-200
        ${borderColor}
        ${glowColor}
        ${error ? 'ring-1 ring-[#ef4444]/30' : ''}
        ${className}
      `}>
        {leftIcon && (
          <span className="mr-2 text-[var(--color-light-text)]/70">
            {leftIcon}
          </span>
        )}

        <div className="relative flex-1">
          <input
            ref={inputRef}
            value={value}
            onChange={onChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            className={`
              w-full bg-transparent border-none focus:outline-none
              text-[var(--color-light-text)] placeholder-transparent
              peer
            `}
            {...props}
          />

          <motion.label
            htmlFor={props.id}
            className={`
              absolute left-0 top-0 origin-0
              text-[var(--color-light-text)]/70 pointer-events-none
              peer-focus:text-brand-primary peer-focus:top-[-10px]
              peer-placeholder-shown:top-3.5 peer-placeholder-shown:left-0
              ${error ? 'peer-focus:text-error' : ''}
            `}
            animate={{
              scale: hasContent ? 0.8 : 1,
              y: hasContent ? -18 : 0,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {label}
          </motion.label>
        </div>

        {rightIcon && (
          <span className="ml-2 text-[var(--color-light-text)]/70">
            {rightIcon}
          </span>
        )}
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 text-sm text-[#ef4444]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      {!error && helperText && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="mt-1 text-sm text-[var(--color-light-text)]/70"
        >
          {helperText}
        </motion.p>
      )}
    </div>
  );
}
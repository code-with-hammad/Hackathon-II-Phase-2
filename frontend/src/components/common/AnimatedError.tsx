'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { ReactNode } from 'react';

interface AnimatedErrorProps {
  children: ReactNode;
  isVisible: boolean;
  shakeOnShow?: boolean;
  className?: string;
}

export function AnimatedError({
  children,
  isVisible,
  shakeOnShow = true,
  className = ''
}: AnimatedErrorProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={shakeOnShow ? {
            opacity: 1,
            y: 0,
            scale: 1,
            x: [0, -5, 5, -5, 5, 0], // Shake effect
            transition: { duration: 0.5, times: [0, 0.1, 0.2, 0.3, 0.4, 0.5] }
          } : {
            opacity: 1,
            y: 0,
            scale: 1
          }}
          exit={{ opacity: 0, height: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className={`text-red-500 text-sm mt-1 ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ErrorToastProps {
  message: string;
  isVisible: boolean;
  onClose?: () => void;
  duration?: number;
  position?: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left';
}

export function ErrorToast({
  message,
  isVisible,
  onClose,
  duration = 5000,
  position = 'top-right'
}: ErrorToastProps) {
  const positionClasses = {
    'top-right': 'top-4 right-4',
    'bottom-right': 'bottom-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-left': 'bottom-4 left-4',
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            x: [0, -5, 5, -5, 5, 0], // Subtle shake effect for attention
            transition: { duration: 0.3, times: [0, 0.1, 0.2, 0.3, 0.4, 0.5] }
          }}
          exit={{ opacity: 0, scale: 0.8, y: -20 }}
          className={`
            fixed z-50 max-w-xs p-4 bg-red-900/90 backdrop-blur-sm
            border border-red-700 rounded-lg shadow-lg
            ${positionClasses[position]}
          `}
        >
          <div className="flex items-start">
            <div className="flex-1">
              <p className="text-red-100 text-sm">{message}</p>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="text-red-300 hover:text-white ml-2 focus:outline-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ValidationErrorProps {
  message: string;
  isVisible: boolean;
  fieldName?: string;
}

export function ValidationError({
  message,
  isVisible,
  fieldName
}: ValidationErrorProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: 1,
            height: 'auto',
            x: [0, -3, 3, -3, 3, 0], // Subtle shake
          }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, times: [0, 0.2, 0.4, 0.6, 0.8, 1] }}
          role="alert"
          aria-live="polite"
          aria-atomic="true"
          className="mt-1 text-red-500 text-sm flex items-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 mr-1 flex-shrink-0"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          <span>{fieldName ? `${fieldName}: ${message}` : message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
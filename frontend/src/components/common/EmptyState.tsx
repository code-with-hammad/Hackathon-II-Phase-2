import React from 'react';
import { motion } from 'framer-motion';
import { PlusIcon } from '../icons/PlusIcon';

interface EmptyStateProps {
  title: string;
  subtitle?: string;
  illustration?: React.ReactNode;
  actionText?: string;
  onActionClick?: () => void;
  showAction?: boolean;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  subtitle,
  illustration,
  actionText = 'Get Started',
  onActionClick,
  showAction = true,
  className = ''
}) => {
  return (
    <motion.div
      className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="mb-6">
        {illustration || (
          <motion.div
            className="relative w-24 h-24 mx-auto"
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <div className="absolute inset-0 bg-[var(--color-neon-primary)] rounded-full opacity-20 blur-xl"></div>
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="w-16 h-16 border-2 border-dashed border-[var(--color-neon-primary)] rounded-full flex items-center justify-center">
                <span className="text-2xl">📝</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <motion.h3
        className="text-2xl font-bold text-[var(--color-light-text)] dark:text-[var(--color-light-text)] mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {title}
      </motion.h3>

      {subtitle && (
        <motion.p
          className="text-[var(--color-light-text)]/70 dark:text-[var(--color-light-text)]/70 mb-6 max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {subtitle}
        </motion.p>
      )}

      {showAction && actionText && (
        <motion.button
          className="mt-4 px-6 py-3 bg-[var(--color-neon-primary)] text-[var(--color-light-text)] rounded-lg hover:bg-[#0c8bc9] transition-all duration-200 shadow-[0_0_20px_rgba(14,165,233,0.5)] hover:shadow-[0_0_30px_rgba(14,165,233,0.7)] flex items-center gap-2"
          onClick={onActionClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <PlusIcon size="sm" />
          {actionText}
        </motion.button>
      )}
    </motion.div>
  );
};
import React from 'react';
import { motion } from 'framer-motion';

interface SuccessStateProps {
  title: string;
  message: string;
  className?: string;
}

export const SuccessState: React.FC<SuccessStateProps> = ({
  title,
  message,
  className = ''
}) => {
  return (
    <motion.div
      className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <motion.div
        className="relative w-24 h-24 mx-auto mb-6"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 20,
          delay: 0.1
        }}
      >
        <div className="absolute inset-0 bg-green-500 rounded-full opacity-20 blur-xl"></div>
        <div className="relative w-full h-full flex items-center justify-center">
          <motion.svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.path
              d="M5 13L9 17L19 7"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
                delay: 0.3
              }}
            />
          </motion.svg>
        </div>
      </motion.div>

      <motion.h3
        className="text-2xl font-bold text-green-500 dark:text-green-400 mb-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {title}
      </motion.h3>

      <motion.p
        className="text-[var(--color-light-text)]/70 dark:text-[var(--color-light-text)]/70 mb-6 max-w-md"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        {message}
      </motion.p>
    </motion.div>
  );
};
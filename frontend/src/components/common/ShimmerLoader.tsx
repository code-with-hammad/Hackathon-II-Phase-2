import React from 'react';
import { motion } from 'framer-motion';

interface ShimmerLoaderProps {
  className?: string;
  width?: string;
  height?: string;
  variant?: 'rectangle' | 'circle';
}

export const ShimmerLoader: React.FC<ShimmerLoaderProps> = ({
  className = '',
  width = '100%',
  height = '20px',
  variant = 'rectangle'
}) => {
  return (
    <motion.div
      className={`bg-[var(--color-dark-surface)] dark:bg-[var(--color-dark-card)] rounded-md overflow-hidden ${className}`}
      style={{ width, height }}
      initial={{ opacity: 0.6 }}
      animate={{ opacity: 1 }}
      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeOut",
          delay: 0.3
        }}
      />
    </motion.div>
  );
};
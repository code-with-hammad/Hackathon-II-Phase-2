import React from 'react';
import { NeonButton } from '@/components/common/NeonButton';
import { motion } from 'framer-motion';

interface MobileNavToggleProps {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
}

export function MobileNavToggle({ isOpen, onClick, className }: MobileNavToggleProps) {
  return (
    <NeonButton
      variant="ghost"
      size="md"
      onClick={onClick}
      className={className}
      aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
    >
      <motion.div
        animate={{
          rotate: isOpen ? 90 : 0,
          scale: isOpen ? 1.1 : 1,
        }}
        transition={{ duration: 0.2 }}
        className="flex flex-col items-center justify-center w-6 h-6"
      >
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 6 : 0 }}
          className="block w-6 h-0.5 bg-current mb-1 rounded-full"
        />
        <motion.span
          animate={{ width: isOpen ? 0 : 24 }}
          className="block w-6 h-0.5 bg-current rounded-full"
        />
        <motion.span
          animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -6 : 0 }}
          className="block w-6 h-0.5 bg-current mt-1 rounded-full"
        />
      </motion.div>
    </NeonButton>
  );
}
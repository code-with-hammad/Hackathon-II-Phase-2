import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from './Icon';

interface AnimatedCheckIconProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  completed?: boolean;
  strokeWidth?: number;
}

export const AnimatedCheckIcon: React.FC<AnimatedCheckIconProps> = ({
  className = '',
  size = 'md',
  completed = false,
  strokeWidth = 2
}) => {
  // SVG path for the checkmark
  const checkPath = "M5 13l4 4L19 7";

  return (
    <Icon
      size={size}
      className={`stroke-current ${className}`}
      animated={false}
      viewBox="0 0 24 24"
    >
      {/* Circle outline */}
      <motion.circle
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        initial={false}
        animate={{
          strokeOpacity: completed ? 1 : 0.7,
          strokeWidth: completed ? strokeWidth + 0.5 : strokeWidth,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />

      {/* Animated checkmark */}
      <AnimatePresence>
        {completed && (
          <motion.path
            d={checkPath}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
            stroke="currentColor"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            exit={{ pathLength: 0, opacity: 0 }}
            transition={{
              pathLength: { duration: 0.4, ease: "easeInOut" },
              opacity: { duration: 0.2, ease: "easeInOut" },
              delay: 0.1
            }}
          />
        )}
      </AnimatePresence>
    </Icon>
  );
};
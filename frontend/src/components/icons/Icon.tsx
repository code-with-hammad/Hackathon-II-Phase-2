import React, { SVGProps } from 'react';
import { motion } from 'framer-motion';

interface IconProps extends SVGProps<SVGSVGElement> {
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  animated?: boolean;
  themeAdaptive?: boolean;
}

export const Icon: React.FC<IconProps> = ({
  children,
  size = 'md',
  className = '',
  animated = false,
  themeAdaptive = true,
  ...props
}) => {
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
  };

  const baseClasses = `
    ${sizeClasses[size]}
    ${themeAdaptive ? 'text-current' : ''}
    ${className}
  `;

  if (animated) {
    return (
      <motion.svg
        {...props}
        className={baseClasses}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        {children}
      </motion.svg>
    );
  }

  return (
    <svg
      {...props}
      className={baseClasses}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      {children}
    </svg>
  );
};
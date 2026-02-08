import React from 'react';
import { Icon } from './Icon';

interface PlusIconProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
}

export const PlusIcon: React.FC<PlusIconProps> = ({
  className = '',
  size = 'md',
  animated = false
}) => {
  return (
    <Icon
      size={size}
      className={`stroke-current ${className}`}
      animated={animated}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
      />
    </Icon>
  );
};
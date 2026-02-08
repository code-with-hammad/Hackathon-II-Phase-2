import React from 'react';
import { Icon } from './Icon';

interface CheckIconProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  completed?: boolean;
}

export const CheckIcon: React.FC<CheckIconProps> = ({
  className = '',
  size = 'md',
  animated = false,
  completed = false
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
        d={completed ? "M5 13l4 4L19 7" : "M5 13l4 4L19 7"}
      />
    </Icon>
  );
};
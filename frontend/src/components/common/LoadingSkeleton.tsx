'use client';

import clsx from 'clsx';

interface LoadingSkeletonProps {
  className?: string;
  variant?: 'card' | 'text' | 'avatar' | 'button' | 'input';
}

export function LoadingSkeleton({
  className,
  variant = 'card'
}: LoadingSkeletonProps) {
  const baseClasses = clsx(
    'animate-pulse rounded',
    {
      // Card variant - for task cards, panels, etc.
      'bg-bg-overlay/50': variant === 'card',

      // Text variant - for text lines
      'bg-bg-overlay/30 h-4 rounded': variant === 'text',

      // Avatar variant - for profile pictures
      'bg-bg-overlay/50 h-10 w-10 rounded-full': variant === 'avatar',

      // Button variant - for buttons
      'bg-bg-overlay/50 h-10 rounded-lg': variant === 'button',

      // Input variant - for form inputs
      'bg-bg-overlay/30 h-10 rounded-lg': variant === 'input',
    },
    className
  );

  return (
    <div
      className={baseClasses}
      role="progressbar"
      aria-busy="true"
      aria-label="Loading content"
    >
      {/* Hidden content for accessibility */}
      <span className="sr-only">Loading...</span>
    </div>
  );
}

// Shimmer effect variant
interface ShimmerEffectProps {
  className?: string;
}

export function ShimmerEffect({ className }: ShimmerEffectProps) {
  return (
    <div className={className}>
      <div className="relative overflow-hidden rounded">
        <div className="h-full w-full bg-bg-overlay/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
      </div>
    </div>
  );
}
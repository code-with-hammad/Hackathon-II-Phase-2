'use client';

interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  overlay?: boolean;
  label?: string;
}

export function Spinner({ size = 'medium', overlay = false, label }: SpinnerProps) {
  const sizeClasses = {
    small: 'h-4 w-4 border-2',
    medium: 'h-8 w-8 border-4',
    large: 'h-12 w-12 border-4',
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`${sizeClasses[size]} border-blue-500 border-t-transparent rounded-full animate-spin`}
        role="status"
        aria-label="Loading"
      />
      {label && <p className="text-sm text-gray-600">{label}</p>}
    </div>
  );

  if (overlay) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
        {spinner}
      </div>
    );
  }

  return spinner;
}

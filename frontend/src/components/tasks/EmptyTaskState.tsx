'use client';

import { Button } from '@/components/common/Button';

interface EmptyTaskStateProps {
  onCreateTask?: () => void;
}

export function EmptyTaskState({ onCreateTask }: EmptyTaskStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 card-glass rounded-xl">
      <svg
        className="h-16 w-16 text-text-secondary mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>

      <h3 className="text-lg font-semibold text-text-primary mb-2">No tasks yet</h3>
      <p className="text-text-secondary text-center mb-6 max-w-sm">
        Create your first task to get started managing your work efficiently.
      </p>

      {onCreateTask && (
        <Button onClick={onCreateTask} variant="primary">
          Create Your First Task
        </Button>
      )}
    </div>
  );
}

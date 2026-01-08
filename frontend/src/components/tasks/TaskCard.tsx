'use client';

import { Task } from '@/types';
import { Button } from '@/components/common/Button';

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
  onToggleComplete?: (taskId: string, completed: boolean) => void;
  isTogglingComplete?: boolean;
  isDeletingTaskId?: string;
}

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onToggleComplete,
  isTogglingComplete = false,
  isDeletingTaskId = '',
}: TaskCardProps) {
  const isDeleting = isDeletingTaskId === task.id;

  return (
    <div className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete?.(task.id, !task.completed)}
          disabled={isTogglingComplete}
          className="mt-1 w-5 h-5 rounded border-gray-300 cursor-pointer accent-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />

        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-semibold break-words ${
              task.completed ? 'line-through text-gray-400' : 'text-gray-900'
            }`}
          >
            {task.title}
          </h3>

          {task.description && (
            <p className={`mt-1 break-words ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
              {task.description}
            </p>
          )}

          <p className="text-sm text-gray-400 mt-2">
            Created: {new Date(task.created_at).toLocaleDateString()}
          </p>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <Button
            variant="secondary"
            onClick={() => onEdit?.(task)}
            className="px-3 py-1 text-sm"
            disabled={isTogglingComplete || isDeleting}
          >
            Edit
          </Button>

          <Button
            variant="danger"
            onClick={() => onDelete?.(task.id)}
            loading={isDeleting}
            className="px-3 py-1 text-sm"
            disabled={isTogglingComplete}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}

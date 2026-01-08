'use client';

import { Task } from '@/types';
import { TaskCard } from './TaskCard';
import { Button } from '@/components/common/Button';

interface TaskListProps {
  tasks: Task[];
  onNewTask?: () => void;
  onEdit?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
  onToggleComplete?: (taskId: string, completed: boolean) => void;
  isTogglingComplete?: boolean;
  isDeletingTaskId?: string;
  isLoading?: boolean;
}

export function TaskList({
  tasks,
  onNewTask,
  onEdit,
  onDelete,
  onToggleComplete,
  isTogglingComplete = false,
  isDeletingTaskId = '',
  isLoading = false,
}: TaskListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
        {onNewTask && (
          <Button onClick={onNewTask} className="flex items-center gap-2">
            + New Task
          </Button>
        )}
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 mb-4">No tasks yet. Create your first task!</p>
          {onNewTask && (
            <Button onClick={onNewTask} variant="primary">
              Create Task
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleComplete={onToggleComplete}
              isTogglingComplete={isTogglingComplete}
              isDeletingTaskId={isDeletingTaskId}
            />
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import { Task } from '@/types';
import { TaskListView } from './TaskListView';
import { NeonButton } from '@/components/common/NeonButton';
import { GlassContainer } from '@/components/common/GlassContainer';
import { motion } from 'framer-motion';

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
        <div className="animate-spin h-4 w-4 border-2 border-[var(--color-neon-primary)] border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <GlassContainer variant="panel" className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold bg-gradient-neon bg-clip-text text-transparent">My Tasks</h1>
          {onNewTask && (
            <NeonButton onClick={onNewTask} variant="primary">
              + New Task
            </NeonButton>
          )}
        </div>

        {tasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[var(--color-light-text)]/70 mb-4">No tasks yet. Create your first task!</p>
            {onNewTask && (
              <NeonButton onClick={onNewTask} variant="primary">
                Create Task
              </NeonButton>
            )}
          </div>
        ) : (
          <TaskListView
            tasks={tasks}
            onTaskToggle={onToggleComplete ? (id) => onToggleComplete(id, !tasks.find(t => t.id === id)?.completed) : undefined}
            onTaskClick={onEdit ? (id) => onEdit(tasks.find(t => t.id === id)!) : undefined}
            onTaskDelete={onDelete}
            loading={false}
            emptyState={
              <div className="text-center py-12">
                <p className="text-[var(--color-light-text)]/70">No tasks found</p>
              </div>
            }
          />
        )}
      </GlassContainer>
    </motion.div>
  );
}

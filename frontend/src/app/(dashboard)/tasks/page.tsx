'use client';

import { useEffect, useState } from 'react';
import { useTasks } from '@/lib/hooks/useTasks';
import { useToast } from '@/components/common/Toast';
import { TaskList } from '@/components/tasks/TaskList';
import { TaskForm } from '@/components/tasks/TaskForm';
import { TaskDeleteConfirm } from '@/components/tasks/TaskDeleteConfirm';
import { GlassContainer } from '@/components/common/GlassContainer';
import { NeonButton } from '@/components/common/NeonButton';
import { motion } from 'framer-motion';
import { Task } from '@/types';
import type { TaskFormData } from '@/lib/validation';

export default function TasksPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const {
    tasks,
    isLoading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleComplete,
    isSaving,
  } = useTasks();
  const toastContext = useToast();
  const { addToast } = toastContext;

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [togglingTaskId, setTogglingTaskId] = useState<string | undefined>();
  const [deletingTaskId, setDeletingTaskId] = useState<string | undefined>();

  useEffect(() => {
    const userStr = typeof window !== 'undefined' ? localStorage.getItem('auth_user') : null;
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        setUserId(user.id);
        fetchTasks(user.id);
      } catch (e) {
        console.error('Failed to parse user from localStorage', e);
      }
    }
  }, [fetchTasks]);

  const handleCreateTask = async (data: TaskFormData) => {
    if (!userId) return;

    setFormError(null);
    try {
      await createTask(userId, data);
      setIsCreateModalOpen(false);
      addToast('Task created successfully!', 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create task';
      setFormError(message);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setFormError(null);
  };

  const handleSaveEdit = async (data: TaskFormData) => {
    if (!userId || !editingTask) return;

    setFormError(null);
    try {
      await updateTask(userId, editingTask.id, data);
      setEditingTask(null);
      addToast('Task updated successfully!', 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update task';
      setFormError(message);
    }
  };

  const handleDeleteClick = (task: Task) => {
    setDeletingTask(task);
  };

  const handleConfirmDelete = async () => {
    if (!userId || !deletingTask) return;

    setDeletingTaskId(deletingTask.id);
    try {
      await deleteTask(userId, deletingTask.id);
      setDeletingTask(null);
      addToast('Task deleted successfully!', 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete task';
      addToast(message, 'error');
    } finally {
      setDeletingTaskId(undefined);
    }
  };

  const handleToggleComplete = async (taskId: string, completed: boolean) => {
    if (!userId) return;

    setTogglingTaskId(taskId);
    try {
      await toggleComplete(userId, taskId, completed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update task';
      addToast(message, 'error');
    } finally {
      setTogglingTaskId(undefined);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {error && (
        <GlassContainer className="p-4 bg-[#ef4444]/10 border border-[#ef4444] text-[#ef4444] rounded-lg">
          <div className="flex items-center justify-between">
            <span>{error}</span>
            <NeonButton
              variant="ghost"
              size="sm"
              onClick={() => fetchTasks(userId!)}
            >
              Retry
            </NeonButton>
          </div>
        </GlassContainer>
      )}

      <TaskList
        tasks={tasks}
        onNewTask={() => setIsCreateModalOpen(true)}
        onEdit={handleEditTask}
        onDelete={(taskId: string) => {
          const task = tasks.find(t => t.id === taskId);
          if (task) {
            handleDeleteClick(task);
          }
        }}
        onToggleComplete={handleToggleComplete}
        isTogglingComplete={!!togglingTaskId}
        isDeletingTaskId={deletingTaskId}
        isLoading={isLoading}
      />

      {/* Create Task Modal Overlay */}
      {isCreateModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => {
            setIsCreateModalOpen(false);
            setFormError(null);
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassContainer variant="dialog" className="p-6">
              <h2 className="text-xl font-bold text-[var(--color-light-text)] mb-4">Create New Task</h2>
              <TaskForm
                mode="create"
                onSubmit={handleCreateTask}
                onCancel={() => {
                  setIsCreateModalOpen(false);
                  setFormError(null);
                }}
                isSubmitting={isSaving}
                error={formError}
              />
            </GlassContainer>
          </motion.div>
        </motion.div>
      )}

      {/* Edit Task Modal Overlay */}
      {editingTask && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => {
            setEditingTask(null);
            setFormError(null);
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassContainer variant="dialog" className="p-6">
              <h2 className="text-xl font-bold text-text-primary mb-4">Edit Task</h2>
              <TaskForm
                mode="edit"
                task={editingTask}
                onSubmit={handleSaveEdit}
                onCancel={() => {
                  setEditingTask(null);
                  setFormError(null);
                }}
                isSubmitting={isSaving}
                error={formError}
              />
            </GlassContainer>
          </motion.div>
        </motion.div>
      )}

      {/* Delete Confirmation Modal */}
      <TaskDeleteConfirm
        isOpen={!!deletingTask}
        taskTitle={deletingTask?.title || ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingTask(null)}
        isDeleting={!!deletingTaskId}
      />
    </motion.div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useTasks } from '@/lib/hooks/useTasks';
import { useToast } from '@/components/common/Toast';
import { TaskList } from '@/components/tasks/TaskList';
import { TaskForm } from '@/components/tasks/TaskForm';
import { TaskDeleteConfirm } from '@/components/tasks/TaskDeleteConfirm';
import { Modal } from '@/components/common/Modal';
import { ErrorAlert } from '@/components/common/ErrorAlert';
import { Task } from '@/types';
import type { TaskFormData } from '@/lib/validation';

export default function TasksPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const { tasks, isLoading, error, fetchTasks, createTask, updateTask, deleteTask, toggleComplete, isSaving } = useTasks();
  const { addToast } = useToast();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [togglingTaskId, setTogglingTaskId] = useState<string | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);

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
      setDeletingTaskId(null);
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
      setTogglingTaskId(null);
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <ErrorAlert
          message={error}
          onDismiss={() => fetchTasks(userId!)}
        />
      )}

      <TaskList
        tasks={tasks}
        onNewTask={() => setIsCreateModalOpen(true)}
        onEdit={handleEditTask}
        onDelete={handleDeleteClick}
        onToggleComplete={handleToggleComplete}
        isTogglingComplete={!!togglingTaskId}
        isDeletingTaskId={deletingTaskId}
        isLoading={isLoading}
      />

      {/* Create Task Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        title="Create New Task"
        onClose={() => {
          setIsCreateModalOpen(false);
          setFormError(null);
        }}
        closeOnEscape={!isSaving}
        closeOnBackdrop={!isSaving}
      >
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
      </Modal>

      {/* Edit Task Modal */}
      {editingTask && (
        <Modal
          isOpen={!!editingTask}
          title="Edit Task"
          onClose={() => {
            setEditingTask(null);
            setFormError(null);
          }}
          closeOnEscape={!isSaving}
          closeOnBackdrop={!isSaving}
        >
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
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      <TaskDeleteConfirm
        isOpen={!!deletingTask}
        taskTitle={deletingTask?.title || ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingTask(null)}
        isDeleting={!!deletingTaskId}
      />
    </div>
  );
}

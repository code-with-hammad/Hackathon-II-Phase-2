import { useState, useCallback } from 'react';
import { taskApi } from '@/lib/api';
import { Task, TaskFormData } from '@/types';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchTasks = useCallback(async (userId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // Convert string userId to number for API call
      const numericUserId = Number(userId);
      const response = await taskApi.getTasks(numericUserId);

      // Remove user_id from each task (frontend doesn't need it) and ensure id is string
      const mappedTasks = response.data.map((task: any) => ({
        id: String(task.id),  // Ensure ID is string for frontend consistency
        title: task.title,
        description: task.description,
        completed: task.completed,
        created_at: task.created_at,
        updated_at: task.updated_at,
      }));

      setTasks(mappedTasks);
    } catch (err: any) {
      const errorMessage = 'Failed to load tasks';
      setError(errorMessage);
      console.error(errorMessage, err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createTask = useCallback(async (userId: string, data: TaskFormData) => {
    setIsSaving(true);
    setError(null);

    try {
      // Convert string userId to number for API call
      const numericUserId = Number(userId);
      const response = await taskApi.createTask(numericUserId, {
        title: data.title,
        description: data.description || '',
      });

      const newTask: Task = {
        id: String(response.data.id),  // Ensure ID is string for frontend consistency
        title: response.data.title,
        description: response.data.description,
        completed: response.data.completed,
        created_at: response.data.created_at,
        updated_at: response.data.updated_at,
      };

      setTasks((prev) => [newTask, ...prev]);
      return newTask;
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || 'Failed to create task';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateTask = useCallback(
    async (userId: string, taskId: string, data: TaskFormData) => {
      setIsSaving(true);
      setError(null);
      setEditingId(taskId);

      try {
        // Convert string userId and taskId to number for API call, with safety check
        const numericUserId = Number(userId);
        const numericTaskId = Number(taskId);

        // Check if conversion resulted in valid numbers
        if (isNaN(numericUserId) || isNaN(numericTaskId)) {
          throw new Error(`Invalid user ID or task ID: userId=${userId}, taskId=${taskId}`);
        }

        const response = await taskApi.updateTask(numericUserId, numericTaskId, {
          title: data.title,
          description: data.description || '',
        });

        const updatedTask: Task = {
          id: String(response.data.id),  // Ensure ID is string for frontend consistency
          title: response.data.title,
          description: response.data.description,
          completed: response.data.completed,
          created_at: response.data.created_at,
          updated_at: response.data.updated_at,
        };

        setTasks((prev) =>
          prev.map((t) => (t.id === taskId ? updatedTask : t))
        );
        return updatedTask;
      } catch (err: any) {
        const errorMessage = err.response?.data?.error || 'Failed to update task';
        setError(errorMessage);
        throw new Error(errorMessage);
      } finally {
        setIsSaving(false);
        setEditingId(null);
      }
    },
    []
  );

  const deleteTask = useCallback(async (userId: string, taskId: string) => {
    setIsSaving(true);
    setError(null);
    setEditingId(taskId);

    try {
      // Convert string userId and taskId to number for API call, with safety check
      const numericUserId = Number(userId);
      const numericTaskId = Number(taskId);

      // Check if conversion resulted in valid numbers
      if (isNaN(numericUserId) || isNaN(numericTaskId)) {
        throw new Error(`Invalid user ID or task ID: userId=${userId}, taskId=${taskId}`);
      }

      await taskApi.deleteTask(numericUserId, numericTaskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || 'Failed to delete task';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsSaving(false);
      setEditingId(null);
    }
  }, []);

  const toggleComplete = useCallback(
    async (userId: string, taskId: string, completed: boolean) => {
      // Optimistic update
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, completed } : t))
      );

      try {
        // Convert string userId and taskId to number for API call, with safety check
        const numericUserId = Number(userId);
        const numericTaskId = Number(taskId);

        // Check if conversion resulted in valid numbers
        if (isNaN(numericUserId) || isNaN(numericTaskId)) {
          throw new Error(`Invalid user ID or task ID: userId=${userId}, taskId=${taskId}`);
        }

        await taskApi.toggleComplete(numericUserId, numericTaskId, completed);
      } catch (err: any) {
        // Revert optimistic update
        setTasks((prev) =>
          prev.map((t) =>
            t.id === taskId ? { ...t, completed: !completed } : t
          )
        );

        const errorMessage = err.response?.data?.error || 'Failed to update task';
        setError(errorMessage);
        throw new Error(errorMessage);
      }
    },
    []
  );

  return {
    tasks,
    isLoading,
    isSaving,
    error,
    editingId,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleComplete,
  };
};

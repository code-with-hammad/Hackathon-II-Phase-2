'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskSchema, type TaskFormData } from '@/lib/validation';
import { Task } from '@/types';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

interface TaskFormProps {
  mode: 'create' | 'edit';
  task?: Task;
  onSubmit: (data: TaskFormData) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
  error?: string;
}

export function TaskForm({
  mode,
  task,
  onSubmit,
  onCancel,
  isSubmitting = false,
  error,
}: TaskFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task?.title || '',
      description: task?.description || '',
    },
  });

  const handleFormSubmit = async (data: TaskFormData) => {
    await onSubmit(data);
  };

  const isEdit = mode === 'edit';
  const submitLabel = isEdit ? (isSubmitting ? 'Saving...' : 'Save Changes') : isSubmitting ? 'Creating...' : 'Create Task';

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Task Title
        </label>
        <Input
          id="title"
          type="text"
          placeholder="Enter task title"
          error={errors.title?.message}
          {...register('title')}
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          rows={4}
          placeholder="Enter task description (optional)"
          className={`
            w-full px-3 py-2 border rounded-lg
            bg-white text-gray-900 placeholder-gray-400
            border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500
            transition-colors duration-200
            disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
            ${errors.description?.message ? 'border-red-500' : ''}
          `}
          {...register('description')}
          disabled={isSubmitting}
        />
        {errors.description && (
          <p className="text-sm text-red-600 mt-1">{errors.description.message}</p>
        )}
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

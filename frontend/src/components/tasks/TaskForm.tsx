'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskSchema, type TaskFormData } from '@/lib/validation';
import { Task } from '@/types';
import { NeonButton } from '@/components/common/NeonButton';
import { NeonInput } from '@/components/common/NeonInput';
import { GlassContainer } from '@/components/common/GlassContainer';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface TaskFormProps {
  mode: 'create' | 'edit';
  task?: Task;
  onSubmit: (data: TaskFormData) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
  error?: string;
  className?: string;
}

export function TaskForm({
  mode,
  task,
  onSubmit,
  onCancel,
  isSubmitting = false,
  error,
  className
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className={clsx(className)}
    >
      <GlassContainer variant="panel" className="p-6">
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          {error && (
            <div className="p-3 bg-[#ef4444]/10 border border-[#ef4444] text-[#ef4444] rounded-lg">
              {error}
            </div>
          )}

          <div>
            <NeonInput
              label="Task Title"
              placeholder="Enter task title"
              error={errors.title?.message}
              fullWidth
              {...register('title')}
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-[var(--color-light-text)] mb-2">
              Description
            </label>
            <textarea
              id="description"
              rows={4}
              placeholder="Enter task description (optional)"
              className={`
                w-full px-3 py-2 bg-[var(--color-dark-card)] text-[var(--color-light-text)] border border-[var(--color-border)] rounded-lg
                focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-primary)] focus:border-[var(--color-neon-primary)]
                transition-all duration-200 resize-vertical
                ${errors.description?.message ? 'border-[#ef4444]' : ''}
              `}
              {...register('description')}
              disabled={isSubmitting}
            />
            {errors.description && (
              <p className="text-xs text-[#ef4444] mt-1">{errors.description.message}</p>
            )}
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <NeonButton
              type="button"
              variant="secondary"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </NeonButton>
            <NeonButton
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              disabled={isSubmitting}
            >
              {submitLabel}
            </NeonButton>
          </div>
        </form>
      </GlassContainer>
    </motion.div>
  );
}

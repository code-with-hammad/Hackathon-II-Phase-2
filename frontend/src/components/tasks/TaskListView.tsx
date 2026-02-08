'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedTaskCard } from './AnimatedTaskCard';
import { GlassContainer } from '../common/GlassContainer';
import { NeonButton } from '../common/NeonButton';
import clsx from 'clsx';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  priority?: 'low' | 'medium' | 'high';
}

interface TaskListViewProps {
  tasks: Task[];
  onTaskToggle?: (id: string) => void;
  onTaskClick?: (id: string) => void;
  onTaskDelete?: (id: string) => void;
  onViewChange?: (view: 'grid' | 'list') => void;
  loading?: boolean;
  emptyState?: React.ReactNode;
  className?: string;
}

export function TaskListView({
  tasks,
  onTaskToggle,
  onTaskClick,
  onTaskDelete,
  onViewChange,
  loading = false,
  emptyState,
  className
}: TaskListViewProps) {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const handleViewChange = (newView: 'grid' | 'list') => {
    setView(newView);
    if (onViewChange) {
      onViewChange(newView);
    }
  };

  const handleToggleComplete = (id: string) => {
    if (onTaskToggle) {
      onTaskToggle(id);
    }
  };

  const handleTaskClick = (id: string) => {
    if (onTaskClick) {
      onTaskClick(id);
    }
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className={clsx('space-y-4', className)}>
        {[...Array(3)].map((_, idx) => (
          <GlassContainer key={idx} className="p-5">
            <div className="animate-pulse flex space-x-4">
              <div className="rounded-full bg-[var(--color-dark-card)] h-6 w-6"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-[var(--color-dark-card)] rounded w-3/4"></div>
                <div className="h-3 bg-[var(--color-dark-card)] rounded w-1/2"></div>
                <div className="h-3 bg-[var(--color-dark-card)] rounded w-2/3"></div>
              </div>
            </div>
          </GlassContainer>
        ))}
      </div>
    );
  }

  // Empty state
  if (tasks.length === 0) {
    return emptyState || (
      <GlassContainer className="p-12 text-center">
        <div className="text-[var(--color-light-text)]/70">No tasks found</div>
      </GlassContainer>
    );
  }

  return (
    <div className={clsx('space-y-6', className)}>
      {/* Controls */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-[var(--color-light-text)]">Tasks</h2>

        <div className="flex space-x-2">
          <NeonButton
            variant={view === 'grid' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => handleViewChange('grid')}
          >
            Grid
          </NeonButton>
          <NeonButton
            variant={view === 'list' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => handleViewChange('list')}
          >
            List
          </NeonButton>
        </div>
      </div>

      {/* Task List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {view === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {tasks.map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <AnimatedTaskCard
                      task={task}
                      onToggleComplete={handleToggleComplete}
                      onClick={handleTaskClick}
                      onDelete={onTaskDelete}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {tasks.map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                  >
                    <AnimatedTaskCard
                      task={task}
                      onToggleComplete={handleToggleComplete}
                      onClick={handleTaskClick}
                      onDelete={onTaskDelete}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
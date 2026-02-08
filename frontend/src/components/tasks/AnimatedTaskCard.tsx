'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassContainer } from '../common/GlassContainer';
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

interface AnimatedTaskCardProps {
  task: Task;
  onToggleComplete?: (id: string) => void;
  onClick?: (id: string) => void;
  onDelete?: (id: string) => void;
  className?: string;
}

export function AnimatedTaskCard({
  task,
  onToggleComplete,
  onClick,
  onDelete,
  className
}: AnimatedTaskCardProps) {
  const handleClick = () => {
    if (onClick) onClick(task.id);
  };

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleComplete) onToggleComplete(task.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete) onDelete(task.id);
  };

  // Priority badge styling
  const priorityClass = clsx('px-2 py-1 rounded-full text-xs font-semibold uppercase tracking-wide', {
    'bg-status-success/20 text-status-success border border-status-success/30': task.priority === 'low',
    'bg-status-warning/20 text-status-warning border border-status-warning/30': task.priority === 'medium',
    'bg-status-error/20 text-status-error border border-status-error/30': task.priority === 'high',
    'bg-border-DEFAULT/20 text-text-secondary border border-border-DEFAULT/30': !task.priority,
  });

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: 'easeOut'
      }
    },
    hover: {
      y: -5,
      boxShadow: '0 10px 25px -5px rgba(0, 242, 254, 0.1), 0 10px 10px -5px rgba(0, 242, 254, 0.04)',
      transition: {
        duration: 0.2,
        ease: 'easeInOut'
      }
    },
    tap: {
      scale: 0.98,
      transition: {
        duration: 0.1
      }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      whileTap="tap"
      onClick={handleClick}
      className={clsx(
        'cursor-pointer transition-all duration-300',
        className
      )}
    >
      <GlassContainer
        variant="card"
        className={clsx(
          'relative overflow-hidden',
          {
            'border-brand-primary/30 shadow-glass-strong': !task.completed,
            'border-border-muted/20 opacity-70': task.completed,
          }
        )}
      >
        {/* Neon glow effect for active tasks */}
        {!task.completed && (
          <div className="absolute inset-0 rounded-xl pointer-events-none opacity-30">
            <div className="w-full h-full bg-gradient-neon blur-xl opacity-20"></div>
          </div>
        )}

        <div className="relative z-10 p-5">
          {/* Task header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <button
                onClick={handleToggle}
                className={clsx(
                  'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200',
                  {
                    'border-brand-primary bg-brand-primary text-white': task.completed,
                    'border-border-DEFAULT hover:border-brand-primary': !task.completed,
                  }
                )}
              >
                {task.completed && (
                  <motion.svg
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: 'easeInOut',
                      type: 'spring',
                      stiffness: 300,
                      damping: 20
                    }}
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.3, ease: 'easeInOut', delay: 0.1 }}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </motion.svg>
                )}
              </button>

              <div className="min-w-0">
                <h3 className={clsx(
                  'font-semibold text-text-primary truncate',
                  {
                    'line-through text-text-disabled': task.completed,
                  }
                )}>
                  {task.title}
                </h3>

                {task.priority && (
                  <span className={`${priorityClass} mt-1 inline-block`}>
                    {task.priority}
                  </span>
                )}
              </div>
            </div>

            <div className="flex-shrink-0 ml-2 flex space-x-2">
              <button
                onClick={handleDelete}
                className="text-status-error hover:text-status-error/80 transition-colors p-1 rounded-full hover:bg-status-error/10"
                aria-label="Delete task"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Task description */}
          {task.description && (
            <p className={clsx(
              'text-sm text-text-secondary mb-3 line-clamp-2',
              {
                'line-through text-text-disabled': task.completed,
              }
            )}>
              {task.description}
            </p>
          )}

          {/* Task footer */}
          <div className="flex items-center justify-between text-xs text-text-disabled">
            <span>{new Date(task.createdAt).toLocaleDateString()}</span>
            <span className={clsx(
              'px-2 py-1 rounded-full',
              {
                'bg-status-success/10 text-status-success': task.completed,
                'bg-status-info/10 text-status-info': !task.completed,
              }
            )}>
              {task.completed ? 'Completed' : 'Pending'}
            </span>
          </div>
        </div>
      </GlassContainer>
    </motion.div>
  );
}
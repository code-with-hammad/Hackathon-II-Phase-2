'use client';

import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import type { ReactElement } from 'react';

type AnimatedWrapperProps = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  staggerChildren?: boolean;
  animateOnce?: boolean;
} & HTMLMotionProps<'div'>;

/**
 * A wrapper component that provides consistent animations using Framer Motion
 * Can be used to animate page transitions, form elements, or any UI component
 */
export function AnimatedWrapper({
  children,
  delay = 0,
  duration = 0.5,
  staggerChildren = false,
  animateOnce = true,
  ...props
}: AnimatedWrapperProps): ReactElement {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        delay,
        staggerChildren: staggerChildren ? 0.1 : undefined,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={staggerChildren ? variants : undefined}
      {...(staggerChildren ? {} : { animate: { opacity: 1, y: 0, transition: { duration, delay } } })}
      {...props}
    >
      {Array.isArray(children) && staggerChildren
        ? children.map((child, index) => (
            <motion.div
              key={index}
              variants={childVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ delay: delay + index * 0.1 }}
            >
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
}

type FadeInProps = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
} & HTMLMotionProps<'div'>;

/**
 * A simple fade-in animation wrapper
 */
export function FadeIn({ children, delay = 0, duration = 0.5, ...props }: FadeInProps): ReactElement {
  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={fadeInVariants}
      transition={{ duration, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type SlideInProps = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
} & HTMLMotionProps<'div'>;

/**
 * A slide-in animation wrapper with configurable direction
 */
export function SlideIn({
  children,
  delay = 0,
  duration = 0.5,
  direction = 'up',
  ...props
}: SlideInProps): ReactElement {
  const getSlideVariants = () => {
    switch (direction) {
      case 'left':
        return {
          hidden: { x: -50, opacity: 0 },
          visible: { x: 0, opacity: 1 },
        };
      case 'right':
        return {
          hidden: { x: 50, opacity: 0 },
          visible: { x: 0, opacity: 1 },
        };
      case 'up':
        return {
          hidden: { y: 50, opacity: 0 },
          visible: { y: 0, opacity: 1 },
        };
      case 'down':
        return {
          hidden: { y: -50, opacity: 0 },
          visible: { y: 0, opacity: 1 },
        };
      default:
        return {
          hidden: { y: 50, opacity: 0 },
          visible: { y: 0, opacity: 1 },
        };
    }
  };

  const slideVariants = getSlideVariants();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={slideVariants}
      transition={{ duration, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type ScaleInProps = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
} & HTMLMotionProps<'div'>;

/**
 * A scale-in animation wrapper
 */
export function ScaleIn({ children, delay = 0, duration = 0.5, ...props }: ScaleInProps): ReactElement {
  const scaleVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={scaleVariants}
      transition={{ duration, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
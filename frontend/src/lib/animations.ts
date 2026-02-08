/**
 * Animation utilities and presets for the Neon Dark SaaS theme
 * Provides consistent animation configurations across the application
 */

// Spring physics configurations for different animation types
export const springPresets = {
  // Gentle, slow animations for subtle UI elements
  gentle: {
    type: 'spring',
    stiffness: 100,
    damping: 20,
    mass: 1,
  },

  // Balanced animations for general UI elements
  balanced: {
    type: 'spring',
    stiffness: 150,
    damping: 20,
    mass: 1,
  },

  // Snappy animations for interactive elements
  snappy: {
    type: 'spring',
    stiffness: 200,
    damping: 15,
    mass: 1,
  },

  // Bouncy animations for playful elements
  bouncy: {
    type: 'spring',
    stiffness: 120,
    damping: 10,
    mass: 1,
  },

  // Stiff animations for precise movements
  stiff: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
    mass: 1,
  },
};

// Predefined variants for common animations
export const variants = {
  // Fade in/out variants
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },

  fadeOut: {
    initial: { opacity: 1 },
    animate: { opacity: 0 },
  },

  // Slide in/out variants
  slideInUp: {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 50, opacity: 0 },
  },

  slideInDown: {
    initial: { y: -50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -50, opacity: 0 },
  },

  slideInLeft: {
    initial: { x: -50, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
  },

  slideInRight: {
    initial: { x: 50, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 50, opacity: 0 },
  },

  // Scale in/out variants
  scaleIn: {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.8, opacity: 0 },
  },

  scaleOut: {
    initial: { scale: 1, opacity: 1 },
    animate: { scale: 0.8, opacity: 0 },
  },

  // Neon glow effect variants
  neonGlow: {
    initial: { filter: 'drop-shadow(0 0 0px rgba(0, 242, 254, 0))' },
    animate: { filter: 'drop-shadow(0 0 15px rgba(0, 242, 254, 0.5))' },
    exit: { filter: 'drop-shadow(0 0 0px rgba(0, 242, 254, 0))' },
  },

  neonGlowHover: {
    initial: { filter: 'drop-shadow(0 0 0px rgba(0, 242, 254, 0))' },
    animate: { filter: 'drop-shadow(0 0 20px rgba(0, 242, 254, 0.7))' },
    transition: { duration: 0.3 },
  },

  // Stagger children variants
  container: {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  },

  item: {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -20, opacity: 0 },
  },

  // Form element variants
  formElement: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 },
    transition: { duration: 0.3 },
  },

  // Error shake animation
  errorShake: {
    initial: { x: 0 },
    animate: {
      x: [-10, 10, -10, 10, 0],
      transition: { duration: 0.5 }
    },
  },
};

// Transition presets
export const transitions = {
  slow: { duration: 0.8 },
  medium: { duration: 0.5 },
  fast: { duration: 0.2 },
  instant: { duration: 0 },

  // Custom easing
  easeInOut: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  easeOut: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  easeIn: { duration: 0.5, ease: [0.55, 0.085, 0.68, 0.53] },
  sharp: { duration: 0.5, ease: [0.4, 0, 0.6, 1] },
};

// Animation utilities for form interactions
export const formAnimations = {
  inputFocus: {
    scale: 1.02,
    transition: { ...springPresets.snappy }
  },

  inputBlur: {
    scale: 1,
    transition: { ...springPresets.gentle }
  },

  buttonPress: {
    scale: 0.98,
    transition: { ...springPresets.stiff }
  },

  buttonRelease: {
    scale: 1,
    transition: { ...springPresets.snappy }
  },

  loadingPulse: {
    scale: [1, 1.05, 1],
    transition: {
      repeat: Infinity,
      duration: 1.5,
      ease: 'easeInOut'
    }
  }
};

// Utility function to create staggered animations
export function createStaggeredAnimation(
  count: number,
  delay: number = 0.05,
  totalDuration: number = 0.5
) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * delay,
        duration: totalDuration / count,
      },
    }),
  };
}

// Utility function to create neon glow effects
export function createNeonGlow(color: string, intensity: number = 0.5) {
  return {
    initial: { filter: `drop-shadow(0 0 0px rgba(${color}, 0))` },
    animate: { filter: `drop-shadow(0 0 15px rgba(${color}, ${intensity}))` },
    transition: { duration: 0.3 },
  };
}

// Common animation durations
export const durations = {
  ultraFast: 0.1,
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  ultraSlow: 0.8,
};

// Accessibility utility to respect reduced motion preferences - SC-012
export const motionSafe = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ? { animate: {} }
  : { animate: { transition: { duration: 0.3, ease: 'easeInOut' } } };

// Animation preset for interactive elements to provide feedback within 200ms - FR-054, SC-005
export const interactiveAnimation = {
  whileHover: { scale: 1.03 },
  whileTap: { scale: 0.98 },
  transition: {
    duration: 0.2, // Under 200ms for responsiveness
    ease: 'easeInOut'
  }
};

// Animation preset for 60fps performance - SC-011
export const performantAnimation = {
  transition: {
    duration: 0.3,
    ease: 'easeInOut'
  }
};

// Animation preset respecting reduced motion - SC-012
export const reducedMotionAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 0
        : 0.5
    }
  }
};

// Accessibility attributes for components
export const accessibilityProps = {
  role: 'button',
  tabIndex: 0,
  onKeyDown: (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      // Trigger click handler
    }
  }
};
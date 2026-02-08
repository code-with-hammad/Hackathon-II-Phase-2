/**
 * Shadow Definitions for Neon Dark SaaS Theme
 * Consistent shadow definitions for depth and elevation
 */

export const shadows = {
  // Standard shadows
  none: 'none',
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',

  // Professional glow shadows - Rich blue-teal glow
  neon: {
    DEFAULT: '0 0 15px rgba(14, 165, 233, 0.5)', // Sky blue glow
    sm: '0 0 10px rgba(14, 165, 233, 0.3)',     // Sky blue glow
    md: '0 0 20px rgba(14, 165, 233, 0.5)',     // Sky blue glow
    lg: '0 0 30px rgba(14, 165, 233, 0.7)',     // Sky blue glow
    xl: '0 0 40px rgba(14, 165, 233, 0.8)',     // Sky blue glow
    '2xl': '0 0 50px rgba(14, 165, 233, 0.85)', // Sky blue glow
  },

  // Secondary professional glow shadows - Rich violet glow
  neonSecondary: {
    DEFAULT: '0 0 15px rgba(139, 92, 246, 0.5)', // Violet glow
    sm: '0 0 10px rgba(139, 92, 246, 0.3)',     // Violet glow
    md: '0 0 20px rgba(139, 92, 246, 0.5)',     // Violet glow
    lg: '0 0 30px rgba(139, 92, 246, 0.7)',     // Violet glow
    xl: '0 0 40px rgba(139, 92, 246, 0.8)',     // Violet glow
    '2xl': '0 0 50px rgba(139, 92, 246, 0.85)', // Violet glow
  },

  // Accent professional glow shadows - Rich indigo glow
  neonAccent: {
    DEFAULT: '0 0 15px rgba(99, 102, 241, 0.5)', // Indigo glow
    sm: '0 0 10px rgba(99, 102, 241, 0.3)',     // Indigo glow
    md: '0 0 20px rgba(99, 102, 241, 0.5)',     // Indigo glow
    lg: '0 0 30px rgba(99, 102, 241, 0.7)',     // Indigo glow
    xl: '0 0 40px rgba(99, 102, 241, 0.8)',     // Indigo glow
    '2xl': '0 0 50px rgba(99, 102, 241, 0.85)', // Indigo glow
  },

  // Glassmorphism shadows - Rich, professional glass effects
  glass: {
    DEFAULT: '0 8px 32px 0 rgba(80, 80, 150, 0.4)', // Rich indigo-blue glass
    light: '0 4px 16px 0 rgba(80, 80, 150, 0.2)',  // Rich indigo-blue glass
    strong: '0 12px 48px 0 rgba(80, 80, 150, 0.5)', // Rich indigo-blue glass
    subtle: '0 2px 8px 0 rgba(80, 80, 150, 0.15)', // Rich indigo-blue glass
  },

  // Interactive shadows (hover, active states) - Professional rich colors
  interactive: {
    hover: '0 0 25px rgba(14, 165, 233, 0.7)',    // Sky blue glow
    active: '0 0 15px rgba(14, 165, 233, 0.8)',   // Sky blue glow
    focus: '0 0 0 3px rgba(14, 165, 233, 0.5)',   // Sky blue outline
    focusSecondary: '0 0 0 3px rgba(139, 92, 246, 0.5)', // Violet outline
    focusAccent: '0 0 0 3px rgba(99, 102, 241, 0.5)',   // Indigo outline
  },

  // Functional shadows (success, warning, error)
  functional: {
    success: '0 0 15px rgba(16, 185, 129, 0.5)',
    warning: '0 0 15px rgba(245, 158, 11, 0.5)',
    error: '0 0 15px rgba(239, 68, 68, 0.5)',
    info: '0 0 15px rgba(59, 130, 246, 0.5)',
  },

  // Depth levels for UI hierarchy
  depth: {
    1: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
    2: '0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23)',
    3: '0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23)',
    4: '0 14px 28px rgba(0, 0, 0, 0.25), 0 10px 10px rgba(0, 0, 0, 0.22)',
    5: '0 19px 38px rgba(0, 0, 0, 0.30), 0 15px 12px rgba(0, 0, 0, 0.22)',
  },
};

// Named exports for common shadows
export const {
  neon,
  neonSecondary,
  neonAccent,
  glass: glassShadows,
  interactive,
  functional: functionalShadows,
  depth
} = shadows;
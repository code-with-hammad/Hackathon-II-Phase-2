/**
 * Neon Theme Color Tokens
 * Professional dark/neon color palette for the dashboard UI
 */

export const neonColors = {
  // Primary neon colors
  primary: {
    DEFAULT: '#00f2fe',
    50: '#e6f9ff',
    100: '#ccf2ff',
    200: '#99e6ff',
    300: '#66d9ff',
    400: '#33cbff',
    500: '#00bfff',
    600: '#00a6e6',
    700: '#008dcc',
    800: '#0073b3',
    900: '#005999',
  },

  // Secondary neon colors
  secondary: {
    DEFAULT: '#ff00e6',
    50: '#ffe6fb',
    100: '#ffccf7',
    200: '#ff99ee',
    300: '#ff66e6',
    400: '#ff33de',
    500: '#ff00d6',
    600: '#e600c0',
    700: '#cc00aa',
    800: '#b30094',
    900: '#99007d',
  },

  // Accent neon colors
  accent: {
    cyan: '#00f2fe',
    pink: '#ff00e6',
    purple: '#a855f7',
    blue: '#3b82f6',
    green: '#10b981',
    yellow: '#f59e0b',
    orange: '#f97316',
    red: '#ef4444',
  },

  // Dark theme base colors - Rich, deep professional dark theme
  dark: {
    background: '#0a0a14', // Deep navy-black background
    surface: '#121220',    // Rich dark blue-gray surface
    card: '#1a1a2a',       // Deep blue-black card background
    overlay: '#161624',    // Rich overlay background
    border: '#2a2a40',     // Deep indigo border color
    divider: '#30304a',    // Rich divider lines
    disabled: '#22223a',   // Rich disabled element background
  },

  // Light theme base colors (for contrast elements)
  light: {
    DEFAULT: '#ffffff',
    muted: '#f3f4f6',
    subtle: '#e5e7eb',
    faint: '#f9fafb',
  },

  // Semantic colors
  status: {
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
    neutral: '#6b7280',
  },
};

// Export color aliases for easier usage
export const colors = {
  // Background colors
  bg: {
    primary: neonColors.dark.background,
    secondary: neonColors.dark.surface,
    card: neonColors.dark.card,
    overlay: neonColors.dark.overlay,
  },

  // Text colors - Rich, professional colors for the deep theme
  text: {
    primary: '#f0f0ff',           // Soft white-blue for main text
    secondary: '#c0c0e0',         // Muted blue-gray for secondary text
    disabled: '#7a7a9e',          // Muted indigo for disabled text
    success: neonColors.status.success,
    warning: neonColors.status.warning,
    error: neonColors.status.error,
    info: neonColors.status.info,
  },

  // Border colors
  border: {
    DEFAULT: neonColors.dark.border,
    muted: neonColors.dark.divider,
  },

  // Brand colors
  brand: {
    primary: neonColors.accent.cyan,
    secondary: neonColors.accent.pink,
    accent: neonColors.accent.purple,
  },
};
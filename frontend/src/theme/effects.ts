/**
 * Neon Theme Effects Tokens
 * Gradients and glassmorphism effects for the dashboard UI
 */

export const gradients = {
  // Neon gradients
  primary: 'linear-gradient(135deg, #00f2fe 0%, #ff00e6 100%)',
  secondary: 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)',
  accent: 'linear-gradient(135deg, #10b981 0%, #f59e0b 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',

  // Directional variants
  toRight: 'linear-gradient(to right, #00f2fe, #ff00e6)',
  toBottom: 'linear-gradient(to bottom, #00f2fe, #ff00e6)',
  toTop: 'linear-gradient(to top, #00f2fe, #ff00e6)',
  toLeft: 'linear-gradient(to left, #00f2fe, #ff00e6)',

  // Radial gradients
  radialPrimary: 'radial-gradient(circle, #00f2fe, transparent)',
  radialSecondary: 'radial-gradient(circle, #ff00e6, transparent)',
};

export const glassEffects = {
  // Basic glassmorphism
  base: 'rgba(255, 255, 255, 0.1)',
  subtle: 'rgba(255, 255, 255, 0.05)',
  strong: 'rgba(255, 255, 255, 0.15)',

  // Neon-enhanced glassmorphism
  neonBase: 'rgba(0, 242, 254, 0.1)',
  neonSubtle: 'rgba(0, 242, 254, 0.05)',
  neonStrong: 'rgba(0, 242, 254, 0.15)',

  // Combined glassmorphism with backdrop blur
  backdropBase: 'rgba(255, 255, 255, 0.1) backdrop-blur-md',
  backdropNeon: 'rgba(0, 242, 254, 0.1) backdrop-blur-lg',
  backdropStrong: 'rgba(255, 255, 255, 0.15) backdrop-blur-xl',
};

export const shadows = {
  // Neon glow effects
  neon: '0 0 20px rgba(0, 242, 254, 0.5)',
  neonHover: '0 0 30px rgba(0, 242, 254, 0.7)',
  neonSecondary: '0 0 20px rgba(255, 0, 230, 0.5)',
  neonAccent: '0 0 15px rgba(168, 85, 247, 0.5)',

  // Glassmorphism shadows
  glass: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
  glassLight: '0 4px 16px 0 rgba(31, 38, 135, 0.2)',
  glassStrong: '0 12px 48px 0 rgba(31, 38, 135, 0.45)',

  // Standard shadows for contrast
  soft: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  medium: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  strong: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
};

export const animations = {
  // Glow pulse animation
  glowPulse: 'glow-pulse 2s ease-in-out infinite alternate',
  glowPulseSlow: 'glow-pulse 4s ease-in-out infinite alternate',

  // Lift effect
  lift: 'lift 0.3s ease-out',
  liftHover: 'lift-hover 0.3s ease-out',

  // Fade effects
  fadeIn: 'fade-in 0.5s ease-out',
  fadeOut: 'fade-out 0.5s ease-out',
  slideUp: 'slide-up 0.3s ease-out',
  slideDown: 'slide-down 0.3s ease-out',
};

// Export all effects
export const effects = {
  gradients,
  glass: glassEffects,
  shadows,
  animations,
};
/**
 * Gradient Definitions for Neon Dark SaaS Theme
 * Consistent gradient definitions for backgrounds and UI elements
 */

export const gradients = {
  // Primary professional gradients - Rich blues and teals
  primary: {
    DEFAULT: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)', // Sky to light blue
    horizontal: 'linear-gradient(to right, #0ea5e9 0%, #0284c7 100%)',
    vertical: 'linear-gradient(to bottom, #0ea5e9 0%, #0284c7 100%)',
    diagonal: 'linear-gradient(45deg, #0ea5e9 0%, #0284c7 100%)',
    reverse: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
  },

  // Secondary professional gradients - Rich purples and violets
  secondary: {
    DEFAULT: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', // Violet to purple
    horizontal: 'linear-gradient(to right, #8b5cf6 0%, #7c3aed 100%)',
    vertical: 'linear-gradient(to bottom, #8b5cf6 0%, #7c3aed 100%)',
    diagonal: 'linear-gradient(45deg, #8b5cf6 0%, #7c3aed 100%)',
    reverse: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)',
  },

  // Accent professional gradients - Rich indigos and teals
  accent: {
    DEFAULT: 'linear-gradient(135deg, #6366f1 0%, #1d4ed8 100%)', // Indigo to navy
    horizontal: 'linear-gradient(to right, #6366f1 0%, #1d4ed8 100%)',
    vertical: 'linear-gradient(to bottom, #6366f1 0%, #1d4ed8 100%)',
    diagonal: 'linear-gradient(45deg, #6366f1 0%, #1d4ed8 100%)',
    reverse: 'linear-gradient(135deg, #1d4ed8 0%, #6366f1 100%)',
  },

  // Combined professional gradients - Sophisticated combinations
  neonCombo: {
    primarySecondary: 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 100%)', // Blue to violet
    primaryAccent: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)', // Blue to indigo
    secondaryAccent: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)', // Violet to indigo
    triadic: 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 50%, #6366f1 100%)', // Professional triadic blend
  },

  // Glassmorphism gradients - Rich, professional glass effects
  glass: {
    DEFAULT: 'linear-gradient(135deg, rgba(255, 255, 255, 0.06) 0%, rgba(200, 200, 255, 0.02) 100%)', // Subtle blue tint
    dark: 'linear-gradient(135deg, rgba(100, 100, 200, 0.3) 0%, rgba(20, 20, 40, 0.4) 100%)', // Rich indigo effect
    light: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(200, 220, 255, 0.05) 100%)', // Soft blue tint
  },

  // Special effect gradients
  neonGlow: {
    soft: 'radial-gradient(circle, rgba(0, 242, 254, 0.3) 0%, transparent 70%)',
    medium: 'radial-gradient(circle, rgba(0, 242, 254, 0.5) 0%, transparent 70%)',
    strong: 'radial-gradient(circle, rgba(0, 242, 254, 0.7) 0%, transparent 70%)',
  },

  // Functional gradients (success, warning, error)
  functional: {
    success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  },

  // Background gradients
  background: {
    subtle: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)',
    moderate: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 50%, #252525 100%)',
    strong: 'linear-gradient(180deg, #000000 0%, #0a0a0a 50%, #1a1a1a 100%)',
  },
};

// Named exports for common gradients
export const {
  primary: primaryGradient,
  secondary: secondaryGradient,
  accent: accentGradient,
  neonCombo,
  glass,
  neonGlow,
  functional,
  background
} = gradients;
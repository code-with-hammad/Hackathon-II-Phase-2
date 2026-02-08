/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'], // Enable dark mode with class strategy and data-theme attribute
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Original colors preserved for backward compatibility
        primary: '#3b82f6',
        secondary: '#6b7280',
        danger: '#ef4444',
        success: '#10b981',
        warning: '#f59e0b',

        // Neon theme colors
        neon: {
          primary: '#00f2fe',
          secondary: '#ff00e6',
          accent: '#a855f7',
          cyan: '#00f2fe',
          pink: '#ff00e6',
          purple: '#a855f7',
          blue: '#3b82f6',
          green: '#10b981',
          yellow: '#f59e0b',
          orange: '#f97316',
          red: '#ef4444',
        },

        // Dark theme colors - Rich, deep professional dark theme
        dark: {
          background: '#0a0a14', // Deep navy-black background
          surface: '#121220',    // Rich dark blue-gray surface
          card: '#1a1a2a',       // Deep blue-black card background
          overlay: '#161624',    // Rich overlay background
          border: '#2a2a40',     // Deep indigo border color
          divider: '#30304a',    // Rich divider lines
          disabled: '#22223a',   // Rich disabled element background
        },

        // Light theme colors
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

        // Background colors - Rich, professional dark theme
        bg: {
          primary: '#0a0a14',    // Deep navy-black background
          secondary: '#121220',  // Rich dark blue-gray surface
          card: '#1a1a2a',       // Deep blue-black card background
          overlay: '#161624',    // Rich overlay background
        },

        // Text colors - Rich, professional colors for the deep theme
        text: {
          primary: '#f0f0ff',           // Soft white-blue for main text
          secondary: '#c0c0e0',        // Muted blue-gray for secondary text
          disabled: '#7a7a9e',         // Muted indigo for disabled text
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444',
          info: '#3b82f6',
        },

        // Border colors - Rich, professional indigo borders
        border: {
          DEFAULT: '#2a2a40',  // Deep indigo border color
          muted: '#30304a',    // Rich muted border
        },

        // Brand colors - Professional rich colors
        brand: {
          primary: '#0ea5e9',  // Sky blue
          secondary: '#8b5cf6', // Violet
          accent: '#6366f1',   // Indigo
        },

        // Glassmorphism colors - Rich, professional glass effect
        glass: {
          base: 'rgba(80, 80, 150, 0.4)', // Rich indigo-blue glass effect
        },
      },

      spacing: {
        safe: 'max(1rem, env(safe-area-inset-bottom))',
        // 48px+ major rhythm spacing - FR-003
        'section': '3rem', // 48px
        'section-lg': '4rem', // 64px
        'section-xl': '6rem', // 96px
        // 24px spacing for medium sections - FR-004
        'section-medium': '1.5rem', // 24px
        'section-medium-lg': '2rem', // 32px
        // 8px spacing for micro adjustments - FR-005
        'micro': '0.5rem', // 8px
        'micro-sm': '0.25rem', // 4px
        'micro-lg': '1rem', // 16px
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', '"Noto Sans"', 'sans-serif', '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"', '"Noto Color Emoji"'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.25rem' }],
        sm: ['0.875rem', { lineHeight: '1.5rem' }],
        base: ['1rem', { lineHeight: '1.7' }], // Set to 1.7 for comfortable reading - FR-022
        lg: ['1.125rem', { lineHeight: '1.7' }], // FR-022
        xl: ['1.25rem', { lineHeight: '1.7' }], // FR-022
        '2xl': ['1.5rem', { lineHeight: '1.6' }], // FR-022
        '3xl': ['1.875rem', { lineHeight: '1.5' }], // FR-022
        '4xl': ['2.25rem', { lineHeight: '1.7' }], // Adjusted to maintain readability
        '5xl': ['3rem', { lineHeight: '1.3' }], // FR-022
        '6xl': ['3.75rem', { lineHeight: '1.2' }], // FR-022
      },

      // Add glassmorphism effects
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        '3xl': '32px',
      },

      // Add custom shadows for professional effects - Rich, sophisticated glow
      boxShadow: {
        'neon': '0 0 25px rgba(14, 165, 233, 0.6)',      // Sky blue glow
        'neon-hover': '0 0 35px rgba(14, 165, 233, 0.8)', // Sky blue glow
        'neon-secondary': '0 0 25px rgba(139, 92, 246, 0.6)', // Violet glow
        'neon-accent': '0 0 20px rgba(99, 102, 241, 0.6)',   // Indigo glow
        'glass': '0 8px 32px 0 rgba(80, 80, 150, 0.4)',      // Rich indigo-blue glass
        'glass-light': '0 4px 16px 0 rgba(80, 80, 150, 0.2)', // Rich indigo-blue glass
        'glass-strong': '0 12px 48px 0 rgba(80, 80, 150, 0.5)', // Rich indigo-blue glass
      },

      // Add gradient support - Professional rich gradients
      backgroundImage: {
        'gradient-neon': 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)', // Sky blue to light blue
        'gradient-secondary': 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', // Violet to purple
        'gradient-accent': 'linear-gradient(135deg, #6366f1 0%, #1d4ed8 100%)', // Indigo to navy
        'gradient-warning': 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)', // Amber to red
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
      },

      // Add opacity utilities for text hierarchy - FR-023
      opacity: {
        'high': '1',
        'medium': '0.9',
        'low': '0.75',
        'subtle': '0.6',
        'faint': '0.4',
      },

      // Add animation utilities
      animation: {
        shimmer: 'shimmer 2s linear infinite',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },

      // Responsive breakpoints
      screens: {
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
};

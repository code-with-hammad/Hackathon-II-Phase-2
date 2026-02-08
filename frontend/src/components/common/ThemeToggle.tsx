'use client';

import { motion } from 'framer-motion';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { useTheme } from '@/contexts/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme, isDarkMode } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative rounded-full p-2 transition-all duration-300 ease-in-out hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
    >
      <div className="relative w-6 h-6">
        {/* Sun icon (visible in light mode) */}
        <motion.div
          initial={false}
          animate={{
            opacity: isDarkMode ? 0 : 1,
            scale: isDarkMode ? 0.8 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <SunIcon
            className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-yellow-500'}`}
            aria-hidden="true"
          />
        </motion.div>

        {/* Moon icon (visible in dark mode) */}
        <motion.div
          initial={false}
          animate={{
            opacity: isDarkMode ? 1 : 0,
            scale: isDarkMode ? 1 : 0.8,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <MoonIcon
            className={`w-5 h-5 ${isDarkMode ? 'text-indigo-400' : 'text-gray-400'}`}
            aria-hidden="true"
          />
        </motion.div>
      </div>

      {/* Animated background circle */}
      <motion.div
        className="absolute inset-0 rounded-full"
        initial={false}
        animate={{
          backgroundColor: isDarkMode
            ? 'rgba(99, 102, 241, 0.1)' // indigo-500 with opacity
            : 'rgba(245, 158, 11, 0.1)', // amber-500 with opacity
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        whileHover={{
          backgroundColor: isDarkMode
            ? 'rgba(99, 102, 241, 0.2)'
            : 'rgba(245, 158, 11, 0.2)',
        }}
        whileTap={{ scale: 0.9 }}
      />
    </button>
  );
}
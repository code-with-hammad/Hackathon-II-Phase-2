import type { Metadata } from 'next';
import '@/styles/globals.css';
import { AppWrapper } from '@/components/common/AppWrapper';

export const metadata: Metadata = {
  title: 'Phase II Todo - Task Management',
  description: 'A modern, multi-user task management application',
};

// Function to get the initial theme from localStorage or system preference
function getInitialTheme() {
  if (typeof window !== 'undefined') {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }

    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  }
  return 'dark'; // Default to dark theme
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const initialTheme = getInitialTheme();

  return (
    <html lang="en">
      <body className={`${initialTheme === 'dark' ? 'dark' : ''}`} data-theme={initialTheme}>
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}

'use client';

import { useRouter } from 'next/navigation';
import { NeonButton } from '@/components/common/NeonButton';
import { GlassContainer } from '@/components/common/GlassContainer';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Header() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [userEmail, setUserEmail] = useState<string>('');

  // Get user email from localStorage on mount
  useEffect(() => {
    const userStr = typeof window !== 'undefined' ? localStorage.getItem('auth_user') : null;
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        setUserEmail(user.email);
      } catch (e) {
        console.error('Failed to parse user from localStorage', e);
      }
    }
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
      setIsLoggingOut(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 bg-[var(--color-dark-bg)]/80 backdrop-blur-md border-b border-[var(--color-border)]"
    >
      <GlassContainer variant="panel" className="py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-neon bg-clip-text text-transparent">
              Task Manager
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            {userEmail && (
              <span className="text-sm text-[var(--color-light-text)]/70">
                Logged in as <span className="font-medium text-[var(--color-light-text)]">{userEmail}</span>
              </span>
            )}
            <NeonButton
              variant="danger"
              size="sm"
              isLoading={isLoggingOut}
              onClick={handleLogout}
            >
              Logout
            </NeonButton>
          </div>
        </div>
      </GlassContainer>
    </motion.header>
  );
}

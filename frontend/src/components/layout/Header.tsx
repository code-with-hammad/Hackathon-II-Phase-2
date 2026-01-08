'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/common/Button';
import { useState } from 'react';

export function Header() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [userEmail, setUserEmail] = useState<string>('');

  // Get user email from localStorage on mount
  React.useEffect(() => {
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
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-blue-600">Task Manager</h1>
          </div>

          <div className="flex items-center gap-4">
            {userEmail && (
              <span className="text-sm text-gray-600">
                Logged in as <span className="font-medium">{userEmail}</span>
              </span>
            )}
            <Button variant="secondary" loading={isLoggingOut} onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

// Add React import at module level
import React from 'react';

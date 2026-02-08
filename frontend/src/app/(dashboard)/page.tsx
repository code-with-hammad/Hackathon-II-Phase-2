'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { validateStoredToken } from '@/lib/auth-utils';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const checkAuthAndRedirect = async () => {
      // Small delay to ensure state is properly updated after login/signup
      await new Promise(resolve => setTimeout(resolve, 100));

      // Validate the stored token before redirecting
      const isValid = await validateStoredToken();

      if (isValid) {
        // Token is valid, redirect to the tasks page as the default dashboard page
        router.push('/dashboard/tasks');
      } else {
        // Token is invalid, redirect to login
        router.push('/login');
      }
    };

    checkAuthAndRedirect();
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <p className="text-[var(--color-light-text)]">Redirecting to dashboard...</p>
      </div>
    </div>
  );
}
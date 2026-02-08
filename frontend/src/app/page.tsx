'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to login page instead of trying to set up mock auth
    router.push('/login');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[var(--color-dark-bg)]">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-[var(--color-light-text)] mb-2">Task Management</h1>
        <p className="text-[var(--color-light-text)]/70">Redirecting to login...</p>
      </div>
    </div>
  );
}

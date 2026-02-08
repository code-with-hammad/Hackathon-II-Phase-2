'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { MobileNavToggle } from '@/components/layout/MobileNavToggle';
import { GlassContainer } from '@/components/common/GlassContainer';
import { motion } from 'framer-motion';
import { validateStoredToken } from '@/lib/auth-utils';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [checkedAuth, setCheckedAuth] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = async () => {
      // Wait for a moment to allow any existing auth state to be restored
      await new Promise(resolve => setTimeout(resolve, 100));

      // Validate the token is still valid using our auth API
      const isValid = await validateStoredToken();

      if (!isValid) {
        // Token is invalid, clear auth state and redirect to login
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('auth_user');
        }
        router.push('/login');
      }

      setCheckedAuth(true);
    };

    checkAuth();
  }, [router]);

  // Don't render children until auth is checked
  if (!checkedAuth) {
    return (
      <div className="min-h-screen bg-[var(--color-dark-bg)] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[var(--color-light-text)]">Checking authentication...</p>
        </div>
      </div>
    );
  }

  const navItems = [
    { name: 'Tasks', href: '/dashboard/tasks', icon: null },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-dark-bg)] flex flex-col">
      <Header />

      {/* Mobile Navigation Toggle */}
      <div className="lg:hidden px-4 pt-4">
        <MobileNavToggle
          isOpen={sidebarOpen}
          onClick={() => setSidebarOpen(!sidebarOpen)}
        />
      </div>

      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <Sidebar
          navItems={navItems}
          isOpen={true}
          onToggle={() => {}}
          isMobile={false}
        />

        {/* Mobile Sidebar */}
        <Sidebar
          navItems={navItems}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          isMobile={true}
        />

        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            ease: [0.33, 1, 0.68, 1] // ease-out-cubic timing
          }}
          className="flex-1 w-full px-4 py-8 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-[1920px] mx-auto" // FR-043, FR-044, FR-045, FR-046: Optimized layout for all device sizes
        >
          <GlassContainer
            variant="sheet"
            className="p-4 sm:p-6 md:p-8" // FR-048: Maintain typography and spacing harmony at all sizes
          >
            {children}
          </GlassContainer>
        </motion.main>
      </div>
    </div>
  );
}

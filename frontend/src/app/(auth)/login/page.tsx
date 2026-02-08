'use client';

import { CosmicAuthLayout } from '@/components/layout/CosmicAuthLayout';
import { LoginCard } from '@/components/auth/LoginCard';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { validateStoredToken } from '@/lib/auth-utils';

export default function LoginPage() {
  const router = useRouter();

  // Check if user is already authenticated
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        // Validate the token before redirecting
        const isValid = await validateStoredToken();
        if (isValid) {
          // User is still logged in with a valid session, redirect to dashboard tasks
          router.push('/dashboard/tasks');
        } else {
          // Token is invalid, stay on signup page
          console.log('Invalid token found, staying on login page');
        }
      }
    };

    checkAuth();
  }, [router]);

  return (
    <CosmicAuthLayout
      title="Welcome Back"
      subtitle="Sign in to continue to your account"
      showNavigation={true}
    >
      <LoginCard
        onSuccess={() => {
          // Optional callback for successful login
          console.log('Login successful');
        }}
      />
    </CosmicAuthLayout>
  );
}

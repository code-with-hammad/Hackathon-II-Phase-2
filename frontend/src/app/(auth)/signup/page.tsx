'use client';

import { CosmicAuthLayout } from '@/components/layout/CosmicAuthLayout';
import { SignupCard } from '@/components/auth/SignupCard';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { validateStoredToken } from '@/lib/auth-utils';

export default function SignupPage() {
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
          console.log('Invalid token found, staying on signup page');
        }
      }
    };

    checkAuth();
  }, [router]);

  return (
    <CosmicAuthLayout
      title="Create Account"
      subtitle="Sign up to get started with our service"
      showNavigation={true}
    >
      <SignupCard
        onSuccess={() => {
          // Optional callback for successful signup
          console.log('Signup successful');
        }}
      />
    </CosmicAuthLayout>
  );
}

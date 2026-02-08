'use client';

import { useState, ChangeEvent } from 'react';
import { FloatingInput } from '@/components/common/FloatingInput';
import { NeonButton } from '@/components/common/NeonButton';
import { AnimatedError } from '@/components/common/AnimatedError';
import { customAuthAPI } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface FormData {
  email: string;
  password: string;
}

interface LoginCardProps {
  onSuccess?: () => void;
}

export function LoginCard({ onSuccess }: LoginCardProps) {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const router = useRouter();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (formData.email.length > 100) {
      newErrors.email = 'Email must be less than 100 characters';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setGeneralError(null);

    if (!validateForm()) {
      setIsLoading(false);
      return;
    }

    try {
      // Clear any existing auth state before attempting login
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
      }

      // Attempt to sign in the user using our custom API
      const response = await customAuthAPI.login(formData.email, formData.password);

      if (response.error) {
        // Handle specific error cases
        let errorMessage = response.error.message || response.error.detail || response.error.error || 'Login failed. Please try again.';
        let errorMessageLower = errorMessage.toLowerCase();

        if (errorMessageLower.includes('email') || errorMessageLower.includes('not found')) {
          setErrors({
            email: 'Email not found. Please check your email or sign up.',
            password: undefined
          });
        } else if (errorMessageLower.includes('password') || errorMessageLower.includes('invalid') || errorMessageLower.includes('incorrect')) {
          setErrors({
            email: undefined,
            password: 'Incorrect password. Please try again.'
          });
        } else if (errorMessageLower.includes('email or password') || errorMessageLower.includes('incorrect email')) {
          // Handle the specific "Incorrect email or password" message
          setErrors({
            email: 'Email or password incorrect. Please try again.',
            password: undefined
          });
        } else {
          setGeneralError(errorMessage);
        }
        return;
      }

      // Success case - verify response contains proper data before saving
      if (!response.data || !response.data.success || !response.data.token || !response.data.email) {
        console.error('Login response missing required data:', response);

        // Check if the response is empty
        if (response && typeof response === 'object' && Object.keys(response).length === 0) {
          setGeneralError('Login failed: Cannot connect to the server. Please ensure the backend is running and accessible.');
        } else {
          setGeneralError('Login response was incomplete. Please try again.');
        }
        return;
      }

      // Verify that the email from the response matches what was sent
      if (response.data.email !== formData.email) {
        console.error('Email mismatch in response:', {
          sent: formData.email,
          received: response.data.email
        });
        setGeneralError('Login response contained unexpected data. Please try again.');
        return;
      }

      // Success case - save auth data and redirect to dashboard
      console.log('Login successful, redirecting...');

      // Wait a bit to ensure the data is properly saved
      await new Promise(resolve => setTimeout(resolve, 200)); // Longer delay to ensure state is saved

      // Verify that auth data was properly saved
      const token = localStorage.getItem('auth_token');
      const user = localStorage.getItem('auth_user');

      if (token && user) {
        console.log('Auth data verified, redirecting to dashboard...');
        onSuccess?.();

        // Direct immediate redirect to dashboard tasks to avoid redirect issues
        router.push('/dashboard/tasks');
      } else {
        console.error('Auth data not properly saved, showing error');
        setGeneralError('Login succeeded but authentication failed. Please try again.');
      }
    } catch (error: any) {
      console.error('Login error:', error);

      // Handle the specific error where object is returned instead of message
      let errorMessage = 'An unexpected error occurred. Please try again.';

      // If error is an object, try to extract the proper message
      if (error && typeof error === 'object') {
        if (error.message) {
          errorMessage = error.message;
        } else if (error.detail) {
          errorMessage = typeof error.detail === 'object' ? (error.detail.message || JSON.stringify(error.detail)) : error.detail;
        } else if (error.error) {
          errorMessage = error.error;
        } else if (typeof error === 'object' && !Array.isArray(error)) {
          // Handle the case where the entire object is returned
          if (error.message) {
            errorMessage = error.message;
          } else if (error.detail) {
            errorMessage = typeof error.detail === 'object' ? error.detail.message || JSON.stringify(error.detail) : error.detail;
          } else {
            errorMessage = JSON.stringify(error);
          }
        }
      } else if (typeof error === 'string') {
        errorMessage = error;
      }

      if (errorMessage.includes('{object Object}') || errorMessage.includes('[object Object]')) {
        // Handle the specific case of {object Object} error
        setGeneralError('Login failed with an unknown error. Please try again.');
      } else {
        setGeneralError(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.form
      onSubmit={onSubmit}
      className="space-y-6"
      role="form"
      aria-label="Login Form"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {generalError && (
        <AnimatedError isVisible={true} className="mb-4">
          {generalError}
        </AnimatedError>
      )}

      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <FloatingInput
            id="email"
            name="email"
            label="Email Address"
            type="email"
            placeholder=" "
            autoComplete="on"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            className="w-full"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <FloatingInput
            id="password"
            name="password"
            label="Password"
            type="password"
            placeholder=" "
            autoComplete="on"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            className="w-full"
          />
        </motion.div>
      </div>

      <motion.div
        className="pt-4"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <NeonButton
          type="submit"
          variant="neon-primary"
          className="w-full py-3 text-base font-semibold"
          isLoading={isLoading}
          disabled={isLoading}
          aria-label="Log in button"
        >
          {isLoading ? 'Signing In...' : 'Log In'}
        </NeonButton>
      </motion.div>

      <motion.div
        className="mt-6 space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <div className="text-center text-sm text-[var(--color-light-text)]/70">
          <p>
            <a
              href="/forgot-password"
              className="text-[var(--color-neon-primary)] hover:text-[var(--color-neon-primary)]/80 hover:underline focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-primary)] focus:ring-offset-2 focus:ring-offset-[var(--color-dark-bg)] rounded inline-flex items-center transition-all duration-200"
              aria-label="Forgot password link"
            >
              Forgot your password?
            </a>
          </p>
        </div>

        <div className="text-center text-sm text-[var(--color-light-text)]/70 pt-2 border-t border-[var(--color-border)]">
          <p>
            Don't have an account?{' '}
            <a
              href="/signup"
              className="text-[var(--color-neon-primary)] hover:text-[var(--color-neon-primary)]/80 font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-primary)] focus:ring-offset-2 focus:ring-offset-[var(--color-dark-bg)] rounded inline-flex items-center transition-all duration-200"
              aria-label="Sign up link"
            >
              Sign up
            </a>
          </p>
        </div>
      </motion.div>
    </motion.form>
  );
}
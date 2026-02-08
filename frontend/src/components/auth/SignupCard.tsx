'use client';

import { useState, ChangeEvent } from 'react';
import { FloatingInput } from '@/components/common/FloatingInput';
import { NeonButton } from '@/components/common/NeonButton';
import { AnimatedError } from '@/components/common/AnimatedError';
import { PasswordStrengthIndicator } from './PasswordStrengthIndicator';
import { customAuthAPI } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface SignupCardProps {
  onSuccess?: () => void;
}

export function SignupCard({ onSuccess }: SignupCardProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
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

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (formData.name.length > 50) {
      newErrors.name = 'Name must be less than 50 characters';
    }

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
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, number, and special character';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match";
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
      // Clear any existing auth state before attempting signup
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
      }

      console.log('Attempting signup with data:', {
        name: formData.name,
        email: formData.email,
        password: formData.password ? '[PROTECTED]' : '[EMPTY]'
      }); // Debug log

      // Attempt to sign up the user using our custom API
      const response = await customAuthAPI.signup(formData.name, formData.email, formData.password);

      console.log('Signup response received:', response); // Debug log

      if (response.error) {
        // Handle specific error cases - check for various email existence error patterns
        const errorMessage = response.error.message || response.error.detail || response.error.error || 'Failed to create account. Please try again.';

        if (errorMessage.toLowerCase().includes('email') && (errorMessage.toLowerCase().includes('already') || errorMessage.toLowerCase().includes('exists')) ||
            errorMessage.toLowerCase().includes('email already exists') ||
            errorMessage.toLowerCase().includes('conflict')) {
          // Show soft CTA for existing email
          setGeneralError('Account already exists. Sign in instead');
        } else {
          setGeneralError(errorMessage);
        }
        return;
      }

      // Success case - verify response contains proper data before saving
      if (!response.data || !response.data.success || !response.data.token || !response.data.email) {
        console.error('Signup response missing required data:', response);
        setGeneralError('Signup response was incomplete. Please try again.');
        return;
      }

      // Verify that the email from the response matches what was sent
      if (response.data.email !== formData.email) {
        console.error('Email mismatch in response:', {
          sent: formData.email,
          received: response.data.email
        });
        setGeneralError('Signup response contained unexpected data. Please try again.');
        return;
      }

      console.log('Signup successful, redirecting...');

      // The customAuthAPI.signup already saves the auth data to localStorage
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
        setGeneralError('Signup succeeded but authentication failed. Please try logging in manually.');
      }
    } catch (error: any) {
      console.error('Signup error:', error);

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

      // Check if this is a network error or 404
      if (errorMessage.includes('404') || errorMessage.includes('not found')) {
        // If we get a 404, it might mean the signup endpoint doesn't exist
        // This could indicate a backend issue or wrong API endpoint
        console.log('Received 404 error - signup endpoint may not exist');

        setGeneralError('Signup endpoint not found. Please contact support or try again later.');
      } else if (errorMessage.includes('{object Object}') || errorMessage.includes('[object Object]')) {
        // Handle the specific case of {object Object} error
        setGeneralError('Signup failed with an unknown error. Please try again.');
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
      aria-label="Sign Up Form"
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
            id="name"
            name="name"
            label="Full Name"
            type="text"
            placeholder=" "
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            className="w-full"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <FloatingInput
            id="email"
            name="email"
            label="Email Address"
            type="email"
            placeholder=" "
            autoComplete="on"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            className="w-full"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <div className="relative">
            <FloatingInput
              id="password"
              name="password"
              label="Password"
              type="password"
              placeholder=" "
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              className="w-full"
            />
            {formData.password && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="mt-1"
              >
                <PasswordStrengthIndicator password={formData.password} />
              </motion.div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <FloatingInput
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder=" "
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            className="w-full"
          />
        </motion.div>
      </div>

      <motion.div
        className="pt-4"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <NeonButton
          type="submit"
          variant="neon-primary"
          className="w-full py-3 text-base font-semibold"
          isLoading={isLoading}
          disabled={isLoading}
          aria-label="Sign up button"
        >
          {isLoading ? 'Creating Account...' : 'Sign Up'}
        </NeonButton>
      </motion.div>

      <motion.div
        className="mt-6 text-center text-sm text-[var(--color-light-text)]/70 pt-2 border-t border-[var(--color-border)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
      >
        <p>
          By signing up, you agree to our{' '}
          <a
            href="/terms"
            className="text-[var(--color-neon-primary)] hover:text-[var(--color-neon-primary)]/80 hover:underline focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-primary)] focus:ring-offset-2 focus:ring-offset-[var(--color-dark-bg)] rounded inline-flex items-center transition-all duration-200"
            aria-label="View terms of service"
          >
            Terms of Service
          </a>{' '}
          and{' '}
          <a
            href="/privacy"
            className="text-[var(--color-neon-primary)] hover:text-[var(--color-neon-primary)]/80 hover:underline focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-primary)] focus:ring-offset-2 focus:ring-offset-[var(--color-dark-bg)] rounded inline-flex items-center transition-all duration-200"
            aria-label="View privacy policy"
          >
            Privacy Policy
          </a>
          .
        </p>
      </motion.div>
    </motion.form>
  );
}
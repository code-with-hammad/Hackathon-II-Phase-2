'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { AnimatedWrapper } from '@/components/common/AnimatedWrapper';

interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  showNavigation?: boolean;
}

export function AuthLayout({
  children,
  title = 'Welcome',
  subtitle = 'Sign in to continue',
  showNavigation = true,
}: AuthLayoutProps) {
  return (
    <div
      className="min-h-screen bg-[var(--color-dark-bg)] flex flex-col justify-center items-center p-4"
      role="main"
      aria-label="Authentication layout"
    >
      <AnimatedWrapper delay={0.1} duration={0.6}>
        <div className="w-full max-w-md sm:max-w-sm md:max-w-md lg:max-w-md xl:max-w-md">
          <div className="text-center mb-8">
            <motion.h1
              className="text-2xl sm:text-3xl font-bold text-[var(--color-light-text)] mb-2"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              tabIndex={0}
            >
              {title}
            </motion.h1>
            <motion.p
              className="text-[var(--color-light-text)]/70 text-sm sm:text-base"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {subtitle}
            </motion.p>
          </div>

          <motion.div
            className="bg-[var(--color-dark-card)] rounded-2xl p-6 sm:p-8 shadow-glass border border-[var(--color-border)]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            role="region"
            aria-labelledby="auth-form-heading"
          >
            <div id="auth-form-heading" className="sr-only">Authentication Form</div>
            {children}
          </motion.div>

          {showNavigation && (
            <motion.div
              className="mt-6 text-center text-xs sm:text-sm text-[var(--color-light-text)]/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <p>
                {title.includes('Sign in') ? "Don't have an account?" : "Already have an account?"}{' '}
                <Link
                  href={title.includes('Sign in') ? '/signup' : '/login'}
                  className="font-medium text-[var(--color-neon-primary)] hover:text-[var(--color-neon-primary)]/80 transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-neon-primary)] focus:ring-offset-2 focus:ring-offset-[var(--color-dark-bg)] rounded"
                  aria-label={title.includes('Sign in') ? 'Navigate to sign up page' : 'Navigate to sign in page'}
                >
                  {title.includes('Sign in') ? 'Sign up' : 'Sign in'}
                </Link>
              </p>
            </motion.div>
          )}
        </div>
      </AnimatedWrapper>
    </div>
  );
}
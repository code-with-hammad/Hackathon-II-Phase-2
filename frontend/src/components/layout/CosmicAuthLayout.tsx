'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { AnimatedWrapper } from '@/components/common/AnimatedWrapper';
import { useEffect, useRef } from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  showNavigation?: boolean;
}

// Cosmic background particles component
const CosmicParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create particles
    const particles: { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number }[] = [];

    // Initialize particles
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.5 + 0.1
      });
    }

    // Animation loop
    const animate = () => {
      if (!ctx) return;

      // Clear with transparent color to create trail effect
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw and update particles
      particles.forEach(particle => {
        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(103, 232, 249, ${particle.opacity})`;
        ctx.fill();

        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Reset particles that go off screen
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.y > canvas.height) particle.y = 0;
        if (particle.y < 0) particle.y = canvas.height;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
};

// Cosmic gradient background
const CosmicGradient = () => (
  <div
    className="absolute inset-0 overflow-hidden"
    style={{ zIndex: 0 }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-indigo-900/20 to-purple-900/20" />
    {/* Cosmic energy rays */}
    <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-cyan-400/30 to-transparent transform rotate-12" />
    <div className="absolute top-0 right-1/3 w-1 h-full bg-gradient-to-b from-purple-400/30 to-transparent transform -rotate-6" />
    <div className="absolute bottom-0 left-1/2 w-full h-1 bg-gradient-to-r from-blue-400/30 to-cyan-400/30" />
  </div>
);

export function CosmicAuthLayout({
  children,
  title = 'Welcome',
  subtitle = 'Sign in to continue',
  showNavigation = true,
}: AuthLayoutProps) {
  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center p-12 sm:p-6 md:p-8 lg:p-12 xl:p-16 relative overflow-hidden" // Increased padding to ensure 48px+ rhythm
      role="main"
      aria-label="Cosmic authentication layout"
    >
      <CosmicGradient />
      <CosmicParticles />

      <AnimatedWrapper delay={0.1} duration={0.6}>
        <div
          className="w-full max-w-md sm:max-w-sm md:max-w-md lg:max-w-md xl:max-w-md relative z-10"
          style={{ backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}
        >
          <div className="text-center mb-12"> {/* Increased from mb-8 to mb-12 for 48px+ rhythm */}
            <motion.h1
              className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-3" // Increased mb from 2 to 3
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              tabIndex={0}
            >
              {title}
            </motion.h1>
            <motion.p
              className="text-text-secondary text-sm sm:text-base"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {subtitle}
            </motion.p>
          </div>

          <motion.div
            className="card-glass rounded-2xl p-6 sm:p-8 shadow-xl border border-cyan-500/30"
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
              className="mt-12 text-center text-xs sm:text-sm text-text-secondary" // Increased from mt-6 to mt-12 for 48px+ rhythm
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <p>
                {title.includes('Sign in') ? "Don't have an account?" : "Already have an account?"}{' '}
                <Link
                  href={title.includes('Sign in') ? '/signup' : '/login'}
                  className="font-medium text-cyan-400 hover:text-cyan-300 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-bg-card rounded"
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
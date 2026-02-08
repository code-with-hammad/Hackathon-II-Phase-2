'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassContainer } from '@/components/common/GlassContainer';
import { NeonButton } from '@/components/common/NeonButton';
import clsx from 'clsx';

interface NavItem {
  name: string;
  href: string;
  icon?: React.ReactNode;
}

interface SidebarProps {
  navItems: NavItem[];
  isOpen: boolean;
  onToggle: () => void;
  isMobile?: boolean;
}

export function Sidebar({ navItems, isOpen, onToggle, isMobile = false }: SidebarProps) {
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (isMobile) {
    return (
      <>
        {/* Mobile sidebar overlay */}
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                onClick={onToggle}
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 left-0 h-full w-64 bg-bg-primary z-50 shadow-lg"
              >
                <div className="p-4 border-b border-border-DEFAULT">
                  <h2 className="text-xl font-bold bg-gradient-neon bg-clip-text text-transparent">
                    Menu
                  </h2>
                </div>
                <nav className="p-2">
                  <ul className="space-y-1">
                    {navItems.map((item) => (
                      <li key={item.name}>
                        <Link href={item.href}>
                          <motion.a
                            className={clsx(
                              'flex items-center gap-3 px-4 py-3 rounded-lg text-text-primary transition-all duration-200',
                              {
                                'bg-brand-primary/10 text-brand-primary border-l-4 border-brand-primary':
                                  pathname === item.href,
                                'hover:bg-bg-card': pathname !== item.href,
                              }
                            )}
                            whileHover={{ x: 4 }}
                          >
                            {item.icon && <span>{item.icon}</span>}
                            <span>{item.name}</span>
                          </motion.a>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <AnimatePresence>
      {isMounted && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: isOpen ? 256 : 80, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={clsx(
            'fixed top-16 left-0 h-[calc(100vh-4rem)] z-30 bg-bg-primary shadow-lg border-r border-border-DEFAULT',
            'hidden lg:block'
          )}
        >
          <div className="p-4 border-b border-border-DEFAULT">
            <h2 className="text-lg font-bold bg-gradient-neon bg-clip-text text-transparent">
              {isOpen ? 'Navigation' : 'Nav'}
            </h2>
          </div>
          <nav className="p-2">
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link href={item.href}>
                    <motion.a
                      className={clsx(
                        'flex items-center gap-3 px-4 py-3 rounded-lg text-text-primary transition-all duration-200',
                        {
                          'bg-brand-primary/10 text-brand-primary border-l-4 border-brand-primary':
                            pathname === item.href,
                          'hover:bg-bg-card': pathname !== item.href,
                        }
                      )}
                      whileHover={{ x: isOpen ? 4 : 0 }}
                    >
                      {item.icon && <span>{item.icon}</span>}
                      <AnimatePresence>
                        {isOpen && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            {item.name}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.a>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
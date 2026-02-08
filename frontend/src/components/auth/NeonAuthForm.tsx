import React from 'react';
import { NeonInput } from '../common/NeonInput';
import { NeonButton } from '../common/NeonButton';
import { GlassContainer } from '../common/GlassContainer';
import { motion } from 'framer-motion';
import Link from 'next/link';
import clsx from 'clsx';

interface AuthField {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  error?: string;
}

interface NeonAuthFormProps {
  title: string;
  subtitle: string;
  fields: AuthField[];
  buttonText: string;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  error?: string;
  links: {
    text: string;
    href: string;
    label: string;
  }[];
  className?: string;
}

export function NeonAuthForm({
  title,
  subtitle,
  fields,
  buttonText,
  onSubmit,
  isLoading,
  error,
  links,
  className
}: NeonAuthFormProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={clsx("w-full max-w-md", className)}
    >
      <GlassContainer variant="dialog" className="p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold bg-gradient-neon bg-clip-text text-transparent mb-2">
            {title}
          </h2>
          <p className="text-text-secondary">{subtitle}</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-status-error/10 border border-status-error text-status-error rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-6">
          {fields.map((field, index) => (
            <div key={index}>
              <NeonInput
                label={field.label}
                type={field.type}
                placeholder={field.placeholder}
                error={field.error}
                fullWidth
                name={field.name}
              />
            </div>
          ))}

          <NeonButton
            type="submit"
            variant="primary"
            isLoading={isLoading}
            disabled={isLoading}
            fullWidth
          >
            {buttonText}
          </NeonButton>
        </form>

        {links.map((link, index) => (
          <p key={index} className="text-center text-text-secondary mt-6">
            {link.text}{' '}
            <Link href={link.href} className="text-brand-primary hover:text-brand-secondary font-medium transition-colors duration-200">
              {link.label}
            </Link>
          </p>
        ))}
      </GlassContainer>
    </motion.div>
  );
}
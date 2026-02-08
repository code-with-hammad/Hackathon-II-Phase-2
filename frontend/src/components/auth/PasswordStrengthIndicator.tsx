'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface PasswordStrengthIndicatorProps {
  password: string;
}

interface StrengthLevel {
  label: string;
  score: number;
  color: string;
  bgColor: string;
}

export function PasswordStrengthIndicator({ password }: PasswordStrengthIndicatorProps) {
  const [strength, setStrength] = useState(0);
  const [strengthLabel, setStrengthLabel] = useState('');
  const [strengthLevels] = useState<StrengthLevel[]>([
    { label: 'Very Weak', score: 0, color: 'bg-red-500', bgColor: 'bg-red-900/30' },
    { label: 'Weak', score: 1, color: 'bg-orange-500', bgColor: 'bg-orange-900/30' },
    { label: 'Fair', score: 2, color: 'bg-yellow-500', bgColor: 'bg-yellow-900/30' },
    { label: 'Good', score: 3, color: 'bg-blue-500', bgColor: 'bg-blue-900/30' },
    { label: 'Strong', score: 4, color: 'bg-green-500', bgColor: 'bg-green-900/30' },
  ]);

  useEffect(() => {
    calculatePasswordStrength(password);
  }, [password]);

  const calculatePasswordStrength = (password: string) => {
    if (!password) {
      setStrength(0);
      setStrengthLabel('');
      return;
    }

    let score = 0;
    const checks = [
      password.length >= 8, // Length
      /[a-z]/.test(password), // Lowercase
      /[A-Z]/.test(password), // Uppercase
      /\d/.test(password), // Numbers
      /[@$!%*?&]/.test(password), // Special characters
      password.length >= 12, // Longer length bonus
    ];

    // Count how many checks pass
    score = checks.filter(Boolean).length;

    // Adjust score to fit within our 0-4 range
    const adjustedScore = Math.min(Math.floor(score * 4 / 6), 4);

    setStrength(adjustedScore);
    setStrengthLabel(strengthLevels[adjustedScore]?.label || '');
  };

  // Get the current strength level
  const currentLevel = strengthLevels[strength] || strengthLevels[0];

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs">
        <span className="text-text-secondary">Password Strength:</span>
        <span className={`font-medium ${
          strength === 0 ? 'text-red-400' :
          strength === 1 ? 'text-orange-400' :
          strength === 2 ? 'text-yellow-400' :
          strength === 3 ? 'text-blue-400' :
          'text-green-400'
        }`}>
          {strengthLabel}
        </span>
      </div>

      <div className="flex space-x-1">
        {[0, 1, 2, 3, 4].map((index) => (
          <motion.div
            key={index}
            className={`flex-1 h-1.5 rounded-full ${
              index <= strength ? currentLevel.color : 'bg-gray-700'
            }`}
            initial={{ width: 0 }}
            animate={{
              width: index <= strength ? '100%' : '20%',
              backgroundColor: index <= strength ?
                (index === 0 ? '#ef4444' :
                 index === 1 ? '#f97316' :
                 index === 2 ? '#eab308' :
                 index === 3 ? '#3b82f6' : '#22c55e') :
                '#374151'
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.05,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>
    </div>
  );
}
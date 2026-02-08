import { useState, useCallback } from 'react';

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function useFormValidation<T>(
  initialValue: T,
  validationRules: Record<string, (value: any, formData?: T) => string | null>
) {
  const [values, setValues] = useState<T>(initialValue);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = useCallback(
    (name: keyof T, value: any): string | null => {
      const validator = validationRules[name];
      if (!validator) return null;

      return validator(value, values);
    },
    [validationRules, values]
  );

  const validateAll = useCallback((): ValidationResult => {
    const newErrors: Record<string, string> = {};

    Object.keys(validationRules).forEach((fieldName) => {
      const field = fieldName as keyof T;
      const fieldValue = values[field];
      const error = validateField(field, fieldValue);

      if (error) {
        newErrors[fieldName] = error;
      }
    });

    const isValid = Object.keys(newErrors).length === 0;

    setErrors(newErrors);
    return { isValid, errors: newErrors };
  }, [values, validateField]);

  const handleChange = useCallback(
    (name: keyof T, value: any) => {
      setValues((prev) => ({
        ...prev,
        [name]: value,
      }));

      // Validate the field after change
      if (touched[name as string]) {
        const error = validateField(name, value);
        setErrors((prev) => ({
          ...prev,
          [name as string]: error || '',
        }));
      }
    },
    [validateField, touched]
  );

  const handleBlur = useCallback(
    (name: keyof T) => {
      setTouched((prev) => ({
        ...prev,
        [name as string]: true,
      }));

      const value = values[name];
      const error = validateField(name, value);
      setErrors((prev) => ({
        ...prev,
        [name as string]: error || '',
      }));
    },
    [values, validateField]
  );

  const resetForm = useCallback(() => {
    setValues(initialValue);
    setErrors({});
    setTouched({});
  }, [initialValue]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    resetForm,
    isValid: Object.keys(errors).length === 0,
  };
}

// Specific validation rules for signup form
export const signupValidationRules = {
  name: (value: string) => {
    if (!value) return 'Name is required';
    if (value.length < 2) return 'Name must be at least 2 characters';
    if (value.length > 50) return 'Name must be less than 50 characters';
    if (!/^[a-zA-Z\s'-]+$/.test(value)) return 'Name can only contain letters, spaces, hyphens, and apostrophes';
    return null;
  },
  email: (value: string) => {
    if (!value) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return 'Please enter a valid email address';
    if (value.length > 100) return 'Email must be less than 100 characters';
    return null;
  },
  password: (value: string) => {
    if (!value) return 'Password is required';
    if (value.length < 8) return 'Password must be at least 8 characters';
    if (value.length > 128) return 'Password must be less than 128 characters';

    const hasLowercase = /[a-z]/.test(value);
    const hasUppercase = /[A-Z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSpecialChar = /[@$!%*?&]/.test(value);

    if (!hasLowercase || !hasUppercase || !hasNumber || !hasSpecialChar) {
      return 'Password must contain uppercase, lowercase, number, and special character';
    }

    return null;
  },
  confirmPassword: (value: string, formData?: { password: string }) => {
    if (!value) return 'Please confirm your password';
    if (formData && value !== formData.password) return "Passwords don't match";
    return null;
  },
};

// Specific validation rules for login form
export const loginValidationRules = {
  email: (value: string) => {
    if (!value) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return 'Please enter a valid email address';
    return null;
  },
  password: (value: string) => {
    if (!value) return 'Password is required';
    if (value.length < 1) return 'Password is required';
    return null;
  },
};

// Specific validation rules for task form
export const taskValidationRules = {
  title: (value: string) => {
    if (!value) return 'Task title is required';
    if (value.length < 1) return 'Task title is required';
    if (value.length > 200) return 'Task title must be less than 200 characters';
    return null;
  },
  description: (value: string) => {
    if (value && value.length > 1000) return 'Description must be less than 1000 characters';
    return null;
  },
};
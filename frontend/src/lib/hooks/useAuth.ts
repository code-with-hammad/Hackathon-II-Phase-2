import { useState, useCallback } from 'react';
import { authApi } from '@/lib/api';
import { useAuthContext } from '@/lib/auth';
import { User } from '@/types';

export const useAuthHook = () => {
  const authContext = useAuthContext();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await authApi.login(email, password);
      const { user_id, email: userEmail, token } = response.data;

      const user: User = { id: user_id, email: userEmail };

      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', token);
        localStorage.setItem('auth_user', JSON.stringify(user));
      }

      // Update auth context (would be handled by provider)
      return { user, token };
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.error || 'Login failed. Please try again.';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(
    async (email: string, password: string, confirmPassword: string) => {
      setIsLoading(true);
      setError(null);

      if (password !== confirmPassword) {
        setError("Passwords don't match");
        setIsLoading(false);
        throw new Error("Passwords don't match");
      }

      try {
        const response = await authApi.signup(email, password);
        const { user_id, email: userEmail, token } = response.data;

        const user: User = { id: user_id, email: userEmail };

        if (typeof window !== 'undefined') {
          localStorage.setItem('auth_token', token);
          localStorage.setItem('auth_user', JSON.stringify(user));
        }

        return { user, token };
      } catch (err: any) {
        const errorMessage =
          err.response?.data?.error || 'Signup failed. Please try again.';
        setError(errorMessage);
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const logout = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
    }
    // Redirect would be handled by caller
  }, []);

  return {
    ...authContext,
    isLoading,
    error,
    login,
    signup,
    logout,
  };
};

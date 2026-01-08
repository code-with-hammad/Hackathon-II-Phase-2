import { createContext, useContext } from 'react';
import { AuthState, User } from '@/types';

export const AuthContext = createContext<AuthState | null>(null);

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};

// Initialize auth state from localStorage
export const initializeAuthState = (): AuthState => {
  if (typeof window === 'undefined') {
    return {
      user: null,
      token: null,
      isLoading: false,
      isAuthenticated: false,
      error: null,
    };
  }

  const savedToken = localStorage.getItem('auth_token');
  const savedUser = localStorage.getItem('auth_user');

  if (savedToken && savedUser) {
    try {
      return {
        user: JSON.parse(savedUser),
        token: savedToken,
        isLoading: false,
        isAuthenticated: true,
        error: null,
      };
    } catch (e) {
      console.error('Failed to parse auth user from localStorage', e);
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
    }
  }

  return {
    user: null,
    token: null,
    isLoading: false,
    isAuthenticated: false,
    error: null,
  };
};

// Save auth state to localStorage
export const saveAuthState = (user: User, token: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify(user));
  }
};

// Clear auth state from localStorage
export const clearAuthState = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  }
};

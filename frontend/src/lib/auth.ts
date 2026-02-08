import { createContext, useContext } from 'react';
import { AuthState, User } from '@/types';
import { createAuthClient } from 'better-auth/react';

// Initialize the Better Auth client
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000',
  // The client will connect to the Better Auth server
});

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

import { apiClient } from './api-client';

// Custom API utility functions for our backend
export const customAuthAPI = {
  // Login user
  login: async (email: string, password: string) => {
    try {
      console.log('API Client login called with:', { email }); // Debug log
      const response = await apiClient.login({ email, password });
      console.log('API Client login response:', response); // Debug log

      // Check if response is empty or has success flag and proper data
      if (!response || (typeof response === 'object' && Object.keys(response).length === 0)) {
        return {
          data: null,
          error: {
            message: 'Empty response received from server. Backend may not be running or accessible. Please check that the backend is running and accessible.'
          }
        };
      }

      if (response && response.success === true && response.token && response.user_id) {
        // Save auth state locally
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth_token', response.token);
          localStorage.setItem('auth_user', JSON.stringify({
            id: response.user_id,
            email: response.email,
            name: response.name
          }));
          console.log('Auth data saved to localStorage'); // Debug log
        }

        return {
          token: response.token,
          user: {
            id: response.user_id,
            email: response.email,
            full_name: response.name
          }
        };
      } else {
        // Response doesn't contain valid auth data, return error
        console.error('Login response missing required data:', response);

        // Check if response is empty object
        if (response && typeof response === 'object' && Object.keys(response).length === 0) {
          return {
            data: null,
            error: {
              message: 'Login response is empty. The server may not be responding correctly. Please check that the backend is running and accessible.'
            }
          };
        }

        return {
          data: null,
          error: {
            message: response?.message || response?.error || response?.detail || 'Invalid response from login endpoint'
          }
        };
      }
    } catch (error: any) {
      console.error('Custom auth login error:', error);
      // Ensure we handle both error formats consistently
      return {
        data: null,
        error: {
          message: error.message || error.detail?.message || error.detail || error.error || 'Login failed'
        }
      };
    }
  },

  // Signup user
  signup: async (name: string, email: string, password: string) => {
    try {
      console.log('API Client signup called with:', { name, email }); // Debug log
      const response = await apiClient.signup({ name, email, password });
      console.log('API Client signup response:', response); // Debug log

      // Check if response is empty or has success flag and proper data
      if (!response || (typeof response === 'object' && Object.keys(response).length === 0)) {
        return {
          data: null,
          error: {
            message: 'Empty response received from server. Backend may not be running or accessible. Please check that the backend is running and accessible.'
          }
        };
      }

      if (response && response.success === true && response.token && response.user_id) {
        // Save auth state locally
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth_token', response.token);
          localStorage.setItem('auth_user', JSON.stringify({
            id: response.user_id,
            email: response.email,
            name: response.name
          }));
          console.log('Auth data saved to localStorage'); // Debug log
        }

        return {
          token: response.token,
          user: {
            id: response.user_id,
            email: response.email,
            full_name: response.name
          }
        };
      } else {
        // Response doesn't contain valid auth data, return error
        console.error('Signup response missing required data:', response);

        // Check if response is empty object
        if (response && typeof response === 'object' && Object.keys(response).length === 0) {
          return {
            data: null,
            error: {
              message: 'Signup response is empty. The server may not be responding correctly. Please check that the backend is running and accessible.'
            }
          };
        }

        return {
          data: null,
          error: {
            message: response.message || response.error || response.detail || 'Invalid response from signup endpoint'
          }
        };
      }
    } catch (error: any) {
      console.error('Custom auth signup error:', error);
      // Ensure we handle both error formats consistently
      return {
        data: null,
        error: {
          message: error.message || error.detail?.message || error.detail || error.error || 'Signup failed'
        }
      };
    }
  },

  // Logout user
  logout: async () => {
    try {
      await apiClient.logout();
      return { error: null };
    } catch (error: any) {
      console.error('Custom auth logout error:', error);
      return {
        error: {
          message: error.message || error.detail || 'Logout failed'
        }
      };
    }
  },

  // Get current session (check if user is authenticated)
  getSession: async () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      const user = localStorage.getItem('auth_user');

      if (token && user) {
        try {
          const parsedUser = JSON.parse(user);
          return {
            data: {
              user: parsedUser,
              token
            },
            error: null
          };
        } catch (e) {
          console.error('Failed to parse user from localStorage', e);
          // Clear invalid data
          localStorage.removeItem('auth_token');
          localStorage.removeItem('auth_user');
          return { data: null, error: { message: 'Invalid session' } };
        }
      }
    }

    return { data: null, error: { message: 'No active session' } };
  },
};

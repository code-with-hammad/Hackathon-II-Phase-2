import { customAuthAPI } from './auth';

/**
 * Validates if the stored auth token is still valid by attempting to get user session
 */
export const validateStoredToken = async (): Promise<boolean> => {
  try {
    // Check if token exists in localStorage
    const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;
    const user = typeof window !== 'undefined' ? localStorage.getItem('auth_user') : null;

    if (!token || !user) {
      return false;
    }

    // Try to verify the token by checking if it has a valid JWT format
    try {
      // Split the token to check if it has the correct JWT format (header.payload.signature)
      const parts = token.split('.');
      if (parts.length !== 3) {
        // Token is not in proper JWT format, clear invalid auth data
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('auth_user');
        }
        return false;
      }

      // Check if the token has expired by decoding the payload
      const payload = parts[1];
      // Add padding if needed
      let base64Payload = payload.replace(/-/g, '+').replace(/_/g, '/');
      while (base64Payload.length % 4) {
        base64Payload += '=';
      }

      const decodedPayload = JSON.parse(atob(base64Payload));

      // Check if token has expired (exp claim)
      const currentTime = Math.floor(Date.now() / 1000);
      if (decodedPayload.exp && decodedPayload.exp < currentTime) {
        // Token has expired, clear auth data
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token');
          localStorage.removeItem('auth_user');
        }
        return false;
      }

      // Token exists, is properly formatted, and hasn't expired
      return true;
    } catch (e) {
      console.error('Error decoding token:', e);
      // If there's an error decoding the token, clear invalid auth data
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
      }
      return false;
    }
  } catch (error) {
    console.error('Error validating stored token:', error);
    // If there's an error validating the token, clear the stored auth state
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
    }
    return false;
  }
};

/**
 * Clears the stored authentication state
 */
export const clearStoredAuth = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  }
};
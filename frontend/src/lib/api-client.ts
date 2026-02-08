import { User } from '@/types';

interface LoginCredentials {
  email: string;
  password: string;
}

interface SignupData {
  email: string;
  password: string;
  name: string;
}

interface ApiResponse<T> {
  success: boolean;
  user_id: number;
  email: string;
  name: string;
  token: string;
}

class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
    console.log('API Client initialized with base URL:', this.baseUrl); // Debug log
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    console.log('Making request to:', url); // Debug log
    console.log('Request options:', options); // Debug log

    // Ensure we're sending the right headers
    const fetchOptions: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; NextJS)',
        ...options.headers,
      },
      // Add credentials to allow cookies and authentication to pass through
      credentials: 'include',
      // Ensure mode is cors for cross-origin requests
      mode: 'cors',
    };

    try {
      const response = await fetch(url, fetchOptions);

      console.log('Response status:', response.status); // Debug log
      console.log('Response headers:', response.headers); // Debug log

      // Check if response is ok
      if (!response.ok) {
        let errorData = {};
        try {
          const responseText = await response.text(); // Get raw text first

          // Check if response text is empty or just whitespace
          if (!responseText || responseText.trim() === '') {
            errorData = {
              detail: `HTTP error ${response.status}`,
              message: response.statusText || `Error ${response.status}`,
              error: `HTTP ${response.status}`
            };
          } else {
            // Try to parse as JSON
            try {
              errorData = JSON.parse(responseText);
              // Ensure errorData is an object with proper structure
              if (typeof errorData !== 'object') {
                errorData = {
                  detail: errorData,
                  message: String(errorData),
                  error: `HTTP ${response.status}`
                };
              }
            } catch (parseError) {
              // If JSON parsing fails, create an error object from the text
              errorData = {
                detail: responseText,
                message: responseText,
                error: `HTTP ${response.status}`
              };
            }
          }
        } catch (e) {
          // If response reading fails, create a generic error
          errorData = {
            detail: `HTTP error ${response.status}`,
            message: response.statusText || `Error ${response.status}`,
            error: `HTTP ${response.status}`
          };
        }

        console.error('API Error:', errorData); // Debug log
        // Handle various backend error formats: {detail: "..."}, {message: "..."}, {error: "..."}

        // Extract the actual error data from the detail field if it exists
        let errorMessage = '';
        if (errorData.detail && typeof errorData.detail === 'object') {
          // If detail is an object, extract the message from it
          errorMessage = errorData.detail.message || errorData.detail.error || errorData.detail.success || `HTTP error ${response.status}`;
        } else {
          errorMessage = errorData.message || errorData.detail || errorData.error || `HTTP error ${response.status}`;
        }

        throw new Error(errorMessage);
      }

      // For successful responses, try to parse JSON
      let responseData = {};
      try {
        // Check if response body is empty before trying to parse JSON
        const responseText = await response.text();

        if (!responseText || responseText.trim() === '') {
          console.error(`Received empty response for ${options.method} ${endpoint}`);
          // Return an empty object instead of throwing an error, to match expected behavior
          return {} as T;
        } else {
          // Parse the JSON response
          try {
            responseData = JSON.parse(responseText);
            console.log('Response data:', responseData); // Debug log
          } catch (parseError) {
            console.error(`Failed to parse JSON response:`, responseText);
            // If JSON parsing fails, throw an error to indicate the issue
            throw new Error(`Invalid JSON response from server for ${options.method} ${endpoint}. Received: ${responseText.substring(0, 100)}...`);
          }
        }
      } catch (e) {
        console.error('Error reading response:', e);
        // If there's an error reading the response, return an empty object
        return {} as T;
      }

      return responseData as T;
    } catch (error) {
      console.error('Network error or fetch failed:', error);
      throw error;
    }
  }

  async login(credentials: LoginCredentials): Promise<ApiResponse<User>> {
    console.log('Attempting login with:', credentials); // Debug log
    return this.request<ApiResponse<User>>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async signup(data: SignupData): Promise<ApiResponse<User>> {
    console.log('Attempting signup with:', data); // Debug log
    console.log('Base URL being used:', this.baseUrl); // Additional debug log
    return this.request<ApiResponse<User>>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async logout(): Promise<void> {
    // For this backend, logout is client-side only
    // Clear local storage and return
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
    }
  }

  async getProfile(token: string): Promise<User> {
    // This would be implemented if there's a profile endpoint
    // For now, we'll return the user from localStorage
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('auth_user');
      if (savedUser) {
        return JSON.parse(savedUser);
      }
    }
    throw new Error('User not found');
  }
}

export const apiClient = new ApiClient();
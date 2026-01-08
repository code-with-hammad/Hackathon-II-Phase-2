import axios, { AxiosInstance, AxiosError } from 'axios';

// Create axios instance
const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export const api: AxiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Attach JWT token to all requests
api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Response interceptor: Handle errors and token expiration
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

// API endpoints
export const authApi = {
  signup: (email: string, password: string) =>
    api.post('/auth/signup', { email, password }),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
};

export const taskApi = {
  getTasks: (userId: string) => api.get(`/api/users/${userId}/tasks`),
  createTask: (userId: string, data: { title: string; description?: string }) =>
    api.post(`/api/users/${userId}/tasks`, data),
  updateTask: (userId: string, taskId: string, data: { title: string; description?: string }) =>
    api.put(`/api/users/${userId}/tasks/${taskId}`, data),
  deleteTask: (userId: string, taskId: string) =>
    api.delete(`/api/users/${userId}/tasks/${taskId}`),
  toggleComplete: (userId: string, taskId: string, completed: boolean) =>
    api.patch(`/api/users/${userId}/tasks/${taskId}/complete`, { completed }),
};

export default api;

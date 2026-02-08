import axios, { AxiosInstance, AxiosError } from 'axios';

// Create axios instance
const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

console.log('API Base URL:', baseURL); // Debug log

export const api: AxiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // Add timeout to prevent hanging requests
});

// Mock data for development without backend
let mockTasks: any[] = [
  {
    id: 1,
    user_id: 1,
    title: 'Sample Task',
    description: 'This is a sample task to demonstrate the functionality',
    completed: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    user_id: 1,
    title: 'Learn React',
    description: 'Study React concepts and best practices',
    completed: true,
    created_at: new Date(Date.now() - 86400000).toISOString(), // yesterday
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
];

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
  (response) => {
    // Log successful responses for debugging
    console.log('API Response:', response.config.url, response.status, response.data);
    return response;
  },
  (error: any) => {
    console.error('API Error:', error.config?.url, error.response?.status, error.message);

    // If there's a network error (backend not available), handle with mock data
    if (!error.response) {
      const url = error.config?.url;
      const method = error.config?.method;

      // Only simulate responses for task-related endpoints when backend is unreachable
      if (url?.includes('/api/users/') && url?.includes('/tasks')) {
        if (method === 'GET') {
          // Simulate getTasks
          const userIdFromUrl = parseInt(url.split('/')[2]) || 1; // Extract user ID from URL
          return Promise.resolve({
            data: mockTasks.filter(task => task.user_id === userIdFromUrl),
            status: 200,
            statusText: 'OK',
            headers: {},
            config: error.config,
          });
        } else if (method === 'POST') {
          // Simulate createTask
          const userIdFromUrl = parseInt(url.split('/')[2]) || 1; // Extract user ID from URL
          const requestData = typeof error.config?.data === 'string' ? JSON.parse(error.config.data) : error.config?.data;
          const newTask = {
            id: Math.floor(Date.now() / 1000), // Use numeric ID
            user_id: userIdFromUrl,
            title: requestData?.title || 'Mock Task',
            description: requestData?.description || '',
            completed: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };

          mockTasks.push(newTask);

          return Promise.resolve({
            data: newTask,
            status: 200,
            statusText: 'OK',
            headers: {},
            config: error.config,
          });
        } else if (method === 'PUT') {
          // Simulate updateTask
          const userIdFromUrl = parseInt(url.split('/')[2]) || 1; // Extract user ID from URL
          const taskId = parseInt(url.split('/')[4]) || 1; // Extract task ID from URL
          const requestData = typeof error.config?.data === 'string' ? JSON.parse(error.config.data) : error.config?.data;

          const taskIndex = mockTasks.findIndex(task => task.id === taskId && task.user_id === userIdFromUrl);
          if (taskIndex !== -1) {
            mockTasks[taskIndex] = {
              ...mockTasks[taskIndex],
              title: requestData?.title || mockTasks[taskIndex].title,
              description: requestData?.description || mockTasks[taskIndex].description,
              updated_at: new Date().toISOString(),
            };

            return Promise.resolve({
              data: mockTasks[taskIndex],
              status: 200,
              statusText: 'OK',
              headers: {},
              config: error.config,
            });
          }
        } else if (method === 'DELETE') {
          // Simulate deleteTask
          const userIdFromUrl = parseInt(url.split('/')[2]) || 1; // Extract user ID from URL
          const taskId = parseInt(url.split('/')[4]) || 1; // Extract task ID from URL

          const initialLength = mockTasks.length;
          mockTasks = mockTasks.filter(task => !(task.id === taskId && task.user_id === userIdFromUrl));

          return Promise.resolve({
            data: { success: initialLength > mockTasks.length },
            status: 200,
            statusText: 'OK',
            headers: {},
            config: error.config,
          });
        } else if (url?.includes('/complete') && method === 'PATCH') {
          // Simulate toggleComplete
          const userIdFromUrl = parseInt(url.split('/')[2]) || 1; // Extract user ID from URL
          const taskId = parseInt(url.split('/')[4]) || 1; // Extract task ID from URL
          const requestData = typeof error.config?.data === 'string' ? JSON.parse(error.config.data) : error.config?.data;
          const completed = requestData?.completed ?? false;

          const taskIndex = mockTasks.findIndex(task => task.id === taskId && task.user_id === userIdFromUrl);
          if (taskIndex !== -1) {
            mockTasks[taskIndex] = {
              ...mockTasks[taskIndex],
              completed: completed,
              updated_at: new Date().toISOString(),
            };

            return Promise.resolve({
              data: mockTasks[taskIndex],
              status: 200,
              statusText: 'OK',
              headers: {},
              config: error.config,
            });
          }
        }
      }

      // For auth endpoints, don't simulate - return proper error
      if (url?.includes('/auth/')) {
        console.error('Auth API network error:', error.message);
        return Promise.reject(error);
      }
    }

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
  getTasks: (userId: string | number) => api.get(`/api/${userId}/tasks`),
  createTask: (userId: string | number, data: { title: string; description?: string }) =>
    api.post(`/api/${userId}/tasks`, data),
  updateTask: (userId: string | number, taskId: string | number, data: { title: string; description?: string }) =>
    api.put(`/api/${userId}/tasks/${taskId}`, data),
  deleteTask: (userId: string | number, taskId: string | number) =>
    api.delete(`/api/${userId}/tasks/${taskId}`),
  toggleComplete: (userId: string | number, taskId: string | number, completed: boolean) =>
    api.patch(`/api/${userId}/tasks/${taskId}/complete`, { completed }),
};

export default api;

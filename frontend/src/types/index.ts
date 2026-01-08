// User & Authentication Types
export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface SignupFormData {
  email: string;
  password: string;
  confirmPassword: string;
}

// Task Types
export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  editingId: string | null;
  filter: {
    showCompleted: boolean;
    searchTerm: string;
  };
}

export interface TaskFormData {
  title: string;
  description?: string;
}

// UI State Types
export interface UIState {
  showCreateModal: boolean;
  showDeleteConfirmModal: boolean;
  deleteConfirmTaskId: string | null;
  toastMessage: string | null;
  toastType: 'success' | 'error' | 'info';
}

// API Response Types
export interface AuthResponse {
  user_id: string;
  email: string;
  token: string;
}

export interface TaskResponse {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface ErrorResponse {
  error: string;
}

// Hook Types
export interface UseAuthReturn {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, confirmPassword: string) => Promise<void>;
  logout: () => void;
}

export interface UseTasksReturn {
  tasks: Task[];
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  fetchTasks: (userId: string) => Promise<void>;
  createTask: (userId: string, data: TaskFormData) => Promise<void>;
  updateTask: (userId: string, taskId: string, data: TaskFormData) => Promise<void>;
  deleteTask: (userId: string, taskId: string) => Promise<void>;
  toggleComplete: (userId: string, taskId: string, completed: boolean) => Promise<void>;
}

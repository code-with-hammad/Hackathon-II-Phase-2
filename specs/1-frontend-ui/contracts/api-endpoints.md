# API Contracts: Frontend Integration Points

**Date**: 2026-01-08
**Feature**: Frontend UI for Phase II Todo Web App
**Purpose**: Document all API endpoints that frontend calls; ensures backend and frontend teams align on contracts

---

## Base URL

**Development**: `http://localhost:8000`
**Production**: `https://api.{domain}.com` (TBD)

---

## Authentication Endpoints

### POST /auth/signup
Register new user account

**Request**:
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123"
}
```

**Response (201 - Created)**:
```json
{
  "user_id": "uuid-string",
  "email": "user@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (409 - Conflict)**:
```json
{
  "error": "Email already registered"
}
```

**Response (400 - Bad Request)**:
```json
{
  "error": "Invalid email format" or "Password must be at least 8 characters"
}
```

**Frontend Handling**:
- 201: Store user_id, email, token in AuthContext; store token in localStorage; redirect to /tasks
- 409: Display error "Email already registered"; suggest login instead
- 400: Display validation error message next to field

**Frontend Implementation**:
```typescript
// In AuthContext or useAuth hook
const signup = async (email: string, password: string) => {
  const response = await api.post('/auth/signup', { email, password });
  const { user_id, email: userEmail, token } = response.data;

  setAuthState({
    user: { id: user_id, email: userEmail },
    token,
    isAuthenticated: true,
  });

  localStorage.setItem('auth_token', token);
  localStorage.setItem('auth_user', JSON.stringify({ id: user_id, email: userEmail }));

  // Navigate to /tasks
  router.push('/tasks');
};
```

---

### POST /auth/login
Authenticate existing user

**Request**:
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123"
}
```

**Response (200 - OK)**:
```json
{
  "user_id": "uuid-string",
  "email": "user@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (401 - Unauthorized)**:
```json
{
  "error": "Invalid email or password"
}
```

**Frontend Handling**:
- 200: Same as signup success
- 401: Display error "Invalid email or password"; do NOT reveal whether email exists (security)

**Frontend Implementation**:
```typescript
const login = async (email: string, password: string) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    const { user_id, email: userEmail, token } = response.data;

    // Same as signup
    setAuthState({ user: { id: user_id, email: userEmail }, token, isAuthenticated: true });
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify({ id: user_id, email: userEmail }));

    router.push('/tasks');
  } catch (error) {
    if (error.response?.status === 401) {
      setError('Invalid email or password');
    }
  }
};
```

---

## Task Endpoints

All task endpoints require Authorization header:

```
Authorization: Bearer {token}
```

If token is missing or invalid, return 401. If token is valid but user accesses another user's task, return 403.

### GET /api/users/{user_id}/tasks
Fetch all tasks for authenticated user

**Request Headers**:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 - OK)**:
```json
[
  {
    "id": "uuid-1",
    "user_id": "user-123",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "created_at": "2026-01-08T10:00:00Z",
    "updated_at": "2026-01-08T10:00:00Z"
  },
  {
    "id": "uuid-2",
    "user_id": "user-123",
    "title": "Write report",
    "description": null,
    "completed": true,
    "created_at": "2026-01-07T14:30:00Z",
    "updated_at": "2026-01-08T09:15:00Z"
  }
]
```

**Response (401 - Unauthorized)**:
```json
{
  "error": "Unauthorized"
}
```

**Frontend Handling**:
- 200: Map response to Task model; store in TaskState.tasks
- 401: Clear token; redirect to /login

**Frontend Implementation**:
```typescript
const fetchTasks = async (userId: string) => {
  setTaskState(prev => ({ ...prev, isLoading: true }));

  try {
    const response = await api.get(`/api/users/${userId}/tasks`);

    // Remove user_id from each task for security (frontend only needs id, title, etc.)
    const tasks = response.data.map(task => ({
      id: task.id,
      title: task.title,
      description: task.description,
      completed: task.completed,
      created_at: task.created_at,
      updated_at: task.updated_at,
    }));

    setTaskState(prev => ({ ...prev, tasks, isLoading: false }));
  } catch (error) {
    if (error.response?.status === 401) {
      // Token expired
      setAuthState(initialAuthState);
      router.push('/login');
    } else {
      setTaskState(prev => ({ ...prev, error: 'Failed to load tasks', isLoading: false }));
    }
  }
};
```

---

### POST /api/users/{user_id}/tasks
Create new task

**Request Headers**:
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body**:
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

**Response (201 - Created)**:
```json
{
  "id": "uuid-new-1",
  "user_id": "user-123",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-01-08T10:30:00Z",
  "updated_at": "2026-01-08T10:30:00Z"
}
```

**Response (400 - Bad Request)**:
```json
{
  "error": "Title is required"
}
```

**Response (401 - Unauthorized)**:
```json
{
  "error": "Unauthorized"
}
```

**Frontend Handling**:
- 201: Add new task to TaskState.tasks; close modal; show success toast
- 400: Display validation error
- 401: Redirect to /login

**Frontend Implementation**:
```typescript
const createTask = async (userId: string, data: TaskFormData) => {
  setTaskState(prev => ({ ...prev, isSaving: true }));

  try {
    const response = await api.post(`/api/users/${userId}/tasks`, {
      title: data.title,
      description: data.description || '',
    });

    const newTask = {
      id: response.data.id,
      title: response.data.title,
      description: response.data.description,
      completed: response.data.completed,
      created_at: response.data.created_at,
      updated_at: response.data.updated_at,
    };

    setTaskState(prev => ({
      ...prev,
      tasks: [newTask, ...prev.tasks],
      isSaving: false,
      error: null,
    }));

    setUIState(prev => ({ ...prev, showCreateModal: false }));
    showToast('Task created successfully', 'success');
  } catch (error) {
    if (error.response?.status === 400) {
      setTaskState(prev => ({ ...prev, error: error.response.data.error, isSaving: false }));
    } else if (error.response?.status === 401) {
      router.push('/login');
    }
  }
};
```

---

### GET /api/users/{user_id}/tasks/{id}
Fetch single task (optional; can be omitted if list fetch is sufficient)

**Request Headers**:
```
Authorization: Bearer {token}
```

**Response (200 - OK)**:
```json
{
  "id": "uuid-1",
  "user_id": "user-123",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "created_at": "2026-01-08T10:00:00Z",
  "updated_at": "2026-01-08T10:00:00Z"
}
```

**Response (403 - Forbidden)**:
```json
{
  "error": "Forbidden"
}
```

**Response (404 - Not Found)**:
```json
{
  "error": "Task not found"
}
```

**Frontend Use Case**: Pre-fill edit form with current task data when user clicks Edit

---

### PUT /api/users/{user_id}/tasks/{id}
Update existing task

**Request Headers**:
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body**:
```json
{
  "title": "Buy groceries and cook",
  "description": "Milk, eggs, bread, chicken"
}
```

**Response (200 - OK)**:
```json
{
  "id": "uuid-1",
  "user_id": "user-123",
  "title": "Buy groceries and cook",
  "description": "Milk, eggs, bread, chicken",
  "completed": false,
  "created_at": "2026-01-08T10:00:00Z",
  "updated_at": "2026-01-08T10:45:00Z"
}
```

**Response (400 - Bad Request)**:
```json
{
  "error": "Title is required"
}
```

**Response (403 - Forbidden)**:
```json
{
  "error": "Forbidden"
}
```

**Response (404 - Not Found)**:
```json
{
  "error": "Task not found"
}
```

**Response (401 - Unauthorized)**:
```json
{
  "error": "Unauthorized"
}
```

**Frontend Handling**:
- 200: Update task in TaskState.tasks; show success toast
- 400: Display validation error
- 403/404/401: Handle as per global error handler

**Frontend Implementation**:
```typescript
const updateTask = async (userId: string, taskId: string, data: TaskFormData) => {
  setTaskState(prev => ({ ...prev, isSaving: true, editingId: taskId }));

  try {
    const response = await api.put(`/api/users/${userId}/tasks/${taskId}`, {
      title: data.title,
      description: data.description || '',
    });

    const updatedTask = {
      id: response.data.id,
      title: response.data.title,
      description: response.data.description,
      completed: response.data.completed,
      created_at: response.data.created_at,
      updated_at: response.data.updated_at,
    };

    setTaskState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === taskId ? updatedTask : t),
      isSaving: false,
      editingId: null,
      error: null,
    }));

    showToast('Task updated successfully', 'success');
  } catch (error) {
    setTaskState(prev => ({ ...prev, isSaving: false, editingId: null, error: error.response?.data?.error || 'Update failed' }));
  }
};
```

---

### PATCH /api/users/{user_id}/tasks/{id}/complete
Toggle task completion status

**Request Headers**:
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body**:
```json
{
  "completed": true
}
```

**Response (200 - OK)**:
```json
{
  "id": "uuid-1",
  "completed": true
}
```

**Response (403 - Forbidden)**:
```json
{
  "error": "Forbidden"
}
```

**Response (404 - Not Found)**:
```json
{
  "error": "Task not found"
}
```

**Response (401 - Unauthorized)**:
```json
{
  "error": "Unauthorized"
}
```

**Frontend Handling**:
- 200: Update task.completed in TaskState.tasks; no toast (quick action)
- 403/404/401: Show error toast; revert checkbox state

**Frontend Implementation**:
```typescript
const toggleComplete = async (userId: string, taskId: string, completed: boolean) => {
  // Optimistic update
  setTaskState(prev => ({
    ...prev,
    tasks: prev.tasks.map(t =>
      t.id === taskId ? { ...t, completed } : t
    ),
  }));

  try {
    await api.patch(`/api/users/${userId}/tasks/${taskId}/complete`, { completed });
    // Success; optimistic update was correct
  } catch (error) {
    // Revert optimistic update
    setTaskState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t =>
        t.id === taskId ? { ...t, completed: !completed } : t
      ),
      error: 'Failed to update task completion',
    }));
  }
};
```

---

### DELETE /api/users/{user_id}/tasks/{id}
Delete task

**Request Headers**:
```
Authorization: Bearer {token}
```

**Response (204 - No Content)**:
(empty body)

**Response (403 - Forbidden)**:
```json
{
  "error": "Forbidden"
}
```

**Response (404 - Not Found)**:
```json
{
  "error": "Task not found"
}
```

**Response (401 - Unauthorized)**:
```json
{
  "error": "Unauthorized"
}
```

**Frontend Handling**:
- 204: Remove task from TaskState.tasks; show success toast; close confirmation modal
- 403/404/401: Show error toast; keep task in list

**Frontend Implementation**:
```typescript
const deleteTask = async (userId: string, taskId: string) => {
  setTaskState(prev => ({ ...prev, isSaving: true, editingId: taskId }));

  try {
    await api.delete(`/api/users/${userId}/tasks/${taskId}`);

    setTaskState(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== taskId),
      isSaving: false,
      editingId: null,
    }));

    setUIState(prev => ({
      ...prev,
      showDeleteConfirmModal: false,
      deleteConfirmTaskId: null,
    }));

    showToast('Task deleted', 'success');
  } catch (error) {
    setTaskState(prev => ({
      ...prev,
      isSaving: false,
      editingId: null,
      error: 'Failed to delete task',
    }));
  }
};
```

---

## Global Error Handling

### API Client Interceptor

All API requests go through centralized client (`lib/api.ts`):

```typescript
// Interceptor: Attach JWT to every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor: Handle responses and errors
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### Error Message Mapping

| Status | Generic Message | Specific Message (if provided) |
|--------|-----------------|-------------------------------|
| 400 | "Invalid input" | From `error.response.data.error` |
| 401 | "Your session has expired. Please log in again." | Auto-redirect to /login |
| 403 | "You do not have permission." | From `error.response.data.error` |
| 404 | "Not found" | From `error.response.data.error` |
| 409 | "Duplicate email or other conflict" | From `error.response.data.error` |
| 500 | "Something went wrong. Please try again later." | From `error.response.data.error` (not user-facing) |
| Network error | "Network error. Please check your connection." | Generic (no backend details) |

---

## CORS Requirements

Backend MUST configure CORS to allow:

**Development**:
```
Origin: http://localhost:3000
Methods: GET, POST, PUT, PATCH, DELETE
Headers: Content-Type, Authorization
```

**Production**:
```
Origin: https://todo.{domain}.com
Methods: GET, POST, PUT, PATCH, DELETE
Headers: Content-Type, Authorization
```

---

## Rate Limiting (Future)

No rate limiting required for MVP. Recommended for Phase II.1:
- 100 requests per minute per user (per IP)
- 429 Too Many Requests response with Retry-After header

---

## Versioning Strategy

API version is implicit (v1). If breaking changes needed:
- Use `/api/v2/users/{user_id}/tasks` for new versions
- Support both v1 and v2 during transition
- Deprecate v1 after 6 months notice

---

**Status**: ✅ Complete
**Ready for Backend Implementation**: ✅ Yes
**Ready for Frontend Implementation**: ✅ Yes


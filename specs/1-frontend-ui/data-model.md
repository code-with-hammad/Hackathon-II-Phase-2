# Frontend Data Model

**Date**: 2026-01-08
**Feature**: Frontend UI for Phase II Todo Web App
**Purpose**: Define frontend-only state entities, validation rules, and state transitions

---

## State Entities

### User State

Frontend represents authenticated user context:

```typescript
interface User {
  id: string;              // Unique identifier (from JWT claims)
  email: string;           // User email (from JWT claims)
  name?: string;           // Display name (optional)
}

interface AuthState {
  user: User | null;       // Current authenticated user (null if not logged in)
  token: string | null;    // JWT token (stored in localStorage)
  isLoading: boolean;      // True during signup/login API call
  isAuthenticated: boolean;// True if user and token present
  error: string | null;    // Error message from auth attempt (e.g., "Invalid email or password")
}
```

**Initial State**:
```typescript
const initialAuthState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  isAuthenticated: false,
  error: null,
};
```

**State Transitions**:
1. **Signup Initiated**: isLoading = true
2. **Signup Success**: user, token set; isAuthenticated = true; isLoading = false
3. **Signup Error**: error set; isLoading = false; user null
4. **Login Initiated**: isLoading = true
5. **Login Success**: user, token set; isAuthenticated = true; isLoading = false
6. **Login Error**: error set; isLoading = false; user null
7. **Token Expired (401)**: token cleared; user null; isAuthenticated = false; redirect to /login
8. **Logout**: user = null; token = null; isAuthenticated = false

---

### Task State

Frontend represents collection of user's tasks:

```typescript
interface Task {
  id: string;              // Unique identifier (UUID from backend)
  title: string;           // Task title (1-100 characters)
  description?: string;    // Optional task description (0-500 characters)
  completed: boolean;      // Completion status (default: false)
  created_at: string;      // ISO 8601 timestamp (UTC)
  updated_at: string;      // ISO 8601 timestamp (UTC)
}

interface TaskState {
  tasks: Task[];           // All tasks for authenticated user
  isLoading: boolean;      // True during initial fetch
  isSaving: boolean;       // True during create/update/delete
  error: string | null;    // Error message from task operation
  editingId: string | null;// ID of task being edited (if any)
  filter: {
    showCompleted: boolean;// Show/hide completed tasks
    searchTerm: string;    // Filter by title/description (empty = all)
  };
}
```

**Initial State**:
```typescript
const initialTaskState: TaskState = {
  tasks: [],
  isLoading: false,
  isSaving: false,
  error: null,
  editingId: null,
  filter: {
    showCompleted: true,
    searchTerm: '',
  },
};
```

**State Transitions**:

| Operation | Before | After |
|-----------|--------|-------|
| Fetch tasks initiated | `isLoading: false` | `isLoading: true` |
| Fetch success | `isLoading: true` | `tasks: [...], isLoading: false` |
| Fetch error | `isLoading: true` | `error: "...", isLoading: false` |
| Create initiated | `isSaving: false` | `isSaving: true` |
| Create success | `isSaving: true` | `tasks: [..., newTask], isSaving: false, error: null` |
| Create error | `isSaving: true` | `error: "...", isSaving: false` |
| Update initiated | `isSaving: false, editingId: null` | `isSaving: true, editingId: taskId` |
| Update success | `isSaving: true` | `tasks: [updated...], isSaving: false, editingId: null` |
| Update error | `isSaving: true` | `error: "...", isSaving: false, editingId: null` |
| Delete initiated | `isSaving: false, editingId: null` | `isSaving: true, editingId: taskId` |
| Delete success | `isSaving: true` | `tasks: [remaining...], isSaving: false, editingId: null` |
| Delete error | `isSaving: true` | `error: "...", isSaving: false, editingId: null` |
| Toggle complete | `tasks: [...]` | `tasks: [...{completed: !old}...]` |
| Search/filter | `filter.searchTerm: ""` | `filter.searchTerm: "query"` (filtered in selector) |

---

### UI State

Component-level UI state (modals, notifications):

```typescript
interface UIState {
  showCreateModal: boolean;          // Show/hide task creation modal
  showDeleteConfirmModal: boolean;   // Show/hide deletion confirmation modal
  deleteConfirmTaskId: string | null;// Which task is being deleted
  toastMessage: string | null;       // Current toast notification message
  toastType: 'success' | 'error' | 'info'; // Toast type for styling
}
```

**Initial State**:
```typescript
const initialUIState: UIState = {
  showCreateModal: false,
  showDeleteConfirmModal: false,
  deleteConfirmTaskId: null,
  toastMessage: null,
  toastType: 'info',
};
```

---

## Form State & Validation

### Login Form

```typescript
interface LoginFormData {
  email: string;           // Valid email address
  password: string;        // Any string (validation on backend)
}

const loginValidationSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});
```

### Signup Form

```typescript
interface SignupFormData {
  email: string;           // Valid email address (must be unique)
  password: string;        // ≥8 characters
  confirmPassword: string; // Must match password
}

const signupValidationSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});
```

### Task Form (Create/Update)

```typescript
interface TaskFormData {
  title: string;           // 1-100 characters (required)
  description?: string;    // 0-500 characters (optional)
}

const taskValidationSchema = z.object({
  title: z.string()
    .min(1, 'Title is required')
    .max(100, 'Title must be 100 characters or less'),
  description: z.string()
    .max(500, 'Description must be 500 characters or less')
    .optional(),
});
```

---

## API Response Mapping

Frontend receives responses from backend API; maps to internal models:

### Signup/Login Response

```typescript
// Backend response
{
  user_id: "user-123",
  email: "user@example.com",
  token: "eyJhbGc..."
}

// Frontend maps to
{
  user: { id: "user-123", email: "user@example.com" },
  token: "eyJhbGc...",
  isAuthenticated: true,
}
```

### Task List Response

```typescript
// Backend response (array)
[
  {
    id: "task-1",
    user_id: "user-123",      // Frontend filters this out (not exposed to UI)
    title: "Buy groceries",
    description: "Milk, eggs, bread",
    completed: false,
    created_at: "2026-01-08T10:00:00Z",
    updated_at: "2026-01-08T10:00:00Z"
  }
]

// Frontend maps to
[
  {
    id: "task-1",             // user_id removed for security
    title: "Buy groceries",
    description: "Milk, eggs, bread",
    completed: false,
    created_at: "2026-01-08T10:00:00Z",
    updated_at: "2026-01-08T10:00:00Z"
  }
]
```

### Task Create Response

```typescript
// Backend response
{
  id: "task-new-1",
  user_id: "user-123",       // Frontend filters this out
  title: "New task",
  description: "",
  completed: false,
  created_at: "2026-01-08T10:30:00Z",
  updated_at: "2026-01-08T10:30:00Z"
}

// Frontend maps to
{
  id: "task-new-1",
  title: "New task",
  description: "",
  completed: false,
  created_at: "2026-01-08T10:30:00Z",
  updated_at: "2026-01-08T10:30:00Z"
}
```

---

## Derived State (Selectors)

Frontend computes derived state for UI rendering:

```typescript
// Get filtered and sorted tasks
const filteredTasks = useMemo(() => {
  return taskState.tasks
    .filter(task => {
      // Filter by completion status
      if (!taskState.filter.showCompleted && task.completed) return false;

      // Filter by search term (case-insensitive)
      if (taskState.filter.searchTerm) {
        const search = taskState.filter.searchTerm.toLowerCase();
        return task.title.toLowerCase().includes(search) ||
               task.description?.toLowerCase().includes(search);
      }

      return true;
    })
    .sort((a, b) => {
      // Sort: incomplete first, then by created_at descending
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
}, [taskState.tasks, taskState.filter]);

// Get incomplete task count
const incompleteCount = useMemo(() => {
  return taskState.tasks.filter(t => !t.completed).length;
}, [taskState.tasks]);

// Get completion percentage
const completionPercentage = useMemo(() => {
  if (taskState.tasks.length === 0) return 0;
  const completed = taskState.tasks.filter(t => t.completed).length;
  return Math.round((completed / taskState.tasks.length) * 100);
}, [taskState.tasks]);
```

---

## State Persistence

### localStorage Strategy

```typescript
// On app init
const savedToken = localStorage.getItem('auth_token');
const savedUser = localStorage.getItem('auth_user'); // JSON string

if (savedToken && savedUser) {
  // Hydrate auth state from localStorage
  setAuthState({
    user: JSON.parse(savedUser),
    token: savedToken,
    isAuthenticated: true,
    isLoading: false,
  });
} else {
  // Initialize empty auth state
  setAuthState(initialAuthState);
}

// On login/signup success
localStorage.setItem('auth_token', response.token);
localStorage.setItem('auth_user', JSON.stringify(response.user));

// On logout
localStorage.removeItem('auth_token');
localStorage.removeItem('auth_user');
```

### Session Persistence

- User stays logged in after page refresh (token persists in localStorage)
- Task list is refetched on page load (API call)
- Modals and filters are reset on navigation (component state)

---

## Error States

Frontend maintains error state for user feedback:

```typescript
interface ErrorState {
  authError: string | null;          // Auth operation error
  taskError: string | null;          // Task operation error
  networkError: string | null;       // Network/connectivity error
}

// Error messages (user-friendly)
const errorMessages = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_TAKEN: 'Email already registered',
  VALIDATION_ERROR: 'Please check your input',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Something went wrong. Please try again.',
  UNAUTHORIZED: 'Your session has expired. Please log in again.',
  FORBIDDEN: 'You do not have permission to perform this action.',
};
```

---

## Performance Considerations

### Memoization Strategy

- Memoize task list component (expensive rendering with many tasks)
- Memoize filtered/sorted task list computation (useMemo)
- Memoize form validation schema (useCallback)
- Memoize event handlers that are passed as props (useCallback)

### Virtualization (if needed)

- If task count exceeds 100, implement virtual scrolling
- Use react-window or similar library for large lists
- Trade-off: complexity vs. performance (defer to Phase II.1 if not needed)

---

## Type Safety

All frontend state is TypeScript-typed; no `any` types allowed:

```typescript
// Good
const [tasks, setTasks] = useState<Task[]>([]);
const [user, setUser] = useState<User | null>(null);

// Bad (avoid)
const [tasks, setTasks] = useState<any>([]);
const [data, setData] = useState(null); // inferred as unknown
```

---

**Status**: ✅ Complete
**Ready for Implementation**: ✅ Yes


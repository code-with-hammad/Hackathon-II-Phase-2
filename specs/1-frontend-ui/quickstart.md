# Frontend Quick Start Guide

**Date**: 2026-01-08
**Feature**: Frontend UI for Phase II Todo Web App
**Purpose**: Setup instructions and development workflow for frontend engineers

---

## Prerequisites

- **Node.js**: 18+ (LTS recommended)
- **npm** or **yarn**: Latest version
- **Git**: For version control
- **Code Editor**: VS Code recommended (with TypeScript support)
- **Docker** (optional): For running backend locally

---

## Initial Setup

### 1. Clone Repository

```bash
git clone https://github.com/yourorg/phase-2-todo.git
cd phase-2-todo
git checkout 1-frontend-ui  # Switch to frontend feature branch
```

### 2. Install Dependencies

```bash
cd frontend
npm install
```

### 3. Configure Environment Variables

Create `.env.local` file in `frontend/` directory:

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000

# Better Auth Configuration
NEXT_PUBLIC_BETTER_AUTH_SECRET=your_secret_key_here

# Optional: Enable debug logging
NEXT_PUBLIC_DEBUG=false
```

**Note**: `NEXT_PUBLIC_` prefix exposes variables to browser; do NOT put sensitive secrets here.

### 4. Start Development Server

```bash
npm run dev
```

This starts:
- Frontend at `http://localhost:3000`
- Next.js with hot reload enabled

### 5. Verify Setup

1. Open `http://localhost:3000` in browser
2. You should see redirect to `/login` (no authenticated user yet)
3. Check browser console for any errors (should be clean)
4. Open DevTools → Application → localStorage (should be empty initially)

---

## Project Commands

### Development

```bash
# Start dev server with hot reload
npm run dev

# Run TypeScript type checker
npm run type-check

# Check code style with ESLint
npm run lint

# Format code with Prettier
npm run format

# Both check + format
npm run lint:fix
```

### Testing

```bash
# Run unit tests (Vitest)
npm run test

# Run unit tests in watch mode
npm run test:watch

# Run integration tests (Playwright)
npm run test:e2e

# Run all tests with coverage
npm run test:coverage
```

### Building & Deployment

```bash
# Create optimized production build
npm run build

# Start production server locally
npm run start

# Analyze bundle size
npm run analyze
```

---

## Project Structure

```
frontend/
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx       # Login page
│   │   │   ├── signup/page.tsx      # Signup page
│   │   │   └── layout.tsx           # Auth layout (minimal UI)
│   │   ├── (dashboard)/
│   │   │   ├── tasks/page.tsx       # Task list page
│   │   │   ├── create/page.tsx      # Task create (optional modal instead)
│   │   │   ├── [id]/edit/page.tsx   # Task edit (optional modal instead)
│   │   │   └── layout.tsx           # Dashboard layout (header, footer)
│   │   ├── page.tsx                 # Root page (redirect logic)
│   │   └── layout.tsx               # Root layout (providers)
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   └── AuthGuard.tsx
│   │   ├── tasks/
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskCard.tsx
│   │   │   ├── TaskForm.tsx
│   │   │   ├── TaskDeleteConfirm.tsx
│   │   │   └── EmptyTaskState.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   └── common/
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Modal.tsx
│   │       ├── Spinner.tsx
│   │       ├── ErrorAlert.tsx
│   │       └── Toast.tsx
│   ├── lib/
│   │   ├── api.ts                   # API client with JWT handling
│   │   ├── auth.ts                  # Better Auth integration
│   │   ├── hooks/
│   │   │   ├── useAuth.ts           # Auth state hook
│   │   │   ├── useTasks.ts          # Task CRUD hook
│   │   │   └── useUser.ts           # User context hook
│   │   └── utils.ts                 # Utility functions
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   └── styles/
│       └── globals.css              # Tailwind + global styles
├── tests/
│   ├── unit/
│   │   ├── hooks/                   # Hook tests
│   │   └── utils/                   # Utility tests
│   ├── integration/
│   │   ├── auth-flow.spec.ts
│   │   └── task-crud.spec.ts
│   └── e2e/
│       └── user-journeys.spec.ts
├── public/
│   ├── favicon.ico
│   └── robots.txt
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── .eslintrc.js
├── .prettierrc.js
├── jest.config.js (or vitest.config.ts)
├── CLAUDE.md                        # Frontend-specific guidance
└── README.md
```

---

## Key Development Patterns

### Creating a Component

1. **Create file**: `src/components/tasks/TaskCard.tsx`

2. **Define TypeScript props**:

```typescript
interface TaskCardProps {
  task: Task;
  onEdit: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string, completed: boolean) => void;
}
```

3. **Export component**:

```typescript
export function TaskCard({ task, onEdit, onDelete, onToggleComplete }: TaskCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 hover:shadow-md">
      {/* Component JSX */}
    </div>
  );
}
```

4. **Write tests**: `tests/unit/components/TaskCard.spec.tsx`

5. **Use in page or parent component**:

```typescript
import { TaskCard } from '@/components/tasks/TaskCard';

// In JSX
<TaskCard task={task} onEdit={handleEdit} onDelete={handleDelete} onToggleComplete={handleToggle} />
```

### Making an API Call

1. **Add to API client** (`lib/api.ts`):

```typescript
export const taskApi = {
  getTasks: (userId: string) => api.get(`/api/users/${userId}/tasks`),
  createTask: (userId: string, data: TaskFormData) => api.post(`/api/users/${userId}/tasks`, data),
  updateTask: (userId: string, taskId: string, data: TaskFormData) =>
    api.put(`/api/users/${userId}/tasks/${taskId}`, data),
  deleteTask: (userId: string, taskId: string) => api.delete(`/api/users/${userId}/tasks/${taskId}`),
};
```

2. **Create custom hook** (`lib/hooks/useTasks.ts`):

```typescript
export function useTasks(userId: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await taskApi.getTasks(userId);
      setTasks(response.data);
    } catch (err) {
      setError('Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return { tasks, isLoading, error, refetch: fetchTasks };
}
```

3. **Use in component**:

```typescript
const { tasks, isLoading, error } = useTasks(userId);

if (isLoading) return <Spinner />;
if (error) return <ErrorAlert message={error} />;

return <TaskList tasks={tasks} />;
```

### Adding a Page

1. **Create directory**: `src/app/(dashboard)/tasks/`

2. **Create page component**: `src/app/(dashboard)/tasks/page.tsx`

```typescript
'use client';

import { useAuth } from '@/lib/hooks/useAuth';
import { TaskListPage } from '@/components/tasks/TaskListPage';

export default function TasksPage() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <div>Redirecting to login...</div>;
  }

  return <TaskListPage userId={user!.id} />;
}
```

3. **Handle auth guard**: Wrap in `AuthGuard` component if needed

### Using Tailwind CSS

```typescript
// Good: Use Tailwind utilities
<div className="flex items-center justify-between bg-white rounded-lg shadow p-4 hover:shadow-lg">
  <h2 className="text-lg font-semibold text-gray-900">{task.title}</h2>
  <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
    Edit
  </button>
</div>

// Bad: Avoid custom CSS
<div style={{ display: 'flex', backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
  ...
</div>
```

---

## Common Development Tasks

### Adding Form Validation

1. **Define zod schema**:

```typescript
import { z } from 'zod';

const taskSchema = z.object({
  title: z.string().min(1, 'Title required').max(100),
  description: z.string().max(500).optional(),
});

type TaskFormData = z.infer<typeof taskSchema>;
```

2. **Use in react-hook-form**:

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const { register, handleSubmit, formState: { errors } } = useForm<TaskFormData>({
  resolver: zodResolver(taskSchema),
});

// In JSX
<input {...register('title')} />
{errors.title && <span className="text-red-600">{errors.title.message}</span>}
```

### Adding Error Handling

1. **Create error boundary**:

```typescript
import { ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <div className="text-center p-4">Something went wrong. Please try again.</div>;
    }
    return this.props.children;
  }
}
```

2. **Wrap components**:

```typescript
<ErrorBoundary>
  <TaskListPage />
</ErrorBoundary>
```

### Debugging

**Browser DevTools**:
- Console: Check for errors/warnings
- Network: Verify API calls, check headers (Authorization bearer token)
- Application: Check localStorage for auth_token and auth_user
- React DevTools: Inspect component props and state

**VS Code**:
- Set breakpoints in `.tsx` files
- Run `npm run dev` and navigate to chrome://inspect
- Attach debugger to Node process

**Common Issues**:

| Issue | Solution |
|-------|----------|
| "Unauthorized" on API calls | Check localStorage for token; verify token not expired |
| CORS errors | Ensure backend running on http://localhost:8000; check CORS headers |
| Styling not applied | Check Tailwind config includes `src/` directory; restart dev server |
| TypeScript errors | Run `npm run type-check`; check tsconfig.json settings |
| Components not re-rendering | Check if state is mutated directly (use setState); verify memo/useMemo |

---

## Testing Workflow

### Unit Tests (Vitest)

```bash
# Run all unit tests
npm run test

# Run specific test file
npm run test hooks/useAuth.spec.ts

# Watch mode (re-run on file change)
npm run test:watch
```

**Example test**:

```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useAuth } from '@/lib/hooks/useAuth';

describe('useAuth', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize with no user', () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('should set user on login', async () => {
    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.login('user@example.com', 'password123');
    });

    expect(result.current.user?.email).toBe('user@example.com');
    expect(localStorage.getItem('auth_token')).toBeTruthy();
  });
});
```

### E2E Tests (Playwright)

```bash
# Run e2e tests
npm run test:e2e

# Run specific test
npm run test:e2e tests/e2e/auth-flow.spec.ts

# Run in headed mode (see browser)
npm run test:e2e --headed
```

**Example test**:

```typescript
import { test, expect } from '@playwright/test';

test('user can signup and create task', async ({ page }) => {
  // Navigate to signup
  await page.goto('http://localhost:3000/signup');

  // Fill form
  await page.fill('input[type="email"]', 'test@example.com');
  await page.fill('input[type="password"]', 'Password123');
  await page.fill('input[aria-label="Confirm password"]', 'Password123');

  // Submit
  await page.click('button:has-text("Sign Up")');

  // Verify redirect to /tasks
  await expect(page).toHaveURL('http://localhost:3000/tasks');

  // Verify task creation
  await page.fill('input[placeholder="Task title"]', 'Buy milk');
  await page.click('button:has-text("Add Task")');
  await expect(page.locator('text=Buy milk')).toBeVisible();
});
```

---

## Code Style & Linting

### ESLint

```bash
# Check code style
npm run lint

# Fix automatically fixable issues
npm run lint:fix
```

### Prettier

```bash
# Format code
npm run format

# Check if code is formatted
npm run format:check
```

### Git Hooks

ESLint and Prettier run automatically before commit (via husky + lint-staged).

**Manual format before commit**:

```bash
npm run format:fix
npm run lint:fix
```

---

## Backend Integration

### Starting Backend Locally (Optional)

If backend is available:

```bash
# In separate terminal
cd ../backend
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

Backend should be at `http://localhost:8000`

### Testing Frontend + Backend Together

1. Start backend: `http://localhost:8000`
2. Start frontend: `http://localhost:3000`
3. Navigate to `/login` or `/signup`
4. Test signup → create task → verify task appears in list

---

## Deployment (Phase II.1)

### To Vercel

```bash
# Connect repository to Vercel
vercel link

# Deploy
vercel deploy --prod
```

### To Docker (Self-hosted)

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t todo-frontend .
docker run -p 3000:3000 -e NEXT_PUBLIC_API_BASE_URL=https://api.example.com todo-frontend
```

---

## Getting Help

- **Documentation**: See `/specs/1-frontend-ui/` for full specification
- **API Contracts**: See `/specs/1-frontend-ui/contracts/api-endpoints.md`
- **Data Model**: See `/specs/1-frontend-ui/data-model.md`
- **Issues**: Check GitHub issues or Slack channel
- **Code Review**: Create PR; request review from team lead

---

**Setup Status**: ✅ Ready to develop
**Next Steps**: Read `/specs/1-frontend-ui/spec.md` for feature requirements


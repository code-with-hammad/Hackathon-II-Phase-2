# Frontend Development Guide - Phase II Todo Web App

This file provides frontend-specific guidance for Claude Code agents implementing features in the `frontend/` directory.

## Quick Start

```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at `http://localhost:3000`

## Project Structure

- `src/app/` - Next.js App Router pages (organized by route groups)
- `src/components/` - Reusable React components
- `src/lib/` - API client, hooks, utilities, validation
- `src/types/` - TypeScript type definitions
- `tests/` - Unit, component, and e2e tests

## Key Conventions

### File Naming
- Components: PascalCase (e.g., `TaskCard.tsx`)
- Utilities/Hooks: camelCase (e.g., `useTasks.ts`)
- Pages: lowercase (e.g., `page.tsx`)

### Component Structure
```typescript
'use client'; // Add for client components

import { useEffect, useState } from 'react';
import type { ComponentProps } from 'react';

interface MyComponentProps {
  title: string;
  onSubmit: (data: any) => void;
}

export function MyComponent({ title, onSubmit }: MyComponentProps) {
  const [state, setState] = useState('');

  return <div>{title}</div>;
}
```

### State Management
- Local component state: `useState`
- Shared auth state: AuthContext + `useAuth` hook
- Task state: `useTasks` hook
- Form state: `useForm` (react-hook-form) + `zod` validation

### API Calls
- All calls go through `/lib/api.ts`
- Hooks manage state (useTasks, useAuth)
- Never import axios directly; use api client

### Styling
- Utility-first with Tailwind CSS
- Reusable classes in `src/styles/globals.css`
- Responsive: mobile-first approach (sm:, md:, lg: prefixes)

## Common Tasks

### Add a New Component
1. Create in `src/components/`
2. Define TypeScript props interface
3. Use Tailwind for styling
4. Export for use in pages

### Add an API Call
1. Add to `/lib/api.ts` (taskApi or authApi objects)
2. Create hook in `/lib/hooks/` to manage state
3. Use hook in component: `const { data, error } = useMyData()`

### Add a Page
1. Create directory in `src/app/`
2. Add `page.tsx` file
3. Wrap with 'use client' if client-side
4. Use hooks for data/state

## Testing

### Unit Tests (Vitest)
```bash
npm run test
npm run test:watch
```

### E2E Tests (Playwright)
```bash
npm run test:e2e
```

### Test File Locations
- Hooks: `tests/unit/hooks/useAuth.spec.ts`
- Components: `tests/unit/components/TaskCard.spec.tsx`
- Integration: `tests/integration/auth-flow.spec.ts`
- E2E: `tests/e2e/user-journeys.spec.ts`

## Code Quality

```bash
npm run lint        # Check code style
npm run lint:fix    # Fix automatically
npm run format      # Format with Prettier
npm run type-check  # TypeScript validation
```

## Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_SECRET=your_secret
NEXT_PUBLIC_DEBUG=false
```

## Debugging

- React DevTools browser extension
- `npm run dev` includes source maps
- Console.log works in browser DevTools
- Check Network tab for API calls
- localStorage contains auth_token and auth_user

## Performance Tips

- Use `React.memo()` for expensive components
- Use `useMemo()` for expensive computations
- Lazy load modals/heavy components
- Use `debounce()` for rapid API calls (e.g., search)

## Security

- Never hardcode secrets in code
- JWT token in localStorage (MVP) - upgrade to secure cookies for production
- React auto-escapes strings (XSS protection)
- Validate form input with zod schemas
- CORS handled by backend

## Commit Messages

Follow this format:
```
feat(tasks): add create task form with validation
- Implements TaskForm component with zod validation
- Integrates with /api/users/{id}/tasks POST endpoint
- Shows loading and error states

Co-Authored-By: Claude Haiku 4.5 <noreply@anthropic.com>
```

## Resources

- Next.js docs: https://nextjs.org/docs
- React docs: https://react.dev
- TypeScript docs: https://www.typescriptlang.org/docs
- Tailwind docs: https://tailwindcss.com/docs
- Zod docs: https://zod.dev

## Phase II Implementation Status

✅ Phase 1A: Project initialization (config, structure)
✅ Phase 1B: API client and hooks
⏳ Phase 1C: Reusable components
⏳ Phase 1D: Layouts
⏳ Phase 3-8: User story implementations (auth, tasks CRUD)
⏳ Phase 11: Polish, testing, accessibility

See `specs/1-frontend-ui/tasks.md` for full task list.

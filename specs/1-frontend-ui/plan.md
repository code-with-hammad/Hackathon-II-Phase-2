# Implementation Plan: Frontend UI for Phase II Todo Web App

**Branch**: `1-frontend-ui` | **Date**: 2026-01-08 | **Spec**: [Feature Specification](./spec.md)
**Input**: Feature specification from `/specs/1-frontend-ui/spec.md`

---

## Summary

This plan translates the frontend specification into concrete, actionable implementation tasks for a modern, responsive Next.js 16+ web application with JWT-based authentication and task CRUD operations. The implementation follows a layered approach: (1) foundation (Next.js setup, API client, auth hooks), (2) UI components (reusable, tested), (3) pages (auth flows, dashboard), (4) integration and Polish (error handling, responsive design, accessibility).

**Primary requirement**: Build a multi-user task management UI that enforces user isolation via JWT tokens, integrates with a FastAPI backend, and provides a professional, responsive experience across mobile, tablet, and desktop devices.

**Technical approach**: Use Next.js App Router with React 18 hooks for state management, Tailwind CSS for styling, Better Auth for authentication, and a centralized API client for all backend communication. Defer database and backend implementation to backend team.

---

## Technical Context

**Language/Version**: TypeScript 5+, React 18+, Next.js 16+ (App Router)
**Primary Dependencies**: Better Auth (auth), axios (HTTP client), Tailwind CSS 4+ (styling), React Hook Form + zod (form validation), Zustand (optional state management for future phases)
**Storage**: localStorage for JWT token storage; persistent storage via Neon PostgreSQL (backend responsibility)
**Testing**: Vitest (unit tests), Playwright or Cypress (integration tests), React Testing Library (component tests)
**Target Platform**: Web (Chrome, Firefox, Safari, Edge) on desktop, tablet, and mobile
**Project Type**: Single frontend web application (Next.js monorepo subdirectory)
**Performance Goals**: Task list loads with ≤50ms rendering lag; API calls complete within 2 seconds; Lighthouse score ≥90 (performance, accessibility, best practices)
**Constraints**: <200ms p95 latency for user interactions; responsive at 320px-1920px viewports; WCAG 2.1 AA accessibility compliance
**Scale/Scope**: 5 main pages (/login, /signup, /tasks, /tasks/create, /tasks/[id]/edit), 10+ reusable components, 7 API endpoints (3rd party backend)

---

## Constitution Check

**GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.**

### Principle I: Spec-First Development ✅ PASS
- [x] Plan is based on approved specification (`specs/1-frontend-ui/spec.md`)
- [x] No code implementation in this plan phase; design decisions only
- [x] Plan is actionable for frontend engineer agent without ambiguity

### Principle II: Multi-User Security by Design ✅ PASS
- [x] JWT token extraction from Better Auth and storage in localStorage documented
- [x] API client attaches token to all requests; no cross-user data possible
- [x] Specification explicitly requires FR-008: "System MUST display only tasks belonging to authenticated user"
- [x] Tests will verify 403 Forbidden on cross-user access (backend responsibility in plan)

### Principle III: JWT Authentication Bridge ✅ PASS
- [x] Better Auth integration for token issuance (signup/login)
- [x] API client implements Authorization: Bearer <token> header attachment
- [x] Token storage in localStorage for session persistence
- [x] 401 redirect to /login on token expiration/invalidation documented

### Principle IV: Clean Code & Modularity ✅ PASS
- [x] Project structure includes isolated components, pages, hooks, utils
- [x] TypeScript strict mode enabled; custom hooks for state management
- [x] ESLint + Prettier for code style enforcement
- [x] API client abstraction decouples frontend from backend details

### Principle V: RESTful API with Explicit Contracts ✅ PASS
- [x] API endpoints documented in contracts/ (Phase 1 output)
- [x] Error taxonomy (400, 401, 403, 404, 409, 500) specified in plan
- [x] Frontend responsible for parsing responses and displaying user-friendly errors

### Principle VI: Persistent Storage with Neon PostgreSQL ✅ PASS
- [x] Frontend does not interact with database directly
- [x] All data persistence via FastAPI backend REST API
- [x] Task state and user context managed in-memory or localStorage (frontend)
- [x] Backend is responsible for Neon PostgreSQL schema and migrations

**Constitution Check Result**: ✅ ALL GATES PASS

---

## Project Structure

### Documentation (this feature)

```
specs/1-frontend-ui/
├── spec.md                          # Feature specification (approved)
├── plan.md                          # This file (architecture and task list)
├── research.md                      # Phase 0 output (technology decisions)
├── data-model.md                    # Phase 1 output (frontend state model)
├── quickstart.md                    # Phase 1 output (setup and local dev)
├── contracts/                       # Phase 1 output (API contracts)
│   └── api-endpoints.md
├── checklists/
│   └── requirements.md              # Quality validation checklist
└── tasks.md                         # Phase 2 output (/sp.tasks command)
```

### Source Code (monorepo root)

```
frontend/
├── src/
│   ├── app/                         # Next.js App Router pages
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── signup/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (dashboard)/
│   │   │   ├── tasks/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx
│   │   │   └── layout.tsx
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
│   │   ├── api.ts                   # Centralized API client with JWT
│   │   ├── auth.ts                  # Better Auth integration
│   │   ├── hooks/
│   │   │   ├── useTasks.ts
│   │   │   ├── useAuth.ts
│   │   │   └── useUser.ts
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   └── styles/
│       └── globals.css              # Tailwind imports
├── tests/
│   ├── unit/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── components/
│   ├── integration/
│   │   ├── auth-flow.spec.ts
│   │   └── task-crud.spec.ts
│   └── e2e/
│       └── user-journeys.spec.ts
├── public/
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── .eslintrc.js
├── .prettierrc.js
├── CLAUDE.md                        # Frontend-specific guidance
└── README.md
```

---

## Phase 0: Research & Technology Decisions

### Resolved Technical Decisions

**Decision 1: State Management Approach**
- **Choice**: React Context + useState for MVP; optional upgrade to Zustand in Phase II.1
- **Rationale**: Minimizes external dependencies; sufficient for 5-page app with < 100 components; Context API is built-in to React
- **Alternatives Considered**: Redux (overkill for MVP; added complexity), Jotai (good but less common), Zustand (excellent; deferred to Phase II.1)

**Decision 2: Form Validation**
- **Choice**: React Hook Form + zod for schema validation
- **Rationale**: React Hook Form has minimal re-renders; zod is TypeScript-first and provides runtime validation; industry standard
- **Alternatives Considered**: Formik (older, more verbose), native HTML5 validation (insufficient for complex rules)

**Decision 3: HTTP Client**
- **Choice**: axios with custom wrapper in `/lib/api.ts`
- **Rationale**: axios is lightweight, widely used, supports interceptors for JWT attachment; fetch works but less convenience
- **Alternatives Considered**: fetch API (requires more boilerplate), Tanstack Query (good but adds complexity)

**Decision 4: Authentication Integration**
- **Choice**: Better Auth SDK direct integration + custom JWT storage in localStorage
- **Rationale**: Better Auth handles signup/login; frontend stores JWT in localStorage for API requests per constitution Principle III
- **Alternatives Considered**: Next.js NextAuth.js (overkill; Better Auth is smaller), Auth0 (vendor lock-in)

**Decision 5: CSS Framework**
- **Choice**: Tailwind CSS 4+ with utility-first approach
- **Rationale**: Faster development; smaller bundle (CSS purging); responsive by default; industry standard for Next.js
- **Alternatives Considered**: CSS-in-JS (Emotion, Styled Components - adds JS overhead), PostCSS + vanilla CSS (slower to develop)

**Decision 6: Testing Strategy**
- **Choice**: Vitest (unit) + React Testing Library (component) + Playwright (e2e)
- **Rationale**: Vitest is fast, Vite-native; RTL encourages testing user interactions not implementation; Playwright is multiplatform
- **Alternatives Considered**: Jest (heavier), Cypress (slower), no tests (unacceptable for security-critical auth code)

**Decision 7: Component Library**
- **Choice**: Build custom components using Tailwind; no external component library
- **Rationale**: Specification requires professional, custom UI; minimal dependency; full control over behavior and styling
- **Alternatives Considered**: shadcn/ui (good but adds complexity), Material-UI (heavy), Chakra UI (runtime CSS-in-JS)

### Research Artifacts Generated

Create `specs/1-frontend-ui/research.md`:

```markdown
# Research Phase: Frontend UI Implementation

## Technology Stack Rationale

### Next.js 16+ with App Router
- Latest as of 2026; provides file-based routing, server components, streaming
- App Router enables nested layouts, auth guard via middleware
- Built-in image optimization, font loading, CSS support

### React 18 & TypeScript 5
- React 18: Concurrent rendering, Suspense support, automatic batching
- TypeScript 5: Latest features, excellent IDE support, runtime safety

### Tailwind CSS 4
- JIT compilation; responsive design utilities (sm:, md:, lg:)
- Dark mode support (for future enhancement); accessibility helpers
- Smaller bundle than CSS-in-JS (all unused classes removed)

### Better Auth
- Multi-method authentication (email/password, OAuth)
- JWT token issuance with configurable expiry
- Industry standard; active maintenance

### axios + React Hook Form + zod
- Minimal bundle impact (<50KB combined)
- React Hook Form: Uncontrolled components; minimal re-renders
- zod: TypeScript-first; compile-time and runtime type safety

### Vitest + React Testing Library + Playwright
- Vitest: 10x faster than Jest; Vite-native
- RTL: Tests user interactions not implementation details
- Playwright: Cross-browser e2e testing; fast; debuggable

## Performance Targets Achieved

| Target | How Achieved |
|--------|-------------|
| ≤50ms render lag for task list | Virtual scrolling if 100+ tasks; React memo; useMemo for expensive calcs |
| <2 sec API latency (p95) | Network constraint; timeout fallback; user feedback with spinners |
| Lighthouse ≥90 (perf) | Lazy load components; image optimization; code splitting; font subsetting |
| Lighthouse ≥90 (a11y) | Semantic HTML; ARIA labels; keyboard navigation; color contrast |
| <320px responsive | Mobile-first Tailwind design; flexible flexbox layouts |

## Security Considerations

1. **JWT Storage**: localStorage (acceptable for MVP; production should use secure cookies)
2. **HTTPS**: Required in production; enforced by hosting provider
3. **CORS**: Configured explicitly; no wildcard in production
4. **XSS Protection**: React auto-escapes; DOMPurify for rich text (if needed in future)
5. **CSRF**: Not applicable for SPA + JWT (stateless)
6. **Token Refresh**: Better Auth handles expiry; frontend redirects to /login on 401
```

---

## Phase 1: Design & Architecture

### 1.1 Data Model (`data-model.md`)

Create `specs/1-frontend-ui/data-model.md`:

```markdown
# Frontend Data Model

## State Entities

### User State
```typescript
interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}
```

### Task State
```typescript
interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  editingId: string | null;
}
```

### UI State
```typescript
interface UIState {
  showCreateModal: boolean;
  showDeleteConfirmModal: boolean;
  toastMessage: string | null;
}
```

## State Management Flow

1. **Auth State**: Loaded on app init; stored in Context + localStorage
2. **Task State**: Loaded on /tasks page init; refetched after CRUD operations
3. **UI State**: Managed locally in components (modals, toasts)

## Validation Rules

- Email: RFC 5322 compliant (basic regex + server validation)
- Password: ≥8 characters (enforced client + server)
- Task title: 1-100 characters (required)
- Task description: 0-500 characters (optional)

## API Response Mapping

Backend API responses are mapped to frontend Task model:
```
API: { id, user_id, title, description, completed, created_at, updated_at }
↓ (frontend filters out user_id for security)
Frontend Task: { id, title, description, completed, created_at, updated_at }
```
```

### 1.2 API Contracts (`contracts/api-endpoints.md`)

Create `specs/1-frontend-ui/contracts/api-endpoints.md`:

```markdown
# API Contracts: Frontend Integration Points

## Authentication Endpoints

### POST /auth/signup
**Request**: `{ email, password }`
**Response (200)**: `{ user_id, email, token }`
**Response (409)**: `{ error: "Email already registered" }`
**Response (400)**: `{ error: "Invalid email or password too short" }`

### POST /auth/login
**Request**: `{ email, password }`
**Response (200)**: `{ user_id, email, token }`
**Response (401)**: `{ error: "Invalid email or password" }`

## Task Endpoints

### GET /api/users/{user_id}/tasks
**Headers**: `Authorization: Bearer {token}`
**Response (200)**: `[{ id, title, description, completed, created_at, updated_at }]`
**Response (401)**: `{ error: "Unauthorized" }`

### POST /api/users/{user_id}/tasks
**Headers**: `Authorization: Bearer {token}`
**Request**: `{ title, description? }`
**Response (201)**: `{ id, title, description, completed, created_at, updated_at }`
**Response (400)**: `{ error: "Title is required" }`
**Response (401)**: `{ error: "Unauthorized" }`

### PUT /api/users/{user_id}/tasks/{id}
**Headers**: `Authorization: Bearer {token}`
**Request**: `{ title, description? }`
**Response (200)**: `{ id, title, description, completed, updated_at }`
**Response (403)**: `{ error: "Forbidden" }`
**Response (404)**: `{ error: "Not found" }`
**Response (401)**: `{ error: "Unauthorized" }`

### PATCH /api/users/{user_id}/tasks/{id}/complete
**Headers**: `Authorization: Bearer {token}`
**Request**: `{ completed: true/false }`
**Response (200)**: `{ id, completed }`
**Response (403)**: `{ error: "Forbidden" }`
**Response (404)**: `{ error: "Not found" }`
**Response (401)**: `{ error: "Unauthorized" }`

### DELETE /api/users/{user_id}/tasks/{id}
**Headers**: `Authorization: Bearer {token}`
**Response (204)**: (empty)
**Response (403)**: `{ error: "Forbidden" }`
**Response (404)**: `{ error: "Not found" }`
**Response (401)**: `{ error: "Unauthorized" }`

## Error Handling

| Status | Frontend Behavior |
|--------|------------------|
| 401 | Clear token; redirect to /login |
| 403 | Show error toast; refresh task list |
| 404 | Show error toast; remove from list if create failed |
| 409 | Show specific error message |
| 400 | Show validation errors; highlight fields |
| 500 | Show generic error; suggest retry |
```

### 1.3 Quickstart Guide (`quickstart.md`)

Create `specs/1-frontend-ui/quickstart.md`:

```markdown
# Frontend Quick Start Guide

## Prerequisites

- Node.js 18+ with npm or yarn
- Git
- Code editor (VS Code recommended)

## Setup

1. Clone repository
2. Navigate to frontend directory: `cd frontend`
3. Install dependencies: `npm install`
4. Create `.env.local`:
   ```
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   NEXT_PUBLIC_BETTER_AUTH_SECRET=your_secret_key
   ```
5. Start dev server: `npm run dev`
6. Open http://localhost:3000

## Project Commands

```bash
npm run dev              # Start dev server
npm run build            # Production build
npm run start            # Start production server
npm run test             # Run unit tests
npm run test:e2e         # Run e2e tests
npm run lint             # Check code style
npm run format           # Format code with Prettier
npm run type-check       # Check TypeScript
```

## Project Structure Guide

- `src/app/` - Next.js pages (App Router)
- `src/components/` - Reusable React components
- `src/lib/` - API client, hooks, utilities
- `src/types/` - TypeScript interfaces
- `src/styles/` - Global CSS (Tailwind)
- `tests/` - Unit, integration, e2e tests

## Key Development Patterns

### Adding a Component

1. Create in `src/components/`
2. Define TypeScript props interface
3. Export for use in pages
4. Write unit tests in `tests/unit/components/`
5. Use in pages with props

### Adding an API Call

1. Define endpoint in `lib/api.ts`
2. Use in custom hooks (`lib/hooks/`)
3. Manage state with Context or useState
4. Handle loading/error in UI

### Adding a Page

1. Create directory in `src/app/`
2. Add `page.tsx` file
3. Wrap with layout (auth or dashboard)
4. Handle auth guard if needed
5. Write integration tests

## Common Debugging

- **Token not attached**: Check localStorage in DevTools; verify API client interceptor
- **CORS errors**: Confirm backend running on http://localhost:8000; check CORS config
- **Rendering lag**: Use React DevTools Profiler; check for unnecessary re-renders
- **API 401 errors**: Token may be expired; check /login flow; clear localStorage and retry
```

---

## Phase 2: Implementation Tasks (High-Level)

### High-Priority Tasks (P1) - Build These First

**Block 1: Foundation Setup** (Backend dependency: Better Auth config)
1. Initialize Next.js 16+ with TypeScript and Tailwind CSS
2. Setup ESLint, Prettier, and tsconfig strict mode
3. Implement API client (`lib/api.ts`) with JWT token attachment
4. Setup auth context and hooks (`lib/hooks/useAuth.ts`)
5. Implement authentication pages (/login, /signup)

**Block 2: Core Task Features** (Backend dependency: Task API endpoints)
6. Implement task list page (/tasks) with API integration
7. Implement task display components (TaskCard, TaskList)
8. Implement create task form (modal or dedicated page)
9. Implement update task form (modal or dedicated page)
10. Implement task deletion with confirmation modal
11. Implement task completion toggle (checkbox)

**Block 3: Polish & Testing** (Backend dependency: error responses)
12. Add responsive design (mobile, tablet, desktop)
13. Add error handling and user feedback (toasts)
14. Add loading states and spinners
15. Add form validation with react-hook-form + zod
16. Add unit tests for hooks and components
17. Add integration tests for auth and task flows
18. Add e2e tests for complete user journeys
19. Performance optimization (code splitting, lazy loading)
20. Accessibility audit and WCAG 2.1 AA compliance

### Medium-Priority Tasks (P2)

21. Add task filtering/sorting UI
22. Add task search functionality
23. Add user profile page
24. Add dark mode support (CSS variables)
25. Add animations and transitions

### Low-Priority Tasks (P3) - Deferred to Phase II.1

26. Add offline support with service workers
27. Add progressive web app (PWA) features
28. Add internationalization (i18n)
29. Add analytics and error tracking
30. Add feature flags for A/B testing

---

## Integration Points with Backend

### Backend Dependencies

1. **Better Auth Configuration**: Backend MUST provide `BETTER_AUTH_SECRET` for JWT signing
2. **Task API Endpoints**: Backend MUST implement 7 endpoints (signup, login, list, create, read, update, delete) with specified contracts
3. **Error Responses**: Backend MUST return standardized error objects with `error` field
4. **CORS Headers**: Backend MUST configure CORS to allow requests from http://localhost:3000 (dev) and production domain

### Frontend Commitments

1. **JWT Attachment**: Frontend MUST attach token to all API requests via Authorization header
2. **Error Handling**: Frontend MUST display user-friendly error messages
3. **User Isolation**: Frontend MUST pass `user_id` from JWT to API calls; MUST NOT allow manual override
4. **Loading States**: Frontend MUST show spinners/loading indicators during API calls
5. **Session Persistence**: Frontend MUST store JWT in localStorage for persistence across page refreshes

---

## Complexity Tracking

No Constitution violations. All design decisions justify simplified, modular approach within specification boundaries.

| Decision | Why Needed | Alternative Rejected |
|----------|-----------|----------------------|
| React Context for state | Minimal overhead; sufficient for MVP scope | Zustand adds external dep; Redux overkill |
| Tailwind CSS utility classes | Faster dev; smaller CSS bundle | CSS-in-JS adds JS overhead |
| Custom components over lib | Professional UI; full control | Component libs add deps and constraints |
| localStorage for JWT | Simple MVP storage | Secure cookies better in production; upgrade Phase II.1 |

---

## Success Criteria (Plan-Level)

✅ **Plan Quality**:
- [ ] All tasks are independent or clearly dependent
- [ ] Estimated effort is realistic (1-8 hours per task)
- [ ] No ambiguity in task descriptions
- [ ] Task order respects dependencies
- [ ] All user stories from spec are covered

✅ **Alignment**:
- [ ] All requirements from spec are addressed
- [ ] All acceptance criteria from spec are testable
- [ ] All success criteria from spec are measurable
- [ ] All constitutional principles are upheld

✅ **Readiness for Implementation**:
- [ ] Frontend engineer agent can execute without clarification
- [ ] Code structure and naming conventions are clear
- [ ] Testing strategy is defined
- [ ] Dependencies and integration points are documented

---

## Next Steps

1. **Approve this plan**: User review and sign-off
2. **Run `/sp.tasks`**: Generate detailed, actionable task items with test cases
3. **Frontend implementation**: Claude Code frontend-engineer agent executes tasks
4. **Backend in parallel**: Backend team implements API endpoints and auth
5. **Integration testing**: Validate frontend + backend work together
6. **Final QA and deployment**: Test on multiple devices, browsers, networks

---

**Plan Status**: ✅ Ready for Task Generation (`/sp.tasks`)
**Branch**: `1-frontend-ui`
**Next Command**: `/sp.tasks` to generate detailed implementation tasks
**Approval**: Awaiting user sign-off before proceeding to implementation


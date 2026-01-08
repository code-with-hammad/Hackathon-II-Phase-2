# Feature Specification: Frontend UI for Phase II Todo Web App

**Feature Branch**: `1-frontend-ui`
**Created**: 2026-01-08
**Status**: Draft
**Version**: 1.0.0
**Input**: User description: "Frontend implementation for Phase II Todo Web App with full task CRUD, JWT-based authentication via Better Auth, responsive design, and API integration"

---

## Executive Summary

This specification defines all frontend pages, components, and user interactions required for Phase II of The Evolution of Todo web application. The frontend is built with Next.js 16+ (App Router), TypeScript, and Tailwind CSS, communicating with a FastAPI backend via RESTful API using JWT authentication.

**Core Features**:
- User registration and login (Better Auth)
- Task CRUD operations (Create, Read, Update, Delete)
- Task completion toggling
- Responsive UI (desktop/mobile)
- Real-time feedback and error handling

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - User Signup and Authentication (Priority: P1)

A new user creates an account with an email address and password, receives confirmation, and gains access to the task dashboard.

**Why this priority**: Without authentication, the multi-user system cannot function. User registration is the gateway to all other features and is critical for the MVP launch.

**Independent Test**: Can be fully tested by: (1) navigating to /signup, (2) entering email/password, (3) submitting form, (4) verifying redirect to /tasks dashboard, (5) confirming JWT token is stored and attached to subsequent API calls.

**Acceptance Scenarios**:

1. **Given** user is on /signup page, **When** user enters valid email and password (≥8 chars) and submits, **Then** account is created, user is logged in, and redirected to /tasks page
2. **Given** user enters duplicate email, **When** form is submitted, **Then** error message "Email already registered" is displayed
3. **Given** user enters invalid email format, **When** form is submitted, **Then** validation error "Please enter a valid email" is displayed
4. **Given** user enters password <8 characters, **When** form is submitted, **Then** error "Password must be at least 8 characters" is displayed

---

### User Story 2 - User Login (Priority: P1)

An existing user logs into the application using their registered email and password.

**Why this priority**: P1 - Login is essential for returning users and core to multi-user security model. Without login, user isolation cannot be enforced.

**Independent Test**: Can be fully tested by: (1) navigating to /login, (2) entering registered credentials, (3) verifying JWT token is issued and stored, (4) confirming redirect to /tasks and authorization header on API calls.

**Acceptance Scenarios**:

1. **Given** user is on /login page, **When** user enters correct email and password and submits, **Then** user is logged in and redirected to /tasks page
2. **Given** user enters incorrect password, **When** form is submitted, **Then** error message "Invalid email or password" is displayed
3. **Given** user enters non-existent email, **When** form is submitted, **Then** error message "Invalid email or password" is displayed (no account enumeration)
4. **Given** user is already logged in, **When** user visits /login, **Then** user is redirected to /tasks (no double-login)

---

### User Story 3 - View All Tasks (Priority: P1)

An authenticated user can see a list of all their tasks on the dashboard. Only the user's own tasks are displayed.

**Why this priority**: P1 - Viewing tasks is the core MVP feature. This validates that multi-user isolation works and that API authentication/authorization is functioning correctly.

**Independent Test**: Can be fully tested by: (1) logging in as user A, (2) verifying task list is empty or populated with user A's tasks only, (3) confirming no tasks from other users appear, (4) verifying each task displays title, description, completion status, and timestamps.

**Acceptance Scenarios**:

1. **Given** user A is logged in and has 3 tasks, **When** user navigates to /tasks, **Then** all 3 tasks are displayed with title, description, completed status, and created_at timestamp
2. **Given** user A views their task list, **When** user B is also logged in with different tasks, **Then** user A only sees their own tasks (no tasks from user B)
3. **Given** task list is empty, **When** user A navigates to /tasks, **Then** empty state message "No tasks yet. Create your first task!" is displayed
4. **Given** user A has 100 tasks, **When** user navigates to /tasks, **Then** tasks are paginated or virtualized for performance (no lag)

---

### User Story 4 - Create a New Task (Priority: P1)

An authenticated user can create a new task with a title and optional description. The task immediately appears in their task list.

**Why this priority**: P1 - Adding tasks is core functionality. Combined with viewing, this validates full CRUD capability. MVP cannot be complete without this.

**Independent Test**: Can be fully tested by: (1) logging in, (2) clicking "Add Task" or navigating to /tasks/create, (3) entering title and description, (4) submitting form, (5) verifying task appears in list with correct data and timestamps.

**Acceptance Scenarios**:

1. **Given** user is on /tasks page, **When** user clicks "New Task" button, **Then** task creation form/modal is displayed
2. **Given** user enters title "Buy groceries" and description "Milk, eggs, bread" and clicks Create, **Then** task is created and immediately visible in task list
3. **Given** user enters only a title (no description), **When** form is submitted, **Then** task is created with empty description
4. **Given** user leaves title empty, **When** user tries to create task, **Then** validation error "Title is required" is displayed
5. **Given** user enters title >100 characters, **When** form is submitted, **Then** error "Title must be 100 characters or less" is displayed
6. **Given** form is being submitted, **When** user clicks Create, **Then** button shows loading state "Creating..." and is disabled to prevent double-submission

---

### User Story 5 - Update a Task (Priority: P2)

An authenticated user can edit an existing task's title or description. Changes are reflected immediately in the task list.

**Why this priority**: P2 - Update is important for MVP but slightly less critical than Create. Users can work around by deleting and recreating, but update improves UX significantly.

**Independent Test**: Can be fully tested by: (1) logging in with existing task, (2) clicking Edit on task, (3) entering new title/description, (4) saving, (5) verifying changes appear immediately in task list.

**Acceptance Scenarios**:

1. **Given** user has existing task, **When** user clicks Edit button, **Then** task edit form/modal is displayed with current title and description pre-filled
2. **Given** user changes title and clicks Save, **When** edit completes, **Then** task in list shows updated title immediately
3. **Given** user clears description field and saves, **When** edit completes, **Then** task description is now empty
4. **Given** user attempts to change task to title of another task, **When** form is submitted, **Then** task is saved (duplicate titles allowed per user)
5. **Given** edit operation is in progress, **When** user clicks Save multiple times, **Then** only one request is sent (debounced or button disabled)

---

### User Story 6 - Mark Task Complete/Incomplete (Priority: P1)

An authenticated user can toggle a task's completion status with a single click (checkbox). Completed tasks are visually distinct (e.g., strikethrough, dimmed).

**Why this priority**: P1 - Task completion is a core feature mentioned in MVP. Quick toggle via checkbox is essential for usability. Easy to implement; high UX value.

**Independent Test**: Can be fully tested by: (1) logging in, (2) clicking checkbox on incomplete task, (3) verifying task is marked complete (visual change + backend update), (4) clicking again to uncheck, (5) verifying task reverts to incomplete state.

**Acceptance Scenarios**:

1. **Given** task is incomplete, **When** user clicks the checkbox next to task title, **Then** task is marked complete, checkbox is checked, and title is visually struck-through or dimmed
2. **Given** task is complete, **When** user clicks checkbox again, **Then** task is marked incomplete, checkbox is unchecked, and strikethrough is removed
3. **Given** checkbox is clicked, **When** API call is in progress, **Then** checkbox is disabled/loading to prevent double-clicks until response arrives
4. **Given** user has 5 complete and 5 incomplete tasks, **When** user views task list, **Then** completed tasks appear below incomplete tasks (or grouped visually)

---

### User Story 7 - Delete a Task (Priority: P2)

An authenticated user can delete a task. A confirmation dialog appears to prevent accidental deletion. Once confirmed, the task is removed from the list.

**Why this priority**: P2 - Delete is important but not strictly MVP-critical. Users can leave tasks unfinished. However, deletion is standard CRUD and improves task management completeness.

**Independent Test**: Can be fully tested by: (1) logging in with existing task, (2) clicking Delete, (3) confirming in modal, (4) verifying task is removed from list and does not reappear on page refresh.

**Acceptance Scenarios**:

1. **Given** user has task in list, **When** user clicks Delete button, **Then** confirmation dialog appears with message "Are you sure you want to delete this task?"
2. **Given** confirmation dialog is displayed, **When** user clicks "Cancel", **Then** dialog closes and task remains in list
3. **Given** confirmation dialog is displayed, **When** user clicks "Delete", **Then** task is removed from list immediately
4. **Given** delete operation is in progress, **When** delete completes, **Then** no "undo" button appears (permanent deletion)

---

### User Story 8 - User Logout (Priority: P1)

An authenticated user can log out from any page. After logout, the JWT token is cleared, and the user is redirected to /login. Subsequent API calls without a token fail with 401 Unauthorized.

**Why this priority**: P1 - Logout is security-critical for multi-user systems. Without logout, users cannot securely end sessions, risking data exposure on shared devices.

**Independent Test**: Can be fully tested by: (1) logging in, (2) clicking Logout button, (3) verifying redirect to /login, (4) confirming JWT is removed from localStorage/cookies, (5) verifying unauthenticated API calls return 401.

**Acceptance Scenarios**:

1. **Given** user is logged in, **When** user clicks Logout button in header, **Then** user is redirected to /login page
2. **Given** user has been logged out, **When** user tries to navigate to /tasks directly, **Then** user is redirected to /login
3. **Given** user is logged out, **When** user opens browser dev tools and checks localStorage/cookies, **Then** JWT token is not present

---

### Edge Cases

- **Network Failure**: What happens when user is creating a task but network connection drops? (Task creation fails with error; user can retry)
- **Concurrent Updates**: What happens if user A and B edit the same task simultaneously? (Last write wins; user receives update notification)
- **Token Expiration**: What happens if user's JWT expires while using the app? (User is redirected to /login; unsaved work is lost - acceptable for MVP)
- **Rapid Clicks**: What happens if user rapidly clicks Create or Delete buttons? (Requests are debounced or buttons are disabled to prevent duplicate submissions)
- **Very Long Task Titles**: What happens if a task title is 500+ characters? (Truncated in list view with "..." but full title shown in edit form)
- **Empty Description**: What happens if user submits task with empty description? (Description field is optional; task is created)
- **Slow API Response**: What happens if API takes >5 seconds to respond? (Loading spinner is shown; user can still interact with other tasks)

---

## Requirements *(mandatory)*

### Functional Requirements

**Authentication & Authorization**:
- **FR-001**: System MUST provide signup page (/signup) where new users can register with email and password
- **FR-002**: System MUST provide login page (/login) where existing users authenticate with email and password
- **FR-003**: System MUST issue JWT token upon successful login and attach it to all subsequent API requests via `Authorization: Bearer <token>` header
- **FR-004**: System MUST validate JWT token on every protected page; redirect unauthenticated users to /login
- **FR-005**: System MUST provide logout functionality that clears JWT token from client storage
- **FR-006**: System MUST prevent authenticated users from accessing /login and /signup pages (redirect to /tasks)

**Task Management**:
- **FR-007**: System MUST display all tasks for the authenticated user on /tasks page
- **FR-008**: System MUST display only tasks belonging to the authenticated user (enforce user isolation; 403 on cross-user access)
- **FR-009**: System MUST provide a form to create new tasks with required title field and optional description field
- **FR-010**: System MUST create task via POST /api/users/{user_id}/tasks with title, description (optional), completed=false
- **FR-011**: System MUST update task via PUT /api/users/{user_id}/tasks/{id} allowing title and description edits
- **FR-012**: System MUST support toggling task completion status via PATCH /api/users/{user_id}/tasks/{id}/complete
- **FR-013**: System MUST delete task via DELETE /api/users/{user_id}/tasks/{id} with confirmation modal
- **FR-014**: System MUST show visual distinction for completed tasks (strikethrough, dimmed color, or both)

**UI/UX**:
- **FR-015**: System MUST display empty state message when user has no tasks
- **FR-016**: System MUST show loading spinners during API operations (create, update, delete)
- **FR-017**: System MUST display error messages for failed API calls in user-friendly language
- **FR-018**: System MUST disable form buttons during submission to prevent double-submission
- **FR-019**: System MUST show confirmation modal before deleting tasks
- **FR-020**: System MUST display task metadata (title, description, completed status, created_at timestamp)

**Validation**:
- **FR-021**: System MUST validate email format on signup/login
- **FR-022**: System MUST require password ≥8 characters on signup
- **FR-023**: System MUST require task title to be 1-100 characters
- **FR-024**: System MUST allow task description to be 0-500 characters (optional)
- **FR-025**: System MUST display validation error messages next to affected form fields

**State Management**:
- **FR-026**: System MUST persist JWT token in localStorage (or secure cookie) for session persistence across page refreshes
- **FR-027**: System MUST refresh task list after successful create/update/delete operations
- **FR-028**: System MUST maintain user context (email, user_id) during session without re-fetching from API

**Responsive Design**:
- **FR-029**: System MUST provide responsive layouts for desktop (1024px+), tablet (768px-1023px), and mobile (<768px)
- **FR-030**: System MUST stack form inputs vertically on mobile; use side-by-side layout on desktop where appropriate
- **FR-031**: System MUST ensure touch targets are ≥44x44px on mobile for accessibility

### Key Entities

- **User**: Represents an authenticated user with email, password (hashed on backend), user_id, created_at; managed by Better Auth
- **Task**: Represents a single todo item with id (UUID), user_id (foreign key to user), title (string, 1-100 chars), description (string, optional, 0-500 chars), completed (boolean), created_at (timestamp), updated_at (timestamp)

---

## API Integration

All API calls are made via a centralized API client (`/lib/api.ts`) that:
1. Retrieves JWT token from localStorage
2. Attaches token in `Authorization: Bearer <token>` header on every request
3. Handles response parsing and error handling
4. Redirects to /login on 401 Unauthorized (token expired or invalid)

### Endpoint Summary

| Method | Endpoint | Purpose | Auth | Response |
|--------|----------|---------|------|----------|
| POST | /auth/signup | Register new user | No | `{user_id, email, token}` |
| POST | /auth/login | Authenticate user | No | `{user_id, email, token}` |
| GET | `/api/users/{user_id}/tasks` | Fetch all tasks | Yes | `[{id, title, description, completed, created_at}]` |
| POST | `/api/users/{user_id}/tasks` | Create task | Yes | `{id, title, description, completed, created_at}` |
| PUT | `/api/users/{user_id}/tasks/{id}` | Update task | Yes | `{id, title, description, completed, updated_at}` |
| PATCH | `/api/users/{user_id}/tasks/{id}/complete` | Toggle completion | Yes | `{id, completed}` |
| DELETE | `/api/users/{user_id}/tasks/{id}` | Delete task | Yes | `{success: true}` |

### Error Handling

| Status | Scenario | Client Action |
|--------|----------|---------------|
| 400 | Invalid request (e.g., missing title) | Display validation error message |
| 401 | JWT expired or invalid | Clear token, redirect to /login |
| 403 | Accessing another user's task | Display error "Unauthorized"; log security event |
| 404 | Task not found | Display error "Task not found"; refresh task list |
| 409 | Business logic violation | Display specific error message (e.g., "Duplicate email") |
| 500 | Server error | Display generic error "Something went wrong. Try again later." |

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can complete signup and login workflows in under 2 minutes
- **SC-002**: Task creation, update, deletion complete within 2 seconds (p95 latency including API call)
- **SC-003**: Task list loads with ≤50ms of rendering lag, even with 100+ tasks (using virtual scrolling if needed)
- **SC-004**: All form inputs are keyboard-accessible; users can tab through and submit without mouse
- **SC-005**: UI is fully functional and readable on mobile (320px width), tablet (768px), and desktop (1920px)
- **SC-006**: 100% of authentication flows work end-to-end (signup → login → task creation → logout → redirects to login)
- **SC-007**: 100% of CRUD operations enforce user isolation (no cross-user data leakage)
- **SC-008**: Lighthouse accessibility score ≥90 on all pages
- **SC-009**: All error messages are user-friendly and actionable (no technical jargon or error codes to user)
- **SC-010**: Zero console errors or warnings (except expected third-party libs) when using app normally

---

## Technical Design

### Project Structure

```
frontend/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── (auth)/                   # Auth group (no header/footer)
│   │   │   ├── login/
│   │   │   │   └── page.tsx          # Login page
│   │   │   ├── signup/
│   │   │   │   └── page.tsx          # Signup page
│   │   │   └── layout.tsx            # Auth layout (minimal UI)
│   │   ├── (dashboard)/              # Dashboard group (with header/footer)
│   │   │   ├── tasks/
│   │   │   │   ├── page.tsx          # Task list page
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx      # Task create page (optional, can use modal instead)
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx  # Task edit page (optional)
│   │   │   └── layout.tsx            # Dashboard layout (header, footer)
│   │   ├── page.tsx                  # Root page (redirects to /tasks or /login)
│   │   └── layout.tsx                # Root layout (providers)
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   └── AuthGuard.tsx
│   │   ├── tasks/
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskForm.tsx          # Reusable form for create/edit
│   │   │   ├── TaskDeleteConfirm.tsx
│   │   │   └── EmptyTaskState.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx            # Navigation header with logout
│   │   │   └── Footer.tsx
│   │   └── common/
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Modal.tsx
│   │       ├── Spinner.tsx
│   │       └── ErrorAlert.tsx
│   ├── lib/
│   │   ├── api.ts                    # Centralized API client with JWT handling
│   │   ├── auth.ts                   # Better Auth integration
│   │   ├── hooks/
│   │   │   ├── useTasks.ts           # Custom hook for task CRUD
│   │   │   ├── useAuth.ts            # Custom hook for auth state
│   │   │   └── useUser.ts            # Custom hook for user context
│   │   └── utils.ts                  # Utility functions
│   ├── styles/
│   │   └── globals.css               # Tailwind imports
│   └── types/
│       └── index.ts                  # TypeScript types (Task, User, etc.)
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
└── CLAUDE.md                         # Frontend-specific guidance
```

### Key Components

**Pages**:
- `/login` - Login form with email/password
- `/signup` - Registration form with email/password confirmation
- `/tasks` - Main dashboard with task list, create button
- `/tasks/create` - (Optional) Dedicated create task page, or use modal instead
- `/tasks/[id]/edit` - (Optional) Dedicated edit task page, or use modal instead

**Components**:
- `TaskList` - Displays list of tasks with filtering/sorting options
- `TaskItem` - Individual task row with checkbox, title, edit/delete buttons
- `TaskForm` - Reusable form for creating and updating tasks
- `LoginForm` / `SignupForm` - Authentication forms
- `Header` - Navigation bar with logout button
- `AuthGuard` - Middleware/wrapper to protect pages from unauthenticated access

**Custom Hooks**:
- `useTasks()` - Manage task state, fetch, create, update, delete operations
- `useAuth()` - Manage authentication state, token handling
- `useUser()` - Manage user context (email, user_id)

### Styling Approach

- **Framework**: Tailwind CSS (utility-first)
- **Color Palette**: Light mode primary (blue-600), secondary (gray-500), danger (red-600), success (green-600)
- **Typography**: System font stack (default Next.js); 1.25rem headings, 1rem body text
- **Spacing**: 1rem (16px) base unit; consistent padding/margin throughout
- **Responsive Breakpoints**: Mobile-first approach using Tailwind's `sm:`, `md:`, `lg:` prefixes

---

## Responsive Design Notes

### Mobile (<768px)
- Stack form inputs vertically
- Full-width buttons and inputs
- Task list: single column with compact task cards
- Header: hamburger menu or simplified navigation
- Touch targets: ≥44x44px

### Tablet (768px-1023px)
- Form inputs may be side-by-side if space allows
- Task list: 1-2 columns depending on content width
- Header: expanded but simplified

### Desktop (1024px+)
- Form inputs: flexbox side-by-side where appropriate
- Task list: full-width with sorting/filtering header
- Header: full navigation with dropdown menus if needed

---

## Assumptions

1. **Better Auth**: Assumes Better Auth SDK is already installed and configured; frontend provides signup/login via Better Auth's UI or custom form integration
2. **JWT Storage**: JWT token is stored in `localStorage` for simplicity; production should use secure cookies
3. **Single-Page App**: No server-side rendering required for auth pages; client-side hydration is acceptable
4. **API Latency**: Assumes backend API responds within 2 seconds under normal conditions
5. **User ID Format**: User IDs are strings (not UUIDs); embedded in JWT claims for extraction
6. **Email Uniqueness**: Email is the unique identifier for users; no duplicate emails allowed
7. **Task Soft Deletes**: Tasks are hard-deleted (not soft-deleted); no trash/recovery feature in MVP
8. **No Real-Time Sync**: No WebSocket or real-time updates; user must refresh to see changes made by other users
9. **No Offline Support**: App requires internet connectivity; no offline mode or sync queue
10. **Single Device**: User is not expected to have tasks open on multiple devices simultaneously (no conflict resolution)

---

## Acceptance Criteria *(Detailed)*

### Frontend Acceptance Tests (Manual)

1. ✅ **Signup Flow**: User can register with email/password, account is created, user is logged in and redirected to /tasks
2. ✅ **Login Flow**: Registered user can log in with email/password and is redirected to /tasks
3. ✅ **Task List Display**: Authenticated user sees their tasks on /tasks page; no tasks from other users appear
4. ✅ **Create Task**: User can create task with title and description; task appears in list immediately
5. ✅ **Update Task**: User can edit existing task; changes appear in list immediately
6. ✅ **Toggle Completion**: User can click checkbox to mark task complete/incomplete; visual changes applied
7. ✅ **Delete Task**: User can delete task with confirmation modal; task is removed from list
8. ✅ **Logout**: User can log out from any page; redirected to /login; JWT is cleared
9. ✅ **Responsive Design**: App is fully functional and readable on mobile (320px), tablet (768px), and desktop
10. ✅ **Form Validation**: Email/password/task fields validate correctly; error messages display
11. ✅ **Error Handling**: API errors display user-friendly messages; no console errors
12. ✅ **Loading States**: Buttons show loading state during API calls; disabled to prevent double-clicks
13. ✅ **Authorization**: Unauthenticated users cannot access /tasks; redirected to /login
14. ✅ **Token Persistence**: User remains logged in after page refresh (token stored in localStorage)
15. ✅ **Lighthouse Score**: Accessibility ≥90, Performance ≥85, Best Practices ≥90

---

## Dependencies

### External Libraries
- `next@16+` - React framework with App Router
- `typescript@5+` - Type safety
- `react@18+` - UI framework
- `better-auth` - Authentication library (JWT issuance and verification on backend)
- `axios` or `fetch` - HTTP client for API calls
- `tailwindcss@4+` - Utility-first CSS framework

### Internal Dependencies
- `lib/api.ts` - Centralized API client with JWT attachment
- `lib/auth.ts` - Better Auth integration
- `lib/hooks/` - Custom hooks for state management
- `components/common/` - Reusable UI components (Button, Input, Modal, etc.)

---

## Implementation Notes

- **No Redux/Zustand for MVP**: Use React Context + useState for simple state management; upgrade to Zustand/Redux if needed in future phases
- **API Client Pattern**: Create single instance in `lib/api.ts` that handles JWT attachment, error handling, and redirects to /login on 401
- **Form Validation**: Use client-side validation libraries like `zod` or `react-hook-form` for schema validation
- **Loading Skeletons**: Consider skeleton screens for initial task list load for better perceived performance
- **Error Boundaries**: Wrap components with error boundaries to catch and display errors gracefully
- **Accessibility**: Use semantic HTML (`<button>`, `<form>`, `<input type="email">`), ARIA labels, and keyboard navigation
- **Testing**: Unit tests for hooks (useTasks, useAuth); integration tests for pages and forms via Playwright or Cypress

---

## Notes for Frontend Engineer Agent

- **Start with auth**: Implement login/signup first; they are P1 and required for all other features
- **Use Tailwind**: No custom CSS outside of Tailwind utilities; leverage dark mode support for future enhancement
- **Component-driven**: Build reusable components (Button, Input, Modal) first; use them in pages
- **Type Safety**: Enable strict TypeScript mode; no `any` types; define interfaces for Task, User, API responses
- **Testing**: Write tests for critical paths (auth, task CRUD); aim for ≥80% coverage on hooks
- **Code Style**: Follow Airbnb ESLint config; use Prettier for formatting
- **Commit Message Format**: `feat(auth): implement login and signup pages` or `fix(tasks): prevent double-submission on create button`
- **Do Not Implement Backend**: This spec is frontend-only; do not create FastAPI endpoints or database migrations


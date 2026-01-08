# Implementation Tasks: Frontend UI for Phase II Todo Web App

**Branch**: `1-frontend-ui` | **Date**: 2026-01-08 | **Spec**: [Feature Specification](./spec.md) | **Plan**: [Implementation Plan](./plan.md)

---

## Task Organization

Tasks are organized by user story (P1 stories first, then P2). Each story is independently testable. Parallel execution possible within each phase.

---

## Phase 1: Setup & Foundation

Setup shared infrastructure for all user stories.

### Phase 1A: Project Initialization

- [x] T001 Initialize Next.js 16+ project with TypeScript strict mode, Tailwind CSS, ESLint, Prettier in `frontend/` directory
- [x] T002 [P] Create project structure: `src/app/`, `src/components/`, `src/lib/`, `src/types/`, `tests/`
- [x] T003 [P] Configure tsconfig.json (strict mode, path aliases @/*, moduleResolution bundler)
- [x] T004 [P] Setup Tailwind CSS: `tailwind.config.js`, `postcss.config.js`, `src/styles/globals.css`
- [x] T005 [P] Configure ESLint rules for React, TypeScript, Next.js (`.eslintrc.js`)
- [x] T006 [P] Configure Prettier formatting (`.prettierrc.js`, add npm scripts: lint, format)
- [x] T007 Create `.env.example` with `NEXT_PUBLIC_API_BASE_URL` and `NEXT_PUBLIC_BETTER_AUTH_SECRET`
- [x] T008 Setup npm scripts: `dev`, `build`, `start`, `lint`, `lint:fix`, `format`, `test`, `test:e2e`

### Phase 1B: Core API & Auth Infrastructure

- [x] T009 Create API client in `src/lib/api.ts` with axios instance, JWT token attachment interceptor, 401 redirect interceptor
- [x] T010 [P] Create TypeScript interfaces in `src/types/index.ts` (User, Task, AuthState, TaskState, UIState)
- [x] T011 [P] Create auth context in `src/lib/auth.ts` with Better Auth integration (provider setup)
- [x] T012 Create `src/lib/hooks/useAuth.ts` hook: login, signup, logout, token management
- [x] T013 Create `src/lib/hooks/useTasks.ts` hook: fetch, create, update, delete, toggle complete operations
- [x] T014 Create `src/lib/utils.ts` with utility functions (token validation, error formatting, date formatting)

### Phase 1C: Reusable UI Components

- [x] T015 [P] Create common Button component in `src/components/common/Button.tsx` (variants: primary, secondary, danger, loading states)
- [x] T016 [P] Create common Input component in `src/components/common/Input.tsx` (email, password, text, with error display)
- [x] T017 [P] Create common Modal component in `src/components/common/Modal.tsx` (title, body, footer, close button)
- [x] T018 [P] Create common Spinner component in `src/components/common/Spinner.tsx` (inline, overlay)
- [x] T019 [P] Create common ErrorAlert component in `src/components/common/ErrorAlert.tsx` (dismissible, styled)
- [x] T020 Create Toast/Notification system in `src/components/common/Toast.tsx` (context-based, auto-dismiss)

### Phase 1D: Layouts

- [x] T021 [P] Create root layout in `src/app/layout.tsx` with providers (auth context, toast provider)
- [x] T022 [P] Create auth group layout in `src/app/(auth)/layout.tsx` (minimal UI: centered form, no header/footer)
- [x] T023 Create dashboard group layout in `src/app/(dashboard)/layout.tsx` (header, footer, logout button)
- [x] T024 Create Header component in `src/components/layout/Header.tsx` (logo, user email, logout button)
- [x] T025 [P] Create Footer component in `src/components/layout/Footer.tsx` (simple copyright, links)

---

## Phase 2: Foundation - Shared Components

Blocking prerequisites for all user stories.

- [x] T026 [P] Create AuthGuard wrapper component in `src/components/auth/AuthGuard.tsx` (redirect to /login if not authenticated)
- [x] T027 [P] Create root page in `src/app/page.tsx` with redirect logic (authenticated → /tasks, not authenticated → /login)
- [x] T028 Create form validation schemas in `src/lib/validation.ts` (login schema, signup schema, task schema using zod)
- [x] T029 Setup React Hook Form integration with zod resolver for form validation

---

## Phase 3: User Story 1 - User Signup (P1)

**Goal**: User can register with email/password, JWT token stored, redirected to /tasks

**Independent Test**: (1) Navigate to /signup, (2) Enter valid email/password, (3) Submit, (4) Verify token in localStorage, (5) Verify redirect to /tasks

### US1: Implementation Tasks

- [ ] T030 [US1] Create signup form component in `src/components/auth/SignupForm.tsx` with fields: email, password, confirm password
- [ ] T031 [US1] Implement form validation: email format, password ≥8 chars, password match
- [ ] T032 [US1] Add error display for each field (email already registered, invalid format, etc.)
- [ ] T033 [US1] Create signup page in `src/app/(auth)/signup/page.tsx` with SignupForm component
- [ ] T034 [US1] Implement signup API call in `useAuth` hook: POST /auth/signup with email, password
- [ ] T035 [US1] Handle signup success: store user, token in localStorage, set auth context, redirect to /tasks
- [ ] T036 [US1] Handle signup errors: display validation errors (400), conflict errors (409), server errors (500)
- [ ] T037 [US1] Add button loading state during signup request
- [ ] T038 [US1] Add link to /login page for existing users
- [ ] T039 [US1] Test: Manual signup flow - verify token in localStorage, verify redirect, verify auth header on next API call

---

## Phase 4: User Story 2 - User Login (P1)

**Goal**: User can log in with email/password, JWT token stored, redirected to /tasks

**Independent Test**: (1) Navigate to /login, (2) Enter credentials, (3) Submit, (4) Verify token stored, (5) Verify redirect to /tasks

### US2: Implementation Tasks

- [ ] T040 [US2] Create login form component in `src/components/auth/LoginForm.tsx` with fields: email, password
- [ ] T041 [US2] Implement form validation: email required, password required
- [ ] T042 [US2] Add error display for login (invalid credentials, server error)
- [ ] T043 [US2] Create login page in `src/app/(auth)/login/page.tsx` with LoginForm component
- [ ] T044 [US2] Implement login API call in `useAuth` hook: POST /auth/login with email, password
- [ ] T045 [US2] Handle login success: store user, token in localStorage, set auth context, redirect to /tasks
- [ ] T046 [US2] Handle login errors: display "Invalid email or password" (401), server errors
- [ ] T047 [US2] Add button loading state during login request
- [ ] T048 [US2] Add link to /signup page for new users
- [ ] T049 [US2] Add redirect: if already logged in, redirect to /tasks (no double-login)
- [ ] T050 [US2] Test: Manual login flow - verify token storage, redirect, auth on subsequent calls

---

## Phase 5: User Story 8 - User Logout (P1)

**Goal**: User can log out, token cleared, redirected to /login

**Independent Test**: (1) Log in, (2) Click logout, (3) Verify token removed from localStorage, (4) Verify redirect to /login, (5) Verify 401 on unauth API call

### US8: Implementation Tasks

- [ ] T051 [US8] Implement logout function in `useAuth` hook: clear token, user, redirect to /login
- [ ] T052 [US8] Add logout button to Header component in `src/components/layout/Header.tsx`
- [ ] T053 [US8] Implement logout handler: call useAuth logout, verify token removal from localStorage
- [ ] T054 [US8] Add route protection: accessing /tasks without token redirects to /login
- [ ] T055 [US8] Test: Manual logout - verify token cleared, redirect to /login, unauthenticated API calls fail

---

## Phase 6: User Story 3 - View All Tasks (P1)

**Goal**: Authenticated user sees list of their tasks (no cross-user data)

**Independent Test**: (1) Log in, (2) Verify task list loaded, (3) Verify only user's tasks shown, (4) Verify empty state if no tasks

### US3: Implementation Tasks

- [x] T056 [US3] Create TaskList component in `src/components/tasks/TaskList.tsx` (renders array of tasks)
- [x] T057 [US3] Create TaskCard component in `src/components/tasks/TaskCard.tsx` (displays task title, description, completed status, created_at)
- [x] T058 [US3] Add visual distinction for completed tasks (strikethrough or dimmed)
- [x] T059 [US3] Create EmptyTaskState component in `src/components/tasks/EmptyTaskState.tsx` (message: "No tasks yet. Create your first task!")
- [x] T060 [US3] Create tasks page in `src/app/(dashboard)/tasks/page.tsx` with TaskList, new task button
- [x] T061 [US3] Implement task fetch on page load in `useAuth` context: GET /api/users/{user_id}/tasks
- [x] T062 [US3] Handle loading state: show spinner while fetching tasks
- [x] T063 [US3] Handle error state: display error message, offer retry
- [x] T064 [US3] Handle empty state: show EmptyTaskState when no tasks
- [x] T065 [US3] Add task sorting: incomplete tasks first, then by created_at descending
- [x] T066 [US3] Test: Manual task list view - verify JWT attached, verify only user's tasks, verify empty state

---

## Phase 7: User Story 4 - Create New Task (P1)

**Goal**: User can create task with title/description, appears immediately in list

**Independent Test**: (1) On /tasks, (2) Click "New Task", (3) Enter title/description, (4) Submit, (5) Verify appears in list

### US4: Implementation Tasks

- [x] T067 [US4] Create TaskForm component in `src/components/tasks/TaskForm.tsx` (fields: title, description, for create/edit reuse)
- [x] T068 [US4] Implement form validation: title required, title ≤100 chars, description ≤500 chars
- [x] T069 [US4] Add error display for each field
- [x] T070 [US4] Create modal/page for task creation (option: modal on /tasks or dedicated /tasks/create page)
- [x] T071 [US4] Add "New Task" button to TaskList component, opens task form modal
- [x] T072 [US4] Implement create task API call in `useTasks` hook: POST /api/users/{user_id}/tasks
- [x] T073 [US4] Handle create success: add new task to list, close modal, show success toast
- [x] T074 [US4] Handle create errors: display validation errors (400), server errors (500)
- [x] T075 [US4] Add button loading state "Creating..." during submit
- [x] T076 [US4] Disable button during submit to prevent double-submission
- [x] T077 [US4] Add cancel button to close modal without creating
- [x] T078 [US4] Test: Manual create flow - verify task appears in list, verify API call, verify validation errors

---

## Phase 8: User Story 6 - Mark Task Complete (P1)

**Goal**: User can toggle task completion with checkbox, visual change applied

**Independent Test**: (1) View tasks, (2) Click checkbox on incomplete task, (3) Verify marked complete, (4) Click again, (5) Verify reverts

### US6: Implementation Tasks

- [ ] T079 [US6] Add checkbox to TaskCard component (shows completion status)
- [ ] T080 [US6] Implement checkbox change handler: call toggle complete API
- [ ] T081 [US6] Implement toggle complete API call in `useTasks` hook: PATCH /api/users/{user_id}/tasks/{id}/complete
- [ ] T082 [US6] Add optimistic update: toggle UI before API response
- [ ] T083 [US6] Add loading state to checkbox during API call
- [ ] T084 [US6] Revert optimistic update on API error
- [ ] T085 [US6] Apply visual styling: strikethrough and gray text for completed tasks
- [ ] T086 [US6] Test: Manual toggle - verify checkbox state, verify API call, verify visual changes

---

## Phase 9: User Story 5 - Update Task (P2)

**Goal**: User can edit task title/description, changes reflected immediately

**Independent Test**: (1) View task, (2) Click edit, (3) Change title/description, (4) Save, (5) Verify changes in list

### US5: Implementation Tasks

- [x] T087 [US5] Reuse TaskForm component for edit (add mode prop: create vs edit)
- [x] T088 [US5] Pre-fill form with current task data when editing
- [x] T089 [US5] Create edit modal/page (option: modal triggered from TaskCard or dedicated /tasks/[id]/edit page)
- [x] T090 [US5] Add "Edit" button to TaskCard component, opens edit form
- [x] T091 [US5] Implement update task API call in `useTasks` hook: PUT /api/users/{user_id}/tasks/{id}
- [x] T092 [US5] Handle update success: update task in list, close modal, show success toast
- [x] T093 [US5] Handle update errors: display validation errors, server errors
- [x] T094 [US5] Add button loading state "Saving..." during submit
- [x] T095 [US5] Disable button during submit to prevent double-submission
- [x] T096 [US5] Test: Manual edit flow - verify changes in list, verify API call, verify validation

---

## Phase 10: User Story 7 - Delete Task (P2)

**Goal**: User can delete task with confirmation, task removed from list

**Independent Test**: (1) View task, (2) Click delete, (3) Confirm modal, (4) Verify task removed, (5) Verify API call

### US7: Implementation Tasks

- [x] T097 [US7] Add "Delete" button to TaskCard component
- [x] T098 [US7] Create TaskDeleteConfirm component in `src/components/tasks/TaskDeleteConfirm.tsx` (confirmation modal)
- [x] T099 [US7] Implement delete handler: show confirmation modal
- [x] T100 [US7] Implement delete task API call in `useTasks` hook: DELETE /api/users/{user_id}/tasks/{id}
- [x] T101 [US7] Handle delete success: remove task from list, close modal, show success toast
- [x] T102 [US7] Handle delete errors: display error, keep task in list
- [x] T103 [US7] Add button loading state during delete
- [x] T104 [US7] Add cancel button to close modal without deleting
- [x] T105 [US7] Test: Manual delete flow - verify confirmation shown, verify task removed on confirm, verify API call

---

## Phase 11: Polish & Cross-Cutting

### Responsive Design

- [ ] T106 [P] Ensure all pages responsive: mobile (<768px), tablet (768-1023px), desktop (1024px+)
- [ ] T107 [P] Test on mobile viewport: verify text readable, buttons tappable (≥44x44px), layout stacked
- [ ] T108 [P] Test on tablet viewport: verify layout adapts, forms side-by-side if space
- [ ] T109 [P] Test on desktop viewport: verify full-width usage, proper spacing

### Error Handling & User Feedback

- [ ] T110 Add global error boundary in root layout (catch React errors)
- [ ] T111 Add network error handling: show banner if no connectivity
- [ ] T112 Add API error handling: map error codes to user-friendly messages
- [ ] T113 Add token expiration handling: redirect to /login on 401
- [ ] T114 Add form validation messages: display inline next to fields
- [ ] T115 Test error scenarios: network failure, invalid credentials, server error

### Accessibility

- [ ] T116 Verify semantic HTML: `<form>`, `<button>`, `<input type="email">`, `<label>`
- [ ] T117 Verify keyboard navigation: tab through all interactive elements
- [ ] T118 Verify ARIA labels: buttons with icons have `aria-label`, form fields have `<label>`
- [ ] T119 Verify color contrast: 4.5:1 for normal text, test with Lighthouse
- [ ] T120 Run Lighthouse audit: target ≥90 for accessibility, ≥85 for performance

### Testing

- [ ] T121 Write unit tests for `useAuth` hook: signup, login, logout, token storage
- [ ] T122 Write unit tests for `useTasks` hook: fetch, create, update, delete, toggle
- [ ] T123 Write component tests for TaskForm: validation, submit, error display
- [ ] T124 Write component tests for LoginForm, SignupForm: validation, submit
- [ ] T125 Write e2e test: complete user journey (signup → create task → logout → login)

### Code Quality

- [ ] T126 Run `npm run lint`: fix all ESLint warnings and errors
- [ ] T127 Run `npm run format`: ensure code follows Prettier style
- [ ] T128 Run `npm run type-check`: verify no TypeScript errors
- [ ] T129 Commit code with message format: `feat(tasks): add create task functionality` + co-author

---

## Summary

**Total Tasks**: 129
**P1 Stories**: US1 (Signup), US2 (Login), US3 (View Tasks), US4 (Create), US6 (Complete), US8 (Logout)
**P2 Stories**: US5 (Update), US7 (Delete)

**Parallel Opportunities**:
- Phase 1B: T009-T014 (API, auth, hooks)
- Phase 1C: T015-T020 (UI components)
- Phase 1D: T021-T025 (layouts)
- Phase 3: T030-T039 (signup flow, independent)
- Phase 4: T040-T050 (login flow, independent)
- Phase 6: T056-T066 (task list, independent once US1+US2 done)

**MVP Scope** (Phase II Launch):
- Phases 1-8: Covers all P1 stories (signup, login, logout, view tasks, create, complete toggle)
- Est. effort: 80-100 hours for experienced frontend engineer

**Phase II.1 Enhancements**:
- Phase 9-10: Update and delete task features (P2)
- Advanced features: Search, filter, sort, pagination

---

**Status**: ✅ Ready for implementation
**Next**: Frontend engineer agent executes tasks in order
**Branch**: `1-frontend-ui`


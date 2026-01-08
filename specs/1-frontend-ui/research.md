# Research Phase: Frontend UI Implementation

**Date**: 2026-01-08
**Feature**: Frontend UI for Phase II Todo Web App
**Status**: Complete - All NEEDS CLARIFICATION items resolved

---

## Overview

This document consolidates research on technology choices, best practices, and architecture patterns for the Phase II Frontend UI implementation. All decisions align with constitution.md v2.0 and specification requirements.

---

## Technology Stack Rationale

### Next.js 16+ with App Router

**Decision**: Use Next.js 16+ with App Router (not Pages Router)

**Rationale**:
- App Router is the modern, recommended approach for Next.js (stable as of 2026)
- File-based routing with nested layouts enables clean structure
- Server components reduce JavaScript bundle size
- Built-in support for async components and Suspense
- Middleware support for authentication guards
- Streaming support for performance optimization

**Alternatives Considered**:
- Pages Router: Older, less modern; App Router is upgrade path
- Create React App: No built-in routing, optimization, or server-side features
- Remix: Excellent but adds complexity; Next.js sufficient for MVP

**Best Practices Adopted**:
- Use `src/app/` directory structure (not root-level `app/`)
- Organize with route groups: `(auth)`, `(dashboard)`
- Use layout.tsx for shared UI (header, footer, auth wrapper)
- Implement route-based code splitting automatically

---

### React 18 & TypeScript 5

**Decision**: React 18 with TypeScript in strict mode

**Rationale**:
- React 18 includes concurrent rendering, automatic batching, transitions
- Suspense for async components (future enhancement)
- TypeScript strict mode catches errors at compile-time
- TypeScript 5: Latest features, excellent IDE support, 0 runtime overhead

**Alternatives Considered**:
- JavaScript (untyped): Risk of runtime errors; harder to refactor
- TypeScript non-strict: Defeats purpose of type safety

**Best Practices Adopted**:
- Enable `"strict": true` in tsconfig.json
- Use `React.FC` or function component syntax (no PropTypes)
- Define all props and return types explicitly
- Use discriminated unions for complex state

---

### Tailwind CSS 4+

**Decision**: Utility-first CSS framework Tailwind CSS 4

**Rationale**:
- JIT compilation: Only used classes included in final CSS
- Responsive design utilities built-in (sm:, md:, lg:, xl:, 2xl:)
- Dark mode support (prepare for Phase II.1 enhancement)
- No runtime CSS-in-JS (smaller bundle, faster)
- Industry standard for Next.js projects
- Accessibility utilities (focus:, aria-*, etc.)

**Alternatives Considered**:
- CSS Modules: More verbose; requires BEM naming discipline
- Styled Components: Runtime CSS-in-JS; larger bundle
- Material-UI/Chakra: Component-driven but heavier
- PostCSS + vanilla CSS: Slower to develop, more boilerplate

**Best Practices Adopted**:
- Create custom components (Button, Input, Modal) with Tailwind
- Use `@apply` directive for repeated patterns (sparingly)
- Leverage responsive modifiers (mobile-first approach)
- Use color palette from Tailwind theme (customize if needed)

---

### Better Auth for Authentication

**Decision**: Better Auth SDK for signup/login; JWT token from backend

**Rationale**:
- Better Auth handles password hashing, email verification (if configured)
- OAuth support (for Phase II.1 social auth)
- Active maintenance and good documentation
- Smaller footprint than NextAuth.js
- Integrates cleanly with FastAPI backend

**Alternatives Considered**:
- NextAuth.js: Heavier; more opinionated
- Auth0: Vendor lock-in; adds external dependency
- Firebase Auth: Vendor lock-in; adds cost
- Custom auth: Too much security risk; reinventing wheel

**Best Practices Adopted**:
- Frontend calls Better Auth endpoints for signup/login
- Backend provides JWT token to frontend
- Frontend stores JWT in localStorage (upgrade to secure cookies in production)
- All subsequent API requests include Authorization: Bearer {token} header

---

### Form Handling: React Hook Form + zod

**Decision**: React Hook Form for state management; zod for schema validation

**Rationale**:
- React Hook Form: Minimal re-renders (uncontrolled components)
- zod: TypeScript-first; compile-time and runtime type safety
- Combined: Industry standard for modern React forms
- Lightweight: ~8KB + ~10KB total (vs Formik ~15KB)

**Alternatives Considered**:
- Formik: Good but more verbose; more re-renders
- Native HTML5 validation: Insufficient for complex rules
- Custom validation: Too much boilerplate
- TanStack Form: Overkill for MVP

**Best Practices Adopted**:
- Define zod schema first; derive TypeScript types with `z.infer<typeof schema>`
- Use `useForm` hook for form state
- Display validation errors next to fields in real-time
- Disable submit button during submission (prevent double-submission)

---

### HTTP Client: axios + Custom Wrapper

**Decision**: axios with custom wrapper in `/lib/api.ts` for JWT attachment

**Rationale**:
- axios: Popular, well-documented, supports interceptors
- Interceptors enable automatic JWT attachment to all requests
- Custom wrapper centralizes error handling and response parsing
- Easier to mock in tests than fetch API

**Alternatives Considered**:
- fetch API: Works but requires more boilerplate; less convenient
- TanStack Query (React Query): Adds complexity; not needed for CRUD
- SWR: Good for data fetching but adds state management overhead

**Best Practices Adopted**:
- Create axios instance with custom interceptors
- Interceptor 1: Add Authorization header with JWT before request
- Interceptor 2: Catch 401 errors and redirect to /login
- Interceptor 3: Transform response to remove unnecessary fields
- Centralize all API calls in custom hooks (useTasks, useAuth, etc.)

---

### State Management: React Context + useState

**Decision**: React Context + useState for MVP; optional upgrade to Zustand in Phase II.1

**Rationale**:
- React Context is built-in; no external dependency
- Sufficient for MVP with <100 components and <5 pages
- useState is idiomatic for component-level state
- Custom hooks (useAuth, useTasks) encapsulate state logic
- Avoids premature optimization with external state library

**Alternatives Considered**:
- Redux: Overkill for MVP; adds boilerplate and complexity
- Zustand: Excellent but not needed now; easy to migrate later
- Jotai/Recoil: Good but less battle-tested than Redux/Zustand

**Best Practices Adopted**:
- Create AuthContext for user and JWT state
- Create TaskContext for task list and filter state
- Use custom hooks to encapsulate Context usage
- Keep component state local unless shared across subtree

**Future Enhancement (Phase II.1)**:
- If state management becomes complex, migrate to Zustand
- Zustand is drop-in replacement with minimal changes required

---

### Component Testing: Vitest + React Testing Library + Playwright

**Decision**: Vitest (unit), React Testing Library (component), Playwright (e2e)

**Rationale**:
- Vitest: 10x faster than Jest; Vite-native; ESM support
- React Testing Library: Tests user behavior not implementation; encourages accessible components
- Playwright: Cross-browser e2e testing; supports Chrome, Firefox, Safari, Edge; debuggable
- Combined: Modern testing stack; all tests run in CI/CD

**Alternatives Considered**:
- Jest: Heavier; slower; CommonJS by default
- Cypress: Slower e2e; Electron-based; less reliable
- No tests: Unacceptable for auth/security-critical code

**Best Practices Adopted**:
- Write unit tests for custom hooks (useTasks, useAuth)
- Write component tests for complex components (TaskForm, TaskList)
- Write e2e tests for complete user journeys (signup → login → create task → logout)
- Aim for ≥80% code coverage on hooks and components
- Mock API calls in unit/component tests; real API in e2e tests

**Test Pyramid**:
- Unit tests: 70% (hooks, utilities)
- Component tests: 20% (complex components, integration)
- E2E tests: 10% (critical user journeys)

---

## Performance Optimization Strategy

### Bundle Size

| Target | Approach |
|--------|----------|
| <100KB JS | Code splitting, tree-shaking, minification |
| <50KB CSS | Tailwind JIT, unused CSS removal |
| <30KB vendor libs | axios (15KB), react-hook-form (8KB), zod (10KB) |

**Implementation**:
- Dynamic imports for heavy components (modals, forms)
- Next.js automatic code splitting per route
- Tailwind tree-shaking removes unused classes
- No bloat dependencies (no utility libraries)

### Runtime Performance

| Target | Approach |
|--------|----------|
| <50ms render lag | Virtual scrolling for large lists, React.memo, useMemo |
| <2s API response | Optimistic updates, loading feedback |
| 60 fps interactions | Debouncing rapid clicks, CSS animations over JS |

**Implementation**:
- Use React.memo for expensive TaskCard components
- Use useMemo for filtered/sorted task lists
- Debounce form inputs and search
- Use CSS Transition for animations (not JS)

### Image & Asset Optimization

- Next.js Image component for responsive images
- Font subsetting (no full Google Fonts)
- Lazy load images below fold
- Compress images with Next.js image optimization

---

## Security Considerations

### JWT Token Storage

**Decision**: localStorage for MVP; upgrade to secure cookies in production Phase II.1

**Why localStorage**:
- Simple to implement
- Sufficient for MVP (not production-grade)
- Accessible to JavaScript (allows auto-attach via interceptor)

**Security Implications**:
- Vulnerable to XSS (mitigated by React's auto-escaping)
- Not vulnerable to CSRF (SPA + JWT approach)
- Upgrade to secure, HTTP-only cookies for production

**Implementation**:
- Store JWT in `localStorage.setItem('token', token)`
- Retrieve in API client interceptor
- Clear on logout: `localStorage.removeItem('token')`
- Check on app init: redirect to /login if no token and accessing protected route

### XSS Protection

**Approach**: React auto-escapes strings; no dangerouslySetInnerHTML unless necessary

**Implementation**:
- Use `{task.description}` directly (auto-escaped)
- Never use `innerHTML` or `dangerouslySetInnerHTML`
- Sanitize user input on backend (API validation)
- Content Security Policy header (backend responsibility)

### CORS Security

**Approach**: Explicitly configure CORS on backend; no wildcard `*`

**Implementation**:
- Frontend requests http://localhost:8000 (dev) or production API domain
- Backend validates Origin header and returns Access-Control-Allow-Origin
- No credentials in CORS headers for GET requests (not needed for JWT)

### Password Security

**Approach**: Better Auth handles password hashing on backend

**Frontend Responsibility**:
- Validate password ≥8 characters (UX, not security)
- Send over HTTPS only (production)
- Never log, display, or store password in localStorage

---

## Accessibility (WCAG 2.1 AA) Strategy

### Semantic HTML

**Approach**: Use correct HTML elements; not divs for everything

**Implementation**:
- `<button>` for all clickable actions (not div + onClick)
- `<form>` for forms (not divs + manual validation)
- `<input type="email">` for email fields (native validation + mobile keyboard)
- `<label htmlFor="id">` for form labels
- `<h1>`, `<h2>`, etc. for headings (not divs with large font)

### Keyboard Navigation

**Approach**: All interactive elements accessible via keyboard

**Implementation**:
- Tab order follows logical flow (set tabIndex if needed)
- Focus styles visible (Tailwind focus: utility)
- Modals trap focus (focus moves within modal when open)
- Escape key closes modals and confirms deletion

### Screen Reader Support

**Approach**: ARIA labels and live regions for dynamic content

**Implementation**:
- `<label htmlFor="id">` for form fields
- `aria-label="Edit task"` for icon buttons
- `aria-live="polite"` for loading states
- `aria-describedby="error-message"` for validation errors

### Color Contrast

**Approach**: 4.5:1 contrast ratio for normal text; 3:1 for large text

**Implementation**:
- Use Tailwind color palette (tested for contrast)
- Test with Lighthouse DevTools
- No color as only indicator (e.g., red for error + text message)

### Responsive Design

**Approach**: Mobile-first; text readable at any zoom level

**Implementation**:
- Minimum font size 14px (Tailwind base text size)
- Touch targets ≥44x44px on mobile
- Flexible layouts (not fixed widths)
- Test at 320px, 768px, 1024px+

---

## Error Handling Strategy

### API Errors

| Status | Frontend Behavior |
|--------|------------------|
| 400 | Display validation errors next to fields |
| 401 | Clear token; redirect to /login |
| 403 | Show error toast; refresh list |
| 404 | Show error toast; remove from list |
| 409 | Show specific error message (duplicate email, etc.) |
| 500 | Show generic error; suggest retry |

**Implementation**:
- Create error boundary at root level
- Custom hook wraps API calls; catches errors; displays toast
- Validation errors map to form fields via react-hook-form

### Network Errors

**Approach**: Graceful degradation; user feedback

**Implementation**:
- Network timeout: Show error after 5 seconds; offer retry
- No connection: Show "offline" banner; disable API calls
- Slow connection: Show spinner; user can cancel

---

## Deployment & CI/CD Considerations

### Environment Variables

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000  (dev) / https://api.todomain.com (prod)
NEXT_PUBLIC_BETTER_AUTH_SECRET=your_secret_key
```

### Build & Deployment

- `npm run build`: Verifies TypeScript, runs tests, builds for production
- Deployed to Vercel (recommended) or self-hosted via docker-compose
- GitHub Actions: Lint, test, build on push to main

### Monitoring

- Sentry for error tracking (Phase II.1)
- Vercel Analytics for performance monitoring (Phase II.1)
- User feedback surveys (Phase III)

---

## Summary Table: All Decisions

| Decision | Choice | Why | Alternative |
|----------|--------|-----|-------------|
| Framework | Next.js 16+ App Router | Modern; built-in optimization | Pages Router, CRA |
| React | React 18 | Concurrent rendering | React 17 |
| Language | TypeScript strict | Type safety | JavaScript |
| Styling | Tailwind CSS 4 | Utility-first; JIT | CSS Modules, Styled |
| Auth | Better Auth + JWT | Proven; lightweight | NextAuth, Auth0 |
| Forms | React Hook Form + zod | Performance + safety | Formik, native HTML5 |
| HTTP | axios custom wrapper | Interceptors, convenience | fetch, TanStack Query |
| State | Context + useState | Minimal deps; scalable | Redux, Zustand |
| Testing | Vitest + RTL + Playwright | Modern; fast; complete | Jest, Cypress |
| CSS Animations | CSS Transitions | No JS overhead | Framer Motion |
| Token Storage | localStorage (MVP) | Simple; good for MVP | Secure cookies (production) |

---

## Risk Mitigation

| Risk | Mitigation |
|------|-----------|
| JWT exposed via XSS | React auto-escapes; CSP header (backend) |
| Slow API responses | Optimistic updates; loading feedback |
| Large task list lag | Virtual scrolling; pagination |
| Mobile usability | Mobile-first Tailwind design; testing on 320px+ |
| Accessibility missing | Lighthouse audit; keyboard navigation tests |
| Type errors in production | TypeScript strict mode; CI/CD type-check |

---

**Research Status**: ✅ Complete
**All Clarifications Resolved**: ✅ Yes
**Ready for Plan Review**: ✅ Yes


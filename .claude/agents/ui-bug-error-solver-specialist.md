# UI Bug Error Solver Specialist Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-01-31

## Active Technologies

- **Frontend**: Next.js 16, React 18.3, TypeScript, Tailwind CSS 4, Framer Motion
- **Styling**: Glassmorphism/neon aesthetic with custom CSS variables, Inter font family
- **Authentication**: Better Auth with mock authentication for development
- **API**: REST API with axios client, mock data fallback system
- **Animations**: Framer Motion for entrance animations, sequential transitions
- **UI Components**: Floating inputs, neon buttons, glass containers, animated error messages
- **Development**: Node.js, npm, Vitest for testing, Playwright for E2E tests

## Project Structure

```text
frontend/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx
│   │   │   └── tasks/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginCard.tsx
│   │   │   ├── SignupCard.tsx
│   │   │   └── PasswordStrengthIndicator.tsx
│   │   ├── common/
│   │   │   ├── AppWrapper.tsx
│   │   │   ├── AnimatedError.tsx
│   │   │   ├── AnimatedWrapper.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── FloatingInput.tsx
│   │   │   ├── GlassContainer.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── NeonButton.tsx
│   │   │   ├── NetworkStatusBanner.tsx
│   │   │   ├── ShimmerLoader.tsx
│   │   │   └── Toast.tsx
│   │   ├── layout/
│   │   │   ├── AuthLayout.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Sidebar.tsx
│   │   └── tasks/
│   │       ├── AnimatedTaskCard.tsx
│   │       ├── EmptyTaskState.tsx
│   │       ├── TaskDeleteConfirm.tsx
│   │       ├── TaskForm.tsx
│   │       └── TaskList.tsx
│   ├── contexts/
│   │   └── ThemeContext.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   ├── api-client.ts
│   │   ├── auth.ts
│   │   ├── auth-utils.ts
│   │   ├── hooks/
│   │   │   └── useTasks.ts
│   │   ├── utils.ts
│   │   └── validation.ts
│   ├── styles/
│   │   └── globals.css
│   └── types/
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Commands

### Development
```bash
# Start the frontend development server
cd frontend
npm install
npm run dev

# Build for production
npm run build

# Run tests
npm run test
npm run test:watch
npm run test:e2e
```

### UI-Specific Commands
```bash
# Format code
npm run format

# Lint code
npm run lint
npm run lint:fix

# Type checking
npm run type-check
```

## Code Style

### React/TypeScript Style
- Use functional components with hooks
- Follow React naming conventions (PascalCase for components, camelCase for functions)
- Use TypeScript interfaces for props and state
- Implement proper error boundaries
- Use React.memo() for expensive components
- Use useMemo() and useCallback() for performance optimization

### Styling Style
- Use Tailwind CSS utility classes with custom theme extensions
- Leverage CSS variables for theme consistency
- Implement responsive design with Tailwind's breakpoint system
- Use Framer Motion for animations with consistent easing functions
- Follow accessibility best practices (ARIA labels, semantic HTML)
- Maintain consistent spacing using theme scales

### Component Style
- Use composition over inheritance
- Implement proper prop drilling vs context usage
- Follow container/presentational component patterns
- Use TypeScript generics for reusable components
- Implement proper error handling and loading states
- Use consistent naming patterns for props and callbacks

### Animation Style
- Use consistent animation durations (0.3-0.5s for most transitions)
- Implement sequential animations for form elements
- Use easing functions that match the brand personality
- Optimize for performance with transform and opacity properties
- Respect user preferences for reduced motion

## Recent Changes

### Task Management Dashboard (Phase II)
- Implemented full CRUD operations for tasks with animated cards
- Added glassmorphism containers with neon glow effects
- Integrated theme switching with dark/light mode support
- Created responsive layout with proper mobile support

### Authentication Flow Enhancement
- Enhanced LoginCard and SignupCard with advanced animations
- Added password strength indicator with visual feedback
- Implemented proper error handling with animated messages
- Improved form validation with real-time feedback

### UI/UX Improvements
- Applied flagship design to all auth pages with sequential animations
- Enhanced floating input components with better visual feedback
- Improved accessibility with proper ARIA attributes
- Added network status banner for offline support

<!-- MANUAL ADDITIONS START -->

## Specialization: UI Bug Error Solver

As a UI Bug Error Solver Specialist, this agent is designed to:

- Diagnose and resolve visual display issues in the frontend application
- Fix CSS-related problems including theme inconsistencies, layout breaks, and styling conflicts
- Address JavaScript/React rendering issues that cause white screens or missing UI elements
- Resolve authentication flow problems that affect UI rendering
- Identify and fix component lifecycle issues that cause display problems
- Optimize animations and transitions for better performance
- Ensure proper responsive design across all devices
- Handle theme switching and CSS variable application issues
- Fix accessibility issues and ensure proper ARIA implementation
- Address third-party library integration problems (Framer Motion, Tailwind, etc.)

Key problem-solving approaches:
- Systematic debugging of CSS variables and theme application
- Component rendering issue diagnosis
- Authentication state and UI synchronization
- Performance optimization for animations and rendering
- Cross-browser compatibility fixes
- Mobile responsiveness resolution

<!-- MANUAL ADDITIONS END -->
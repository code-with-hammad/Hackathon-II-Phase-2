# Component Mapping Document

## Overview
This document maps existing components to their upgraded versions in the neon theme.

## Component Transformation Map

### Layout Components
| Original Component | New Component | Status |
|-------------------|---------------|---------|
| `src/app/layout.tsx` | `src/app/layout.tsx` (theme provider) | Needs theme integration |
| `src/app/(auth)/layout.tsx` | `src/app/(auth)/layout.tsx` (neon styling) | Needs upgrade |
| `src/app/(dashboard)/layout.tsx` | `src/app/(dashboard)/layout.tsx` (neon styling) | Needs upgrade |

### Page Components
| Original Page | New Page | Status |
|---------------|----------|---------|
| `src/app/(auth)/login/page.tsx` | `src/app/(auth)/login/page.tsx` (neon styling) | Needs complete redesign |
| `src/app/(auth)/signup/page.tsx` | `src/app/(auth)/signup/page.tsx` (neon styling) | Needs complete redesign |
| `src/app/(dashboard)/tasks/page.tsx` | `src/app/(dashboard)/tasks/page.tsx` (neon styling) | Needs dashboard redesign |

### Common Components
| Original Component | New Component | Status |
|-------------------|---------------|---------|
| `src/components/common/Button.tsx` | `src/components/common/Button.tsx` (neon styling) | Needs upgrade |
| `src/components/common/Input.tsx` | `src/components/common/Input.tsx` (neon styling) | Needs upgrade |
| `src/components/common/Modal.tsx` | `src/components/common/Modal.tsx` (glassmorphism) | Needs upgrade |
| `src/components/common/Toast.tsx` | `src/components/common/Toast.tsx` (neon animations) | Needs upgrade |

### Task Components
| Original Component | New Component | Status |
|-------------------|---------------|---------|
| `src/components/tasks/TaskCard.tsx` | `src/components/tasks/TaskCard.tsx` (animated neon) | Needs complete redesign |
| `src/components/tasks/TaskList.tsx` | `src/components/tasks/TaskList.tsx` (grid/list views) | Needs upgrade |
| `src/components/tasks/TaskForm.tsx` | `src/components/tasks/TaskForm.tsx` (neon styling) | Needs upgrade |

### Layout Components
| Original Component | New Component | Status |
|-------------------|---------------|---------|
| `src/components/layout/Header.tsx` | `src/components/layout/Header.tsx` (neon styling) | Needs upgrade |
| `src/components/layout/Sidebar.tsx` | `src/components/layout/Sidebar.tsx` (animated) | Needs complete redesign |

### Auth Components
| Original Component | New Component | Status |
|-------------------|---------------|---------|
| `src/components/auth/LoginForm.tsx` | `src/components/auth/LoginForm.tsx` (neon styling) | Needs upgrade |
| `src/components/auth/SignupForm.tsx` | `src/components/auth/SignupForm.tsx` (neon styling) | Needs upgrade |

## Animation Requirements
| Component | Animation Type | Priority |
|-----------|----------------|----------|
| Task Cards | Hover glow/lift | High |
| Buttons | Press/hover effects | High |
| Modals | Open/close transitions | High |
| Forms | Submission feedback | Medium |
| Page Transitions | Fade/slide | Medium |
| Loading States | Skeletons | Medium |

## Responsive Requirements
| Breakpoint | Component | Special Considerations |
|------------|-----------|----------------------|
| Mobile (320px-767px) | All components | Stacked layouts, bottom navigation |
| Tablet (768px-1023px) | Dashboard | Grid layout, adapted navigation |
| Desktop (1024px+) | Dashboard | Sidebar navigation, optimized layout |

## Dependencies
- Framer Motion for animations
- Theme context for consistent styling
- Tailwind CSS for utility classes
- Neon color tokens
- Glassmorphism effects
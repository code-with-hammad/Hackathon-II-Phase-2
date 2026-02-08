# Premium Signup UI Specification

## 1. Component/Page Name
`/src/app/(auth)/signup/page.tsx` - Premium Neon Dark SaaS Signup Page

## 2. Purpose
Enterprise-grade signup page for the Phase II Todo Web Application featuring premium Neon Dark SaaS design. Enables new user registration with enhanced security and professional aesthetics suitable for B2B SaaS applications.

## 3. State / Hooks
```typescript
const [formData, setFormData] = useState<SignupFormData>({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
});
const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const [isLoading, setIsLoading] = useState(false);
const [errors, setErrors] = useState<Record<string, string>>({});
const [isSuccess, setIsSuccess] = useState(false);
```

## 4. UI Layout & Visual Behavior

### Visual Design System
- **Background**: Dark gradient (`linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)`)
- **Card**: Glassmorphism container
  - `bg-dark-card/10` (equivalent to `bg-white/5`)
  - `backdrop-blur-xl`
  - `border border-border-muted/20`
  - Neon glow on hover/focus
- **Accent Colors**:
  - Primary: Cyan (`text-brand-primary`, `bg-gradient-cyan-violet`)
  - Secondary: Violet (`text-brand-secondary`)
  - Success: Neon Green (`text-status-success`)
  - Error: Soft Neon Red (`text-status-error`)

### Layout Structure
```
[Logo/Header Section]
[Headline Text]
[Signup Form Container]
  [Full Name Input]
  [Email Input]
  [Password Input]
  [Confirm Password Input]
  [Submit Button]
[Login Link Section]
```

## 5. Animations
- **Page Load**: Fade in + subtle slide up (duration: 0.6s, easing: `ease-out`)
- **Inputs**: Staggered entrance (delay: 0.1s each, total duration: 0.5s)
- **Errors**: Subtle shake animation + fade in (duration: 0.3s)
- **Success**: Button morph to checkmark → redirect after delay (duration: 0.8s)
- **Focus States**: Smooth neon glow expansion (duration: 0.2s)

## 6. API Integration
- **Integration**: Better Auth client-side signup
- **Method**: `auth.signUp({ email, password, name })`
- **Loading States**:
  - Button: Show spinner, disable interaction
  - Form: Disable inputs during submission
- **Response Handling**:
  - Success: Redirect to dashboard after 1.5s delay
  - Validation errors: Display inline error messages
  - Server errors: Show generic error notification

## 7. Validation Rules
- **Full Name**:
  - Required field
  - Minimum 2 characters
  - Maximum 50 characters
  - No special characters except spaces, hyphens, apostrophes
- **Email**:
  - Required field
  - Valid email format
  - Maximum 100 characters
- **Password**:
  - Required field
  - Minimum 8 characters
  - At least 1 uppercase, 1 lowercase, 1 number, 1 special character
  - Maximum 128 characters
- **Confirm Password**:
  - Required field
  - Must match password field exactly

## 8. Error Handling & Feedback
- **Inline Validation**: Real-time validation on blur
- **Error Display**:
  - Red neon border around input
  - Error message below input in soft red
  - Input shake animation for emphasis
- **Server Errors**:
  - Top-level error banner with red neon border
  - Specific field highlighting if applicable
- **Success Feedback**:
  - Button transforms to checkmark
  - Success message in neon green
  - Automatic redirect after 1.5s

## 9. Responsive Design Notes
- **Desktop (>768px)**:
  - Centered card with max-width 420px
  - Generous padding (p-8)
  - Full-width form elements
- **Mobile (<768px)**:
  - Full-width card with horizontal padding
  - Larger tap targets (min-height 48px)
  - Vertical spacing adjusted for touch interaction
- **Accessibility**:
  - Proper focus indicators
  - ARIA labels for screen readers
  - Sufficient contrast ratios
  - Keyboard navigation support

## 10. Dependencies
- **Core**: Next.js 16+, React 18+
- **Styling**: Tailwind CSS v4+ with custom theme
- **Animation**: Framer Motion v11+
- **Forms**: React Hook Form (optional, for advanced validation)
- **Icons**: Lucide React or Heroicons
- **Auth**: Better Auth client library

## 11. Acceptance Criteria

### Visual Requirements
- [ ] Dark gradient background renders correctly
- [ ] Glassmorphism card has proper transparency and blur
- [ ] Neon accents follow cyan/violet color scheme
- [ ] All inputs have floating label behavior
- [ ] Focus states show neon glow effect

### Functional Requirements
- [ ] Form captures name, email, password, confirm password
- [ ] Password show/hide toggles work correctly
- [ ] Form validates all fields before submission
- [ ] API integration handles signup successfully
- [ ] Loading states disable form appropriately
- [ ] Error messages display for all validation scenarios
- [ ] Success redirect occurs after successful signup

### Animation Requirements
- [ ] Page loads with fade + slide animation
- [ ] Form elements enter with staggered animation
- [ ] Error states trigger shake animation
- [ ] Success state transforms button to checkmark
- [ ] All animations are smooth and non-jarring

### Responsive Requirements
- [ ] Layout adapts appropriately for mobile screens
- [ ] Touch targets meet accessibility standards
- [ ] Typography remains readable on all devices
- [ ] Glass effect maintains performance on mobile

### Accessibility Requirements
- [ ] All form elements have proper labels
- [ ] Focus states are visible and consistent
- [ ] Color contrast meets WCAG AA standards
- [ ] Screen reader announcements for errors/success
- [ ] Keyboard navigation works properly

### Performance Requirements
- [ ] Page loads within 3 seconds
- [ ] Animations maintain 60fps
- [ ] Form responds to user input without delay
- [ ] API calls complete within reasonable timeframe
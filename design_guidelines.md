# Design Guidelines: Todo Application

## Design Approach
**Selected System**: Linear-inspired productivity interface with Material Design principles  
**Rationale**: Todo applications require clarity, efficiency, and minimal cognitive load. Linear's typography excellence combined with Material's structured component patterns creates the optimal foundation for task management.

**Core Principles**:
- Information hierarchy through typography, not decoration
- Generous whitespace for focus
- Consistent, predictable interactions
- Speed and efficiency in all workflows

---

## Typography System

**Font Family**: Inter (Google Fonts)
- Primary: Inter (all weights 400-700)

**Scale**:
- Hero/Page Titles: text-3xl font-semibold (30px)
- Section Headers: text-xl font-semibold (20px)
- Card Titles/Todo Text: text-base font-medium (16px)
- Body/Form Labels: text-sm font-normal (14px)
- Helper Text/Metadata: text-xs font-normal (12px)

**Line Heights**: Use Tailwind defaults (leading-tight for headings, leading-normal for body)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 8, 12, 16**
- Micro spacing (within components): p-2, gap-2
- Standard spacing (between elements): p-4, gap-4, mb-4
- Section spacing: p-8, gap-8, mb-8
- Page margins: p-12 or p-16

**Grid System**:
- Auth pages: Single column centered, max-w-md
- Todo list: Single column, max-w-4xl
- Form layouts: Full width within container

**Breakpoints**: Mobile-first, use `md:` and `lg:` sparingly

---

## Component Library

### Navigation
**Top Navbar** (fixed position):
- Height: h-16
- Layout: flex justify-between items-center, px-8
- Left: App logo/name (text-xl font-semibold)
- Right: User profile button + Logout button
- Border bottom for visual separation

### Authentication Pages
**Layout Pattern** (all auth screens):
- Centered card: max-w-md mx-auto, mt-20
- Card padding: p-8
- Logo/title at top, form below
- Links/actions at bottom

**Form Components**:
- Input fields: Full width, h-12, px-4, rounded-lg border
- Labels: mb-2, text-sm font-medium, above input
- Error messages: text-xs, mt-1, below input
- Submit buttons: w-full, h-12, rounded-lg, font-medium
- Secondary links: text-sm, underline on hover, mt-4

**Pages**:
1. **Login**: Email + Password + "Forgot Password" link + Submit
2. **Signup**: Name + Email + Password + Confirm Password + Submit + "Already have account" link
3. **Forgot Password**: Email + Submit + "Back to Login" link
4. **Reset Password**: New Password + Confirm Password + Submit

### Todo Interface

**Page Layout**:
- Header section: flex justify-between, mb-8
  - Left: Page title (text-3xl font-semibold)
  - Right: "New Todo" button
- Todo list: Vertical stack with gap-4

**Todo Card Component**:
- Card structure: p-4, rounded-lg, border, hover state (subtle elevation)
- Layout: flex items-start gap-4
- Left: Checkbox (w-6 h-6, rounded)
- Center: Todo content (flex-1)
  - Title: text-base font-medium
  - Description: text-sm, mt-1 (if present)
  - Metadata: text-xs, mt-2, flex gap-4 (created date, due date)
- Right: Action buttons (edit icon, delete icon) - flex gap-2

**Checkbox States**:
- Unchecked: Border only
- Checked: Filled with checkmark icon, todo text gets line-through opacity-60

**Create/Edit Todo Form**:
- Modal or dedicated page: max-w-2xl, p-8
- Form fields: Title (text input), Description (textarea h-32), Due Date (date input)
- Actions: flex justify-end gap-4, mt-8 (Cancel + Save buttons)

**Empty States**:
- Center aligned: text-center, py-16
- Icon placeholder (large): mb-4
- Message: text-lg font-medium, mb-2
- Helper text: text-sm
- CTA button: mt-4

**Loading States**:
- Skeleton cards: animate-pulse, h-24, rounded-lg
- Spinner: Centered, w-8 h-8 for page loads

**Error States**:
- Alert box: p-4, rounded-lg, border-l-4, mb-4
- Error icon + message, text-sm

### Buttons

**Primary Button**:
- Height: h-10 (or h-12 for forms)
- Padding: px-6
- Border radius: rounded-lg
- Font: font-medium, text-sm

**Secondary Button**:
- Same dimensions as primary
- Border variant

**Icon Buttons**:
- Square: w-10 h-10
- Rounded: rounded-lg
- Icon size: w-5 h-5

**Button Groups**: flex gap-2

---

## Interaction Patterns

**Todo Operations**:
- Toggle complete: Instant checkbox toggle + optimistic UI update
- Delete: Confirmation modal (simple centered dialog, max-w-sm)
- Edit: Navigate to edit form or modal

**Form Validation**:
- Real-time validation on blur
- Error states: Border change + error text below field
- Success states: No visual change (clean)

**Navigation**:
- All transitions: Instant (no page transitions)
- Protected routes: Redirect to login if unauthenticated

---

## Animations
Use sparingly, only for:
- Loading spinners: animate-spin
- Skeleton loading: animate-pulse
- Todo card hover: Subtle shadow increase (transition-shadow)

**No animations for**: Page transitions, form submissions, route changes

---

## Images
This application does NOT require hero images or decorative imagery. It's a utility-focused productivity tool where clarity and speed are paramount. All visual communication should come from typography, spacing, and component structure.
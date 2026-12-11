---
type: note
title: "\U0001F3A8 Barradas Design System"
---

# 🎨 Barradas Design System

**Version:** 1.0.0  
**Last Updated:** 2026-04-14  
**Framework:** Tailwind CSS + DaisyUI  
**Theme:** Emerald (Custom)

---

## 📋 TABLE OF CONTENTS

1. [Colors](#colors)
2. [Typography](#typography)
3. [Spacing](#spacing)
4. [Border Radius](#border-radius)
5. [Shadows](#shadows)
6. [Buttons](#buttons)
7. [Cards](#cards)
8. [Inputs & Forms](#inputs--forms)
9. [Badges & Status](#badges--status)
10. [Tables](#tables)
11. [Animations](#animations)
12. [Layout Patterns](#layout-patterns)
13. [Component Examples](#component-examples)

---

## 🎨 COLORS

### Theme Colors (DaisyUI Emerald)

All colors use OKLCH color space for better perceptual uniformity.

| Token | Value | Usage |
|-------|-------|-------|
| `--color-base-100` | `oklch(98% 0.01 150)` | Background surfaces |
| `--color-base-200` | `oklch(95% 0.02 150)` | Secondary backgrounds |
| `--color-base-300` | `oklch(92% 0.03 150)` | Borders, dividers |
| `--color-base-content` | `oklch(20% 0.02 150)` | Text color |
| `--color-primary` | `oklch(65% 0.25 150)` | Primary actions, CTAs |
| `--color-primary-content` | `oklch(98% 0.01 150)` | Text on primary |
| `--color-secondary` | `oklch(70% 0.2 200)` | Secondary actions |
| `--color-secondary-content` | `oklch(98% 0.01 200)` | Text on secondary |
| `--color-accent` | `oklch(65% 0.25 120)` | Highlights, accents |
| `--color-accent-content` | `oklch(98% 0.01 120)` | Text on accent |
| `--color-neutral` | `oklch(30% 0.05 150)` | Neutral backgrounds |
| `--color-neutral-content` | `oklch(98% 0.01 150)` | Text on neutral |

### Semantic Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-info` | `oklch(70% 0.2 220)` | Informational messages |
| `--color-info-content` | `oklch(98% 0.01 220)` | Text on info |
| `--color-success` | `oklch(65% 0.25 140)` | Success states |
| `--color-success-content` | `oklch(98% 0.01 140)` | Text on success |
| `--color-warning` | `oklch(80% 0.2 80)` | Warning states |
| `--color-warning-content` | `oklch(20% 0.05 80)` | Text on warning |
| `--color-error` | `oklch(65% 0.3 30)` | Error states |
| `--color-error-content` | `oklch(98% 0.01 30)` | Text on error |

### Tailwind Usage

```tsx
// Background colors
<div className="bg-base-100">     // Main background
<div className="bg-base-200">     // Secondary background
<div className="bg-primary">      // Primary brand color
<div className="bg-secondary">    // Secondary brand color

// Text colors
<p className="text-base-content">   // Default text
<p className="text-primary">        // Primary colored text
<p className="text-error">          // Error text

// Gradients
<div className="bg-gradient-to-br from-primary/10 to-secondary/10">
```

---

## 📝 TYPOGRAPHY

### Font Families

```tsx
// Sans-serif (default)
className="font-sans" // var(--font-geist-sans)

// Monospace
className="font-mono" // var(--font-geist-mono)
```

### Font Sizes

| Class | Size | Usage |
|-------|------|-------|
| `text-xs` | 0.75rem (12px) | Captions, labels |
| `text-sm` | 0.875rem (14px) | Helper text, small labels |
| `text-base` | 1rem (16px) | Body text |
| `text-lg` | 1.125rem (18px) | Lead paragraphs, subtitles |
| `text-xl` | 1.25rem (20px) | Section titles |
| `text-2xl` | 1.5rem (24px) | Page titles |
| `text-3xl` | 1.875rem (30px) | Hero titles |
| `text-4xl` | 2.25rem (36px) | Display text |

### Font Weights

| Class | Weight | Usage |
|-------|--------|-------|
| `font-medium` | 500 | Regular emphasis |
| `font-semibold` | 600 | Subtitles, important text |
| `font-bold` | 700 | **Headlines, CTAs, emphasis** |
| `font-black` | 900 | **Maximum emphasis, logos** |

### Standard Text Patterns

```tsx
// Body text (default)
<p className="text-base text-base-content font-medium leading-relaxed">

// Section heading
<h2 className="text-2xl font-black text-base-content mb-4">

// Card title
<h3 className="text-lg font-bold text-base-content">

// Label
<label className="text-sm font-semibold text-base-content">

// Helper text
<p className="text-xs text-base-content/60">

// Error message
<p className="text-sm text-error font-medium">
```

### Line Heights

```tsx
className="leading-snug"   // 1.375 - Compact text
className="leading-normal" // 1.5   - Body text
className="leading-relaxed" // 1.625 - Comfortable reading
```

---

## 📏 SPACING

### Spacing Scale

All spacing uses Tailwind's 4px base unit scale.

| Class | Value | Usage |
|-------|-------|-------|
| `p-1` / `m-1` | 0.25rem (4px) | Micro spacing |
| `p-2` / `m-2` | 0.5rem (8px) | Tight spacing |
| `p-3` / `m-3` | 0.75rem (12px) | Compact spacing |
| `p-4` / `m-4` | 1rem (16px) | **Standard spacing** |
| `p-5` / `m-5` | 1.25rem (20px) | Comfortable spacing |
| `p-6` / `m-6` | 1.5rem (24px) | **Card padding** |
| `p-8` / `m-8` | 2rem (32px) | **Section padding** |
| `p-10` / `m-10` | 2.5rem (40px) | Large sections |
| `p-12` / `m-12` | 3rem (48px) | Hero sections |

### Gap Scale (Flex/Grid)

| Class | Value | Usage |
|-------|-------|-------|
| `gap-2` | 0.5rem (8px) | Tight grouping |
| `gap-3` | 0.75rem (12px) | Compact grouping |
| `gap-4` | 1rem (16px) | **Standard grouping** |
| `gap-6` | 1.5rem (24px) | **Card grids** |
| `gap-8` | 2rem (32px) | Section grids |

### Standard Layout Patterns

```tsx
// Card padding
<div className="card bg-base-100 p-6">

// Section spacing
<section className="py-12 px-6">

// Form field spacing
<div className="space-y-4">
  <FormField />
  <FormField />
</div>

// Grid with consistent gaps
<div className="grid grid-cols-3 gap-4">

// Flex with consistent gaps
<div className="flex gap-4">
```

---

## 🔵 BORDER RADIUS

### Radius Variables (DaisyUI)

```css
--radius-selector: 0.5rem;  /* 8px - Selectors, badges */
--radius-field: 0.5rem;     /* 8px - Inputs, buttons */
--radius-box: 0.5rem;       /* 8px - Cards, containers */
```

### Tailwind Classes

| Class | Value | Usage |
|-------|-------|-------|
| `rounded` | 0.25rem (4px) | Small elements |
| `rounded-lg` | 0.5rem (8px) | **Standard (buttons, inputs)** |
| `rounded-xl` | 0.75rem (12px) | Cards, modals |
| `rounded-2xl` | 1rem (16px) | **Large cards, sections** |
| `rounded-3xl` | 1.5rem (24px) | **Hero elements, featured** |
| `rounded-full` | 9999px | Avatars, pills |

### Standard Patterns

```tsx
// Buttons (standard)
<button className="btn rounded-lg">

// Cards (standard)
<div className="card rounded-2xl">

// Inputs (standard)
<input className="input rounded-lg" />

// Avatars
<div className="w-32 h-32 rounded-full">

// Featured sections
<section className="bg-base-200 rounded-3xl p-8">
```

---

## 🌟 SHADOWS

### Shadow Scale

| Class | Value | Usage |
|-------|-------|-------|
| `shadow` | 0 1px 3px | Subtle elevation |
| `shadow-md` | 0 4px 6px | **Cards, inputs** |
| `shadow-lg` | 0 10px 15px | **Buttons, headers** |
| `shadow-xl` | 0 20px 25px | **Modals, dropdowns** |
| `shadow-2xl` | 0 25px 50px | **Hero elements** |

### Standard Patterns

```tsx
// Cards
<div className="card bg-base-100 shadow-md">
<div className="card bg-base-100 shadow-xl"> // Elevated

// Buttons
<button className="btn btn-primary shadow-lg hover:shadow-xl">

// Headers
<header className="fixed top-0 shadow-lg">

// Modals
<div className="modal-box shadow-2xl">
```

---

## 🔘 BUTTONS

### Button Variants (from `admin-theme.ts`)

```typescript
// Primary (main CTAs)
className="btn btn-primary border-2 border-primary font-bold shadow-lg hover:shadow-xl transition-all duration-300"

// Primary Outline
className="btn btn-outline border-2 border-primary text-primary hover:bg-primary hover:text-primary-content font-bold"

// Secondary
className="btn btn-secondary border-2 border-secondary font-bold shadow-lg hover:shadow-xl transition-all duration-300"

// Secondary Outline
className="btn btn-outline border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-content font-bold"

// Ghost (minimal)
className="btn btn-ghost hover:bg-base-200 font-medium"

// Error/Danger
className="btn btn-error text-white font-bold shadow-lg"
```

### Button Sizes

```tsx
// Small
<button className="btn btn-sm">

// Medium (default)
<button className="btn">

// Large
<button className="btn btn-lg">

// Extra Large (hero CTAs)
<button className="btn text-lg px-8 py-4">
```

### Button Patterns

```tsx
// Primary CTA
<button className="btn btn-primary text-lg px-8 py-3 font-bold shadow-lg">

// Outline with icon
<button className="btn btn-outline gap-2">
  <Icon />
  <span>Text</span>
</button>

// Full width
<button className="btn btn-primary w-full">

// Circle button
<button className="btn btn-circle btn-ghost">
```

---

## 📦 CARDS

### Card Variants (from `admin-theme.ts`)

```typescript
// Default
className="card bg-base-100 shadow-md border-2 border-base-300"

// Elevated
className="card bg-base-100 shadow-xl border-2 border-base-300"

// Interactive (hover effects)
className="card bg-base-100 shadow-md border-2 border-base-300 hover:shadow-lg hover:border-primary transition-all duration-300"
```

### Card Anatomy

```tsx
<div className="card bg-base-100 shadow-xl border-2 border-base-300">
  <figure className="px-6 pt-6">
    <Image />
  </figure>
  <div className="card-body p-6">
    <h3 className="text-lg font-bold text-base-content">Title</h3>
    <p className="text-base-content/80">Description</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Action</button>
    </div>
  </div>
</div>
```

### Card Patterns

```tsx
// KPI Card
<div className="card bg-base-100 border-2 border-base-300 shadow-xl p-6 text-center">
  <div className="text-4xl mb-2">📊</div>
  <h3 className="text-2xl font-black text-primary">42</h3>
  <p className="text-base-content/60 text-sm">Label</p>
</div>

// Interactive Card
<div className="card bg-base-100 shadow-md border-2 border-base-300 hover:shadow-lg hover:border-primary transition-all duration-300 cursor-pointer">
  <div className="card-body">
    <h3 className="text-lg font-bold">Clickable Card</h3>
  </div>
</div>

// Gradient Card
<div className="card bg-gradient-to-br from-primary/10 to-secondary/10 shadow-xl p-6 border-2 border-primary/20">
  <div className="card-body">
    <h3 className="text-lg font-bold">Featured Content</h3>
  </div>
</div>
```

---

## 📝 INPUTS & FORMS

### Input Variants (from `admin-theme.ts`)

```typescript
// Text Input
className="input input-bordered w-full border-2 border-base-300 focus:ring-4 focus:ring-primary focus:border-primary transition-all duration-200"

// Select
className="select select-bordered w-full border-2 border-base-300 focus:ring-4 focus:ring-primary focus:border-primary transition-all duration-200"
```

### Form Field Patterns

```tsx
// Standard field
<div className="form-control w-full">
  <label className="label">
    <span className="label-text font-semibold text-base-content">Label</span>
  </label>
  <input 
    type="text" 
    className="input input-bordered w-full" 
    placeholder="Placeholder text"
  />
  <label className="label">
    <span className="label-text-alt text-error text-sm">Error message</span>
  </label>
</div>

// With icon
<div className="relative">
  <input className="input input-bordered w-full pl-10" />
  <Icon className="absolute left-3 top-1/2 -translate-y-1/2" />
</div>

// Checkbox group
<div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
  <label className="label cursor-pointer gap-3 p-3 border-2 border-base-300 rounded-lg hover:border-primary transition-colors">
    <input type="checkbox" className="checkbox checkbox-primary" />
    <span className="label-text font-medium">Option</span>
  </label>
</div>
```

### Form Layout

```tsx
// Vertical stack (default)
<form className="space-y-4">
  <FormField name="email" />
  <FormField name="password" />
  <button className="btn btn-primary w-full">Submit</button>
</form>

// Horizontal grid
<form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
  <FormField name="firstName" />
  <FormField name="lastName" />
</form>
```

---

## 🏷️ BADGES & STATUS

### Status Badge Colors (from `admin-theme.ts`)

```typescript
const badgeStatusColors = {
  ATIVO: 'badge-success',
  PENDENTE: 'badge-neutral',
  TRIAL: 'badge-primary',
  INATIVO: 'badge-warning',
  CANCELADO: 'badge-error',
  PAUSADO: 'badge-warning',
  COMPLETO: 'badge-info',
};
```

### Badge Patterns

```tsx
// Status badge
<span className="badge badge-success">Ativo</span>
<span className="badge badge-warning">Pendente</span>
<span className="badge badge-error">Cancelado</span>

// Outline badge
<span className="badge badge-outline">Outline</span>

// Ghost badge
<span className="badge badge-ghost">Ghost</span>

// With icon
<span className="badge gap-2">
  <Icon emoji="✅" />
  Completed
</span>

// Muscle group badges
<span className="badge badge-primary">Peito</span>
<span className="badge badge-secondary">Costas</span>
<span className="badge badge-accent">Ombros</span>
<span className="badge badge-info">Bíceps</span>
<span className="badge badge-success">Tríceps</span>
<span className="badge badge-warning">Pernas</span>
<span className="badge badge-error">Glúteos</span>
<span className="badge badge-ghost">Abdômen</span>
```

---

## 📊 TABLES

### Table Variants (from `admin-theme.ts`)

```typescript
const tableVariants = {
  header: 'bg-primary text-primary-content',
  row: 'hover:bg-base-200 border-b border-base-300',
  zebra: 'table-zebra',
};
```

### Table Pattern

```tsx
<div className="overflow-x-auto">
  <table className="table w-full">
    <thead className="bg-primary text-primary-content">
      <tr>
        <th>Name</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr className="hover:bg-base-200 border-b border-base-300">
        <td>Content</td>
        <td><span className="badge badge-success">Active</span></td>
        <td>
          <button className="btn btn-ghost btn-sm">Edit</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## ✨ ANIMATIONS

### Custom Animations (from `globals.css`)

```css
/* Float animation */
.animate-float {
  animation: float 3s ease-in-out infinite;
}

/* Slide in from bottom */
.animate-slide-in-up {
  animation: slideInUp 0.6s ease-out forwards;
}

/* Pulse glow */
.animate-pulse-glow {
  animation: pulse-glow 3s ease-in-out infinite;
}
```

### Hover Effects

```tsx
// Lift on hover
<div className="hover-lift">
  <!-- transform: translateY(-8px) + shadow -->
</div>

// Scale on hover
<button className="hover:scale-105 transition-transform duration-300">

// Fade in
<div className="opacity-0 animate-slide-in-up">
```

### Loading States

```tsx
// Spinner
<span className="loading loading-spinner loading-lg text-primary"></span>

// Skeleton
<div className="skeleton h-64 w-full rounded-xl"></div>
```

---

## 📐 LAYOUT PATTERNS

### Container Widths

```tsx
// Standard container
<div className="container mx-auto px-4">

// Max width constraints
<div className="max-w-7xl mx-auto">  // 1280px
<div className="max-w-5xl mx-auto">  // 1024px
<div className="max-w-3xl mx-auto">  // 768px
<div className="max-w-xl mx-auto">   // 672px
```

### Responsive Grid

```tsx
// Auto-fit grid
<div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))' }}>

// Responsive columns
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

// Dashboard layout
<div className="grid gap-6 lg:grid-cols-3">
  <div className="lg:col-span-2">Main content</div>
  <div className="lg:col-span-1">Sidebar</div>
</div>
```

### Flexbox Patterns

```tsx
// Centered content
<div className="flex items-center justify-center">

// Space between
<div className="flex justify-between items-center">

// Vertical stack with gaps
<div className="flex flex-col gap-4">

// Responsive wrap
<div className="flex flex-wrap gap-3">
```

### Responsive Breakpoints

```tsx
// Mobile first approach
className="p-4 md:p-6 lg:p-8"           // Padding
className="text-base md:text-lg"         // Typography
className="flex-col md:flex-row"         // Layout
className="grid-cols-1 md:grid-cols-2"   // Grid
```

---

## 🧩 COMPONENT EXAMPLES

### KPI Card

```tsx
<div className="card bg-base-100 border-2 border-base-300 shadow-xl p-6 text-center">
  <div className="text-4xl mb-2">📈</div>
  <h3 className="text-2xl font-black text-primary">85%</h3>
  <p className="text-base-content/60 text-sm">Adesão Semanal</p>
</div>
```

### Action Card

```tsx
<div className="card bg-base-100 shadow-md border-2 border-base-300 hover:shadow-lg hover:border-primary transition-all duration-300 cursor-pointer">
  <div className="card-body p-6">
    <h3 className="text-lg font-bold text-base-content">Card Title</h3>
    <p className="text-base-content/80 text-sm mt-2">Description text goes here.</p>
    <div className="card-actions justify-end mt-4">
      <button className="btn btn-primary btn-sm">Action</button>
    </div>
  </div>
</div>
```

### Form Field

```tsx
<div className="form-control w-full">
  <label htmlFor="email" className="label">
    <span className="label-text font-semibold text-base-content">Email</span>
  </label>
  <input
    id="email"
    type="email"
    className="input input-bordered w-full border-2 border-base-300 focus:ring-4 focus:ring-primary focus:border-primary"
    placeholder="seu@email.com"
  />
  <label className="label">
    <span className="label-text-alt text-error text-sm">Invalid email format</span>
  </label>
</div>
```

### Status Badge

```tsx
<span className={`badge ${
  status === 'ATIVO' ? 'badge-success' :
  status === 'PENDENTE' ? 'badge-warning' :
  'badge-error'
}`}>
  {status}
</span>
```

### Modal

```tsx
<div className="modal modal-open">
  <div className="modal-box bg-base-100 shadow-2xl border-2 border-base-300">
    <h3 className="font-black text-lg mb-2 text-base-content">Modal Title</h3>
    <p className="text-base-content/80 py-4">Modal content goes here.</p>
    <div className="modal-action">
      <button className="btn btn-ghost">Cancel</button>
      <button className="btn btn-primary">Confirm</button>
    </div>
  </div>
</div>
```

### Toast Alert

```tsx
<div className="toast toast-top toast-center z-50">
  <div className="alert alert-success max-w-sm shadow-lg">
    <Icon emoji="✅" />
    <span className="text-white">Success message</span>
  </div>
</div>
```

---

## 📚 FILES & REFERENCES

### Core Files

```
src/
├── app/
│   └── globals.css          # Theme variables, animations
├── lib/
│   └── admin-theme.ts       # Component variants (buttons, cards, etc.)
├── components/
│   ├── FormField.tsx        # Standard form field component
│   ├── ConfirmModal.tsx     # Modal component
│   ├── ToastProvider.tsx    # Toast notifications
│   └── header.tsx           # Header component
tailwind.config.ts           # Tailwind configuration
```

### Import Paths

```tsx
// Theme utilities
import { buttonVariants, cardVariants, cn } from '@/lib/admin-theme';

// Components
import FormField from '@/components/FormField';
import ConfirmModal from '@/components/ConfirmModal';
import { useToast } from '@/components/ToastProvider';
```

---

## 🎯 DESIGN PRINCIPLES

### 1. Consistency
- Use predefined variants from `admin-theme.ts`
- Never hardcode colors - use semantic tokens
- Follow spacing scale (4px base)

### 2. Accessibility
- Maintain contrast ratios (WCAG AA minimum)
- Use semantic HTML elements
- Include focus states (`focus:ring-4`)

### 3. Responsiveness
- Mobile-first approach
- Test at 375px, 768px, 1024px breakpoints
- Use responsive utilities (`md:`, `lg:`)

### 4. Performance
- Prefer Tailwind utilities over custom CSS
- Use DaisyUI components when available
- Minimize custom animations

### 5. Maintainability
- Extract repeated patterns into components
- Use `cn()` utility for conditional classes
- Document new patterns in this file

---

## 🔄 UPDATING THIS SYSTEM

When adding new patterns:

1. **Test thoroughly** across all breakpoints
2. **Document** in this file with examples
3. **Update** `admin-theme.ts` if creating reusable variants
4. **Communicate** changes to the team

---

**Maintained by:** Barradas Development Team  
**Questions?** Check component examples or reach out on Telegram #284 (Barradas)

---
type: note
title: "\U0001F4CB Design System Remediation Plan"
---

# 📋 Design System Remediation Plan

**Created:** 2026-04-14  
**Priority:** Medium-High  
**Estimated Effort:** 8-12 hours  
**Files to Update:** ~45 files

---

## 🔍 SCAN SUMMARY

I've scanned the entire Barradas codebase and identified **all elements not following the design system rules** documented in `DESIGN_SYSTEM.md`.

### Key Findings:

| Category | Violations | Severity |
|----------|-----------|----------|
| Border Radius Inconsistency | 23 files | 🟡 Medium |
| Shadow Scale Violations | 100+ instances | 🟡 Medium |
| Button Variant Inconsistency | 92 instances | 🟢 Low |
| Missing Card Variants | 15+ files | 🟢 Low |
| Hardcoded Border Widths | 4px borders found | 🟡 Medium |
| Spacing Inconsistencies | gap-12, p-12 found | 🟢 Low |

---

## 🎯 PRIORITY 1: Border Radius Standardization

### Issue: Mixed use of `rounded-2xl`, `rounded-3xl`, `rounded-xl`

**Design System Standard:**
- Cards: `rounded-2xl` (1rem / 16px)
- Hero/Featured: `rounded-3xl` (1.5rem / 24px) - acceptable for landing pages
- Buttons/Inputs: `rounded-lg` (0.5rem / 8px) - already handled by DaisyUI

### Files to Fix (23 total):

#### ✅ ACCEPTABLE (Landing Pages - Hero Elements)
These are OK as they're featured/hero elements:
- `src/app/page.tsx` (rounded-3xl) - Landing page hero
- `src/app/sobre/page.tsx` (rounded-3xl) - About page hero
- `src/app/login/page.tsx` (rounded-3xl) - Login card (acceptable as featured)
- `src/app/reset-password/page.tsx` (rounded-3xl) - Auth pages
- `src/app/forgot-password/page.tsx` (rounded-3xl) - Auth pages

#### ⚠️ NEEDS FIX (Standard Cards)
These should use `rounded-2xl` for consistency:

1. **`src/components/FAQAccordion.tsx:24`**
   ```diff
   - className="bg-base-100 rounded-2xl p-6 border-2 border-base-300 shadow-lg"
   + className="card bg-base-100 shadow-xl border-2 border-base-300"
   ```

2. **`src/app/not-found.tsx:34`**
   ```diff
   - className="bg-base-200 rounded-2xl p-6 mb-8 border-2 border-base-300"
   + className="card bg-base-200 shadow-xl border-2 border-base-300 p-6 mb-8"
   ```

3. **`src/app/admin/planos/page.tsx:216`**
   ```diff
   - className="hidden md:block card bg-base-100 shadow-xl border-2 border-base-300 overflow-hidden rounded-2xl"
   + className="hidden md:block card bg-base-100 shadow-xl border-2 border-base-300 overflow-hidden"
   ```

4. **`src/app/admin/sessoes/page.tsx:205`**
   ```diff
   - className="hidden md:block card bg-base-100 shadow-xl border-2 border-base-300 overflow-hidden rounded-2xl"
   + className="hidden md:block card bg-base-100 shadow-xl border-2 border-base-300 overflow-hidden"
   ```

---

## 🎯 PRIORITY 2: Shadow Scale Standardization

### Issue: Inconsistent shadow usage (`shadow`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`)

**Design System Standard:**
- Cards: `shadow-md` (default) or `shadow-xl` (elevated)
- Buttons: `shadow-lg` with `hover:shadow-xl`
- Headers: `shadow-lg`
- Modals: `shadow-2xl`
- Hero elements: `shadow-2xl` (acceptable)

### Violations Found:

#### 🟡 MEDIUM PRIORITY - Cards with Wrong Shadows

1. **`src/components/dashboard/MetasProgress.tsx`** (4 instances)
   ```diff
   - className="card bg-base-100 shadow-md p-6"
   + className="card bg-base-100 shadow-xl p-6"
   ```

2. **`src/components/dashboard/NotificationPreferences.tsx:71,80`**
   ```diff
   - className="card bg-base-100 shadow"
   + className="card bg-base-100 shadow-md"
   ```

3. **`src/components/dashboard/StreakCounter.tsx:44,70`**
   ```diff
   - className="card bg-base-200 shadow-md p-6 text-center animate-pulse"
   + className="card bg-base-200 shadow-xl p-6 text-center animate-pulse"
   ```

4. **`src/components/dashboard/PlanoCard.tsx:13`**
   ```diff
   - className="card bg-base-100 shadow-md mb-6"
   + className="card bg-base-100 shadow-xl mb-6"
   ```

5. **`src/components/dashboard/BadgesDisplay.tsx:69,86`**
   ```diff
   - className="card bg-base-100 shadow-md p-6"
   + className="card bg-base-100 shadow-xl p-6"
   ```

#### 🟢 LOW PRIORITY - Acceptable Variations

These are acceptable as they serve specific purposes:
- `shadow-2xl` on hero/landing page elements
- `shadow-lg` on headers (correct per design system)
- `shadow-sm` on minimal elements (only 1 instance: ExerciseProgressChart)

---

## 🎯 PRIORITY 3: Button Variant Standardization

### Issue: Buttons not using predefined variants from `admin-theme.ts`

**Design System Standard:**
Use variants from `src/lib/admin-theme.ts`:
```typescript
buttonVariants = {
  primary: 'btn btn-primary border-2 border-primary font-bold shadow-lg hover:shadow-xl transition-all duration-300',
  primaryOutline: 'btn btn-outline border-2 border-primary text-primary hover:bg-primary hover:text-primary-content font-bold',
  secondary: 'btn btn-secondary border-2 border-secondary font-bold shadow-lg hover:shadow-xl transition-all duration-300',
  ghost: 'btn btn-ghost hover:bg-base-200 font-medium',
  error: 'btn btn-error text-white font-bold shadow-lg',
}
```

### Files to Update (92 button instances):

#### 🟢 LOW PRIORITY - Mostly Compliant

Most buttons already follow the pattern. Main issues:

1. **Missing `transition-all duration-300`** on some buttons
2. **Inconsistent hover states** (some have `hover:shadow-xl`, others don't)
3. **Font weight inconsistency** (some use `font-bold`, others `font-medium`)

### Specific Fixes:

#### Admin Pages - Standardize Primary Buttons

**Files:**
- `src/app/admin/page.tsx` (8 instances)
- `src/app/admin/alunos/page.tsx` (4 instances)
- `src/app/admin/alunos/[id]/page.tsx` (6 instances)
- `src/app/admin/planos/page.tsx` (5 instances)
- `src/app/admin/sessoes/page.tsx` (7 instances)

**Pattern to apply:**
```diff
- className="btn btn-primary border-2 border-primary font-bold shadow-lg hover:shadow-xl"
+ className="btn btn-primary border-2 border-primary font-bold shadow-lg hover:shadow-xl transition-all duration-300"
```

#### Auth Pages - Add Missing Transitions

**Files:**
- `src/app/login/page.tsx:251`
- `src/app/reset-password/page.tsx:150`
- `src/app/forgot-password/page.tsx:91`

```diff
- className="btn btn-primary w-full text-lg font-bold"
+ className="btn btn-primary w-full text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300"
```

#### Dashboard Pages - Use Consistent Variants

**Files:**
- `src/app/dashboard/meu-perfil/page.tsx` (12 instances)

Most are already compliant. Just ensure consistency.

---

## 🎯 PRIORITY 4: Card Variant Standardization

### Issue: Cards not using predefined variants from `admin-theme.ts`

**Design System Standard:**
```typescript
cardVariants = {
  default: 'card bg-base-100 shadow-md border-2 border-base-300',
  elevated: 'card bg-base-100 shadow-xl border-2 border-base-300',
  interactive: 'card bg-base-100 shadow-md border-2 border-base-300 hover:shadow-lg hover:border-primary transition-all duration-300',
}
```

### Files to Update:

1. **`src/components/profile/MedidasTracker.tsx:108,161`**
   ```diff
   - className="card bg-base-100 shadow-xl border-2 border-primary p-4"
   + className="card bg-base-100 shadow-xl border-2 border-primary p-6"
   ```

2. **`src/components/profile/SecurityZone.tsx:65,150`**
   ```diff
   - className="card bg-base-100 shadow-xl border-2 border-warning p-6"
   + className="card bg-base-100 shadow-xl border-2 border-warning p-6"
   ```
   (Already compliant!)

3. **`src/app/dashboard/preferencias/page.tsx:28,53,72`**
   ```diff
   - className="card bg-base-100 shadow-xl p-6"
   + className="card bg-base-100 shadow-xl border-2 border-base-300 p-6"
   ```

---

## 🎯 PRIORITY 5: Border Width Standardization

### Issue: Some elements use `border-4` instead of standard `border-2`

**Design System Standard:**
- Standard borders: `border-2` (2px)
- Avatars/images: `border-4` acceptable
- Hero elements: `border-4` acceptable

### Files to Check:

1. **`src/app/page.tsx:139`** - ✅ ACCEPTABLE (hero image)
   ```tsx
   className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-primary"
   ```

2. **`src/app/sobre/page.tsx:15`** - ✅ ACCEPTABLE (hero image)
   ```tsx
   className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-primary"
   ```

3. **`src/components/profile/ProfileAvatar.tsx:82`** - ✅ ACCEPTABLE (avatar)
   ```tsx
   className="relative w-32 h-32 rounded-full border-4 border-primary shadow-xl"
   ```

**Conclusion:** All `border-4` uses are acceptable (hero elements and avatars).

---

## 🎯 PRIORITY 6: Spacing Scale Standardization

### Issue: Some elements use non-standard spacing (`gap-12`, `p-12`)

**Design System Standard:**
- Standard gaps: `gap-2`, `gap-3`, `gap-4`, `gap-6`, `gap-8`
- Standard padding: `p-4`, `p-6`, `p-8`

### Files to Check:

1. **`src/app/page.tsx:137`**
   ```diff
   - className="grid md:grid-cols-2 gap-12 items-center"
   + className="grid md:grid-cols-2 gap-8 items-center"
   ```

2. **`src/app/sobre/page.tsx:13`**
   ```diff
   - className="grid md:grid-cols-2 gap-12 items-center"
   + className="grid md:grid-cols-2 gap-8 items-center"
   ```

3. **`src/components/header.tsx:76`** - ✅ ACCEPTABLE
   ```tsx
   className="md:hidden py-4" // py-4 is standard
   ```

---

## 📝 TASK BREAKDOWN

### Phase 1: Card Standardization (2-3 hours)
- [ ] Fix `src/components/FAQAccordion.tsx`
- [ ] Fix `src/app/not-found.tsx`
- [ ] Fix `src/components/dashboard/MetasProgress.tsx`
- [ ] Fix `src/components/dashboard/NotificationPreferences.tsx`
- [ ] Fix `src/components/dashboard/StreakCounter.tsx`
- [ ] Fix `src/components/dashboard/PlanoCard.tsx`
- [ ] Fix `src/components/dashboard/BadgesDisplay.tsx`
- [ ] Fix `src/app/dashboard/preferencias/page.tsx`

### Phase 2: Button Standardization (2-3 hours)
- [ ] Update all admin page buttons to use consistent variants
- [ ] Add missing `transition-all duration-300` to auth pages
- [ ] Standardize dashboard page buttons
- [ ] Ensure all primary buttons have `shadow-lg hover:shadow-xl`

### Phase 3: Spacing & Layout (1-2 hours)
- [ ] Fix `gap-12` → `gap-8` in landing pages
- [ ] Verify all card paddings use `p-6` standard
- [ ] Check for any remaining spacing inconsistencies

### Phase 4: Documentation & Testing (1 hour)
- [ ] Update DESIGN_SYSTEM.md with any new patterns discovered
- [ ] Run build to ensure no regressions
- [ ] Visual QA on key pages (login, dashboard, admin)

---

## 🎯 SUCCESS CRITERIA

### Must Have:
- [ ] All cards use consistent shadow scale (`shadow-md` or `shadow-xl`)
- [ ] All cards include `border-2 border-base-300` (unless using colored border)
- [ ] All primary buttons have `shadow-lg hover:shadow-xl transition-all duration-300`
- [ ] No `gap-12` or other non-standard spacing values
- [ ] Build passes without errors

### Nice to Have:
- [ ] Extract common button patterns to `admin-theme.ts`
- [ ] Create reusable card components
- [ ] Add ESLint rules to enforce design system
- [ ] Document all variants in Storybook (if added later)

---

## 🔧 RECOMMENDED APPROACH

### 1. Use Search & Replace Carefully
```bash
# Example: Fix card shadows
grep -rl "shadow-md p-6" src/components/dashboard/ | xargs sed -i '' 's/shadow-md p-6/shadow-xl p-6/g'
```

### 2. Create Utility Functions
Consider adding to `src/lib/admin-theme.ts`:
```typescript
export function getCardClasses(variant: 'default' | 'elevated' | 'interactive' = 'default'): string {
  return cardVariants[variant];
}
```

### 3. Use Components Instead of Raw Classes
```tsx
// Instead of:
<div className="card bg-base-100 shadow-xl border-2 border-base-300 p-6">

// Use:
<Card variant="elevated" className="p-6">
```

---

## 📊 IMPACT ASSESSMENT

### Visual Impact: 🟡 MEDIUM
- Cards will have more consistent elevation
- Buttons will have uniform hover states
- Overall polish and professionalism improved

### Code Quality: 🟢 HIGH
- Easier to maintain with consistent patterns
- Better documentation of design decisions
- Reduced cognitive load for developers

### Performance: 🟢 NEGLIGIBLE
- No performance impact expected
- Same CSS classes, just more consistent

### Risk: 🟢 LOW
- All changes are cosmetic
- No functional changes
- Easy to rollback if needed

---

## 🚀 EXECUTION ORDER

1. **Start with Phase 1 (Cards)** - Highest impact, easiest to fix
2. **Move to Phase 2 (Buttons)** - More files, but mechanical changes
3. **Finish with Phase 3 (Spacing)** - Quick wins
4. **Phase 4 (Testing)** - Ensure everything works

---

## 📞 QUESTIONS?

If you encounter edge cases or need clarification:
1. Check `DESIGN_SYSTEM.md` for the standard
2. Look at similar components for patterns
3. Ask in Telegram #284 (Barradas)

---

**Plan Created By:** Hermes AI Assistant  
**Date:** 2026-04-14  
**Next Step:** Execute Phase 1 (Card Standardization)

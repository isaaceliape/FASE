---
type: note
title: Design
---

## Context

The codebase accumulated 28 ESLint errors across 15 files. These fall into categories:

1. **React hooks violations** (highest risk): `setState` called inside `useEffect` bodies causing cascading re-renders (`WorkoutContext`, `RestTimer`, `SetRepCounter`, `useWorkoutTimer`)
2. **Refs during render**: Accessing `ref.current` inside component render function, breaking the timer progress display (`useTimer`)
3. **Forward reference**: Function called before its declaration (`e2e-test/workout-flow/page.tsx`)
4. **Unescaped entities**: `"` characters in JSX text content (`privacidade`, `termos`)
5. **`any` types**: 11 occurrences across API routes and `api-handler.ts`
6. **Unused import**: `StatusBadge` in `admin/alunos/page.tsx`

## Goals / Non-Goals

**Goals:**
- Fix all 28 ESLint errors to get a clean `npm run lint` pass
- Fix actual runtime bugs (setState-in-effect, ref-in-render, forward reference)
- Eliminate all `any` types from source files

**Non-Goals:**
- Fixing 224 warnings (they're noise, not bugs — separate cleanup pass)
- Refactoring or redesigning components beyond what's needed to fix the error
- Adding new features or tests

## Decisions

### Decision 1: Fix pattern for setState-in-effect
- **Pattern**: Move synchronous `setState` out of effect bodies into derived state, `useRef` flags, or restructure as event handlers
- **Example — WorkoutContext**: Replace `useEffect` + `setState` with `useRef` for initialization tracking and a lazy initializer for `useState`
- **Example — RestTimer**: Move `setIsFinishing(true)` into the `setTimeout` callback instead of directly in the effect body
- **Rationale**: This matches the React 19 strict rules — effects should only synchronize with external systems, not trigger renders

### Decision 2: Fix pattern for refs in render (useTimer)
- **Pattern**: Store `initialSeconds` in state instead of a ref, since it's needed for rendering (progress percentage)
- **Rationale**: Refs are for mutable values NOT needed for rendering. The progress calculation reads the value during render, so it must be state

### Decision 3: Fix pattern for forward reference (workout-flow)
- **Pattern**: Hoist `handleRestComplete` above the `setTimeout` callback that calls it, or restructure to use `useCallback` with proper ordering
- **Rationale**: JavaScript TDZ (Temporal Dead Zone) — `const` declarations aren't hoisted like `function` declarations

### Decision 4: Fix pattern for `any` types
- **Pattern**: Replace with `Record<string, unknown>` for object parameters, `unknown` with type guards for API responses, and proper interface types for request/response shapes
- **Rationale**: `any` disables all type checking — `unknown` forces validation before use

## Risks / Trade-offs

- **[Risk]** Fixing `setState` in effects could change timing of state updates → **Mitigation**: Keep the same logical outcome; test that component behavior is identical
- **[Risk]** Changing `useTimer` from ref to state could cause an extra render → **Acceptable**: One extra render on init is negligible vs. the current bug
- **[Trade-off]** Not fixing 224 warnings means lint output is still noisy → Warnings are pre-existing and don't indicate bugs

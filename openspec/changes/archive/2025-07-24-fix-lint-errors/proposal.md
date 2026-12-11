---
type: note
title: Proposal
---

## Why

The codebase has 28 ESLint errors and 224 warnings accumulated over time. Several errors are real bugs — `setState` called inside effects causing cascading renders, refs accessed during render breaking timer displays, and functions used before declaration. These degrade performance, cause unpredictable UI behavior, and mask other issues among the noise.

## What Changes

- Fix all 28 ESLint errors across source files (not warnings — those are pre-existing tech debt for a future pass)
- Fix the `handleRestComplete` forward-reference bug in `e2e-test/workout-flow/page.tsx`
- Refactor `setState` calls out of effect bodies in workout-related components and hooks (useTimer, WorkoutContext, RestTimer, SetRepCounter, useWorkoutTimer)
- Fix ref access during render in `useTimer.ts` by using state instead of ref for the progress calculation
- Replace `any` types with proper TypeScript types in 8 locations across API routes and api-handler
- Fix unescaped entity errors in `privacidade/page.tsx` and `termos/page.tsx`

## Capabilities

### New Capabilities
- `code-quality`: Systematic fix of all 28 ESLint errors across the codebase to eliminate runtime bugs and enforce type safety

### Modified Capabilities
<!-- No existing specs to modify — first spec-driven change focused on code quality -->

## Impact

- **Components fixed**: `RestTimer.tsx`, `SetRepCounter.tsx`, `WorkoutContext.tsx`
- **Hooks fixed**: `useTimer.ts`, `useWorkoutTimer.ts`
- **Pages fixed**: `e2e-test/workout-flow/page.tsx`, `privacidade/page.tsx`, `termos/page.tsx`, `admin/alunos/[id]/page.tsx`
- **API routes fixed**: 6 routes with `any` types replaced
- **Lib fixed**: `api-handler.ts` — multiple `any` types replaced
- No behavior changes — fixes are strictly error-resolution, no feature changes

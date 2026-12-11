---
type: note
title: Design
---

## Context

12 component/lib files exist in the codebase but are not referenced by any page, route, or other component. They only exist in their own definition and test files.

## Decisions

### Decision 1: Delete all 12 files
- None are used by any live code path. Verified via import search.
- Keep test files (`HydrationReminder.test.tsx`, `MotivationalQuote.test.tsx`, etc.) since they validate patterns even if the component is dead — they serve as documentation.

### Decision 2: Verify no side effects
- `WorkoutContext.tsx` exports `WorkoutProvider` and `useWorkoutContext` — zero imports outside own file. Safe to delete.
- `db-init.ts` is a standalone init module — zero imports. Safe to delete.

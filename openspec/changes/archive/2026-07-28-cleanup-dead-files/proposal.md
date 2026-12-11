---
type: note
title: Proposal
---

## Why

12 files are completely unused — not imported by any page, component, or route. They add noise to the codebase and increase maintenance surface. The `api-response.ts` helper module is also dead code (all its functionality is duplicated in `api-handler.ts`).

## What Changes

Delete these dead files:
- `src/components/main-content.tsx`
- `src/components/NeonAuthProvider.tsx`
- `src/components/LogoutButton.tsx`
- `src/components/dashboard/BadgesSection.tsx`
- `src/components/dashboard/SessaoList.tsx`
- `src/components/dashboard/SessaoCard.tsx`
- `src/components/dashboard/PlanoCard.tsx`
- `src/components/treino/HydrationReminder.tsx`
- `src/components/treino/ExerciseCompletionSummary.tsx`
- `src/components/treino/MotivationalQuote.tsx`
- `src/contexts/WorkoutContext.tsx`
- `src/lib/db-init.ts`

## Impact

12 files removed. No behavioral changes — none are referenced by any live code path.

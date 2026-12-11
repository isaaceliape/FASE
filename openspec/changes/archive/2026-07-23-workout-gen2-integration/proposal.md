---
type: note
title: Proposal
---

## Why

The workout feature has a Gen 2 system (migration 006 tables, `useWorkoutTimer` hook, `WorkoutCompletionSummary` component, PR tracking API, motivational quotes, calorie calculator, etc.) that was built but never wired into the user-facing `/treino/sessao` page. The live page runs on a simpler Gen 1 system with no PR celebration, no calorie tracking, no tags, no post-workout stats. Meanwhile, 7 polished components, 5 database tables, and multiple API endpoints sit unused. This change bridges the gap by integrating the highest-value Gen 2 features into the existing workout flow — starting with the post-workout completion screen.

## What Changes

- **Replace `SessionSummary` with `WorkoutCompletionSummary`** at the end of the workout — shows duration, exercises completed/total, calories burned, completion rate, PRs detected, tags, and notes
- **Add PR detection** — call `POST /api/records/personal-records` after each completed set to detect and count new personal records
- **Add calorie calculation** — use `calculateCalories()` from `@/lib/calorie-calculator` with the user's body weight and workout duration
- **Call the existing `complete` endpoint** — `POST /api/treino/sessoes/[id]/complete` to write to `workout_sessions` table alongside the existing `PATCH` to the `sessoes` table
- **No changes to the intermediate workout flow** — exercise cards, rest timer, set tracking all stay the same

## Capabilities

### New Capabilities
- `workout-completion-stats`: Post-workout summary screen with PR detection, calorie tracking, tags, notes, and completion rate

### Modified Capabilities
<!-- No existing specs to modify -->

## Impact

- **`src/app/treino/sessao/page.tsx`**: Swap `SessionSummary` for `WorkoutCompletionSummary`, add PR tracking calls after each set, add calorie calculation, add redirect to dashboard on dismiss
- **`src/app/api/treino/sessoes/[id]/complete/route.ts`**: Already exists — just needs to be called from the frontend
- **`src/app/api/records/personal-records/`**: Already exists — just needs to be called after each set
- **`src/components/treino/WorkoutCompletionSummary.tsx`**: Already exists — no changes needed
- **`src/components/treino/SessionSummary.tsx`**: No longer used — can be removed after migration

---
type: note
title: Tasks
---

## 1. Update the `complete` endpoint to support both tables

- [x] 1.1 Update `POST /api/treino/sessoes/[id]/complete` to also check the `sessoes` table for session existence (not just `workout_sessions`)
- [x] 1.2 Add a fallback: if session exists in `sessoes` but not `workout_sessions`, create a `workout_sessions` row from the `sessoes` data before updating

## 2. Add PR detection to the workout page

- [x] 2.1 Add `prCount` state to `WorkoutSessionContent` (number of new PRs detected)
- [x] 2.2 In `handleCompleteSerie`, add a fire-and-forget call to `POST /api/records/personal-records` with the exercise ID, weight, and reps
- [x] 2.3 If the API returns `updated: true`, increment the `prCount` counter
- [x] 2.4 Pass `prCount` to the completion screen

## 3. Replace the completion screen

- [x] 3.1 Import `WorkoutCompletionSummary` instead of `SessionSummary` in `src/app/treino/sessao/page.tsx`
- [x] 3.2 Replace `SessionSummary` usage with `WorkoutCompletionSummary`
- [x] 3.3 Calculate `caloriesBurned` using `calculateCalories()` — fetch user's body weight from profile or default to 70kg
- [x] 3.4 Update `handleFinishWorkout` to accept `(notes: string, tags: string[])` instead of `(intensidade: Intensidade, observacoes: string)`
- [x] 3.5 In the updated `handleFinishWorkout`, call both `PATCH /api/treino/sessoes/[id]` (old) and `POST /api/treino/sessoes/[id]/complete` (new)
- [x] 3.6 Remove `SessionSummary` import and the `Intensidade` type if no longer used

## 4. Verify

- [x] 4.1 Run `npm run build` — confirm compiles successfully
- [x] 4.2 Run `npm test` — confirm all tests pass
- [x] 4.3 Start dev server and verify the completion flow works end-to-end

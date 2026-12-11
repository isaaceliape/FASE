---
type: note
title: Tasks
---

## Complete endpoint tests

- [x] 1.1 Add test to `src/tests/api/complete-session.test.ts` for the sessoes fallback path (session exists in sessoes but not workout_sessions)

## Integration tests

- [x] 2.1 Add test for the fire-and-forget PR API call in the workout session flow
- [x] 2.2 Add test for the dual-write `handleFinishWorkout` (calls both PATCH and POST)
- [x] 2.3 Add test for `calculateCalories` integration with fetched body weight

## Verify

- [x] 3.1 Run `npm run build` — confirm compiles successfully
- [x] 3.2 Run `npm test` — confirm all tests pass

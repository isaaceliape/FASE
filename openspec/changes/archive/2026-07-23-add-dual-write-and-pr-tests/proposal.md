---
type: note
title: Proposal
---

## Why

The `workout-gen2-integration` change added dual-write to both `sessoes` and `workout_sessions` tables, fire-and-forget PR detection after each set, and calorie calculation on completion — but these new code paths have no test coverage. Tests exist for `WorkoutCompletionSummary` as a component and for `complete-session` in isolation, but there are no tests that exercise the integrated flow (dual-write orchestration, PR state management, calorie calculation wiring).

## What Changes

- Add unit tests for `prCount` state management in `WorkoutSessionContent`
- Add integration test for the fire-and-forget PR API call in `handleCompleteSerie`
- Add integration test for the dual-write `handleFinishWorkout` (both PATCH + POST)
- Add test for `calculateCalories` integration with fetched body weight
- Add test for the sessoes fallback path in the `complete` endpoint
- All tests follow the existing test patterns (vitest, mocked API calls)

## Capabilities

### New Capabilities
- `workout-completion-test-coverage`: Tests for dual-write flow, PR detection integration, and calorie calculation wiring

### Modified Capabilities
<!-- No spec-level behavior changes -->

## Impact

- `src/tests/api/complete-session.test.ts`: Add sessoes fallback test case
- `src/tests/integration/workout-session.test.ts` or new test file: Add integrated flow tests
- No production code changes — tests only

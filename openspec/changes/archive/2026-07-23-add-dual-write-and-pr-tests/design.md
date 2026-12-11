---
type: note
title: Design
---

## Context

The `workout-gen2-integration` change added several new code paths:
1. Dual-write to `PATCH /api/treino/sessoes/[id]` (old) and `POST .../complete` (new) on finish
2. Fire-and-forget PR detection after each completed set
3. Calorie calculation using `calculateCalories()` with fetched body weight
4. Sessoes fallback in the complete endpoint (creates `workout_sessions` row if missing)

None of these paths have dedicated tests. The existing `complete-session.test.ts` covers the happy-path UPDATE but not the sessoes fallback. The `CompletionScreens.test.tsx` covers the component UI but not the integration wiring.

## Goals / Non-Goals

**Goals:**
- Add unit test for PR count state management in `WorkoutSessionContent`
- Add integration test for dual-write `handleFinishWorkout`
- Add integration test for fire-and-forget PR API call
- Add test for sessoes fallback in complete endpoint
- Follow existing test patterns (vitest, mocked API calls)

**Non-Goals:**
- End-to-end or Playwright tests
- Changing production code
- Adding test coverage for unrelated features

## Decisions

### Decision 1: Add tests to existing test files
- **Approach**: Add sessoes fallback test to `complete-session.test.ts`. Add dual-write and PR integration tests to `workout-session.integration.test.ts` or a new focused test file.
- **Rationale**: Consistent with existing test structure. Keep API tests with API tests and integration tests with integration tests.

## Risks / Trade-offs

- **[Low]** The dual-write flow depends on NextAuth session context. Tests will need to mock the auth layer (already done in existing tests via `getCurrentUser` mock).

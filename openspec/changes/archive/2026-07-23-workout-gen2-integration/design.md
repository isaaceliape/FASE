---
type: note
title: Design
---

## Context

The `/treino/sessao` page manages workout state inline (513 lines). When the user completes their last set, it shows `SessionSummary` — a simple screen that asks for intensity level and optional notes, then calls `PATCH /api/treino/sessoes/[id]` and redirects to `/dashboard`.

A Gen 2 system exists with richer components, a `WorkoutCompletionSummary` that shows duration, calories, completion rate, PRs, tags, and notes — but it's never wired into the live page.

The integration surface is small: only the completion screen changes. The exercise flow, rest timer, set tracking, and all intermediate UX stay identical.

## Goals / Non-Goals

**Goals:**
- Replace `SessionSummary` with `WorkoutCompletionSummary` as the post-workout screen
- Detect and count personal records during the workout
- Calculate and display calories burned
- Write completion data to both `sessoes` (old) and `workout_sessions` (new) tables
- Collect tags and notes from the user

**Non-Goals:**
- Changing the intermediate workout flow (exercises, rest timer, sets)
- Replacing the entire page with `ExerciseSessionView` or `useWorkoutTimer`
- Adding hydration reminders, motivational quotes, or voice commands
- Removing the old `sessoes` table writes (dual-write during migration period)

## Decisions

### Decision 1: Thread PR detection into the existing set completion flow
- **Approach**: Add a `POST /api/records/personal-records` call inside the existing `handleCompleteSerie` callback. Track the count of new PRs in a `useState` counter. Pass the count to `WorkoutCompletionSummary`.
- **Rationale**: Minimal change to the existing flow. The PR API already exists and handles the "upsert only if higher" logic. If the PR API fails, the workout still completes — PR detection is additive.
- **Alternative considered**: Move to `useWorkoutTimer` which has built-in PR tracking — rejected because it would require rewriting the entire page.

### Decision 2: Dual-write to both `sessoes` and `workout_sessions` tables
- **Approach**: On `WorkoutCompletionSummary.onDismiss`, call `PATCH /api/treino/sessoes/[id]` (existing) AND `POST /api/treino/sessoes/[id]/complete` (new, writes to `workout_sessions`).
- **Rationale**: Safe migration. The old `PATCH` is the proven path. The new `complete` endpoint writes the richer data (calories, tags, notes, PRs). If the new endpoint fails, the old one still saves the session.
- **Risk**: The `complete` endpoint expects `workout_sessions` to exist — it requires a `sessao_id` that references a row in `workout_sessions`. Since the main page creates sessions in `sessoes` (not `workout_sessions`), the `complete` endpoint will fail with "Sessão não encontrada". We need to update the `complete` endpoint to also check `sessoes` table, or create a `workout_sessions` row when the session is created.

### Decision 3: Calculate calories from duration and body weight
- **Approach**: Fetch the user's `peso_kg` (body weight) from the profile API or from the `alunos` table. Use `calculateCalories()` from `@/lib/calorie-calculator` with `exerciseType: 'strength'`, the workout duration, and body weight.
- **Rationale**: The calorie calculator is already built and tested. Body weight is already stored in the database.

## Risks / Trade-offs

- **[Risk]** The `complete` endpoint (`POST /api/treino/sessoes/[id]/complete`) writes to `workout_sessions` table, but sessions are created in the `sessoes` table → **Mitigation**: Update the `complete` endpoint to also look up sessions in `sessoes` table, or create a `workout_sessions` row alongside the `sessoes` row during session creation
- **[Risk]** PR detection API calls after every set could slow down the set completion flow → **Mitigation**: Fire-and-forget the PR API call (don't await it in the critical path)
- **[Risk]** User's body weight might not be available (not filled in profile) → **Mitigation**: Default to 70kg if not available, or show "—" for calories

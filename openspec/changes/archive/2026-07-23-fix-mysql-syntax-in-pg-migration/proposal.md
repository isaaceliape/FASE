---
type: note
title: Proposal
---

## Why

Migration `006-workout-session-ui.sql` uses MySQL-specific `ON UPDATE CURRENT_TIMESTAMP` syntax on 3 columns (`workout_sessions.updated_at`, `personal_records.updated_at`, `user_preferences.updated_at`). The project uses PostgreSQL (Neon), where this syntax causes migration failures. The main schema correctly uses PL/pgSQL trigger functions for auto-updating timestamps — the migration should follow the same pattern.

## What Changes

- Replace `ON UPDATE CURRENT_TIMESTAMP` with PostgreSQL-compatible `DEFAULT CURRENT_TIMESTAMP` in migration 006
- Add PL/pgSQL trigger functions (matching the pattern in `init-postgres-schema.sql`) for the 3 tables that need auto-updating `updated_at`
- No schema logic changes — purely fixing broken syntax

## Capabilities

### New Capabilities
<!-- No new capabilities — this is a migration fix only -->

### Modified Capabilities
<!-- No spec-level behavior changes — purely an implementation fix -->

## Impact

- `src/lib/db/migrations/006-workout-session-ui.sql`: Fix 3 `ON UPDATE CURRENT_TIMESTAMP` occurrences
- No application code changes — the migration was already expected to have been run, this makes it actually runnable on PostgreSQL

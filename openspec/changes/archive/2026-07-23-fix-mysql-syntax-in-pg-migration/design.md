---
type: note
title: Design
---

## Context

Migration `006-workout-session-ui.sql` was written with MySQL-compatible `ON UPDATE CURRENT_TIMESTAMP` syntax on 3 columns. The project targets PostgreSQL (Neon), where this syntax is invalid. The main schema (`scripts/init-postgres-schema.sql`) correctly uses `DEFAULT CURRENT_TIMESTAMP` with separate PL/pgSQL trigger functions to auto-update `updated_at`.

## Goals / Non-Goals

**Goals:**
- Make migration 006 runnable on PostgreSQL without errors
- Preserve the auto-updating behavior for `updated_at` on `workout_sessions`, `personal_records`, and `user_preferences`

**Non-Goals:**
- Changing table schemas or application logic
- Adding triggers for other tables that don't already need them

## Decisions

### Decision 1: Use trigger functions matching the existing pattern
- **Approach**: Replace `ON UPDATE CURRENT_TIMESTAMP` with `DEFAULT CURRENT_TIMESTAMP` in migration 006. Add PL/pgSQL trigger functions and `BEFORE UPDATE` triggers for the 3 tables, following the exact same pattern as the existing triggers in `init-postgres-schema.sql`.
- **Rationale**: Consistency with the rest of the schema. The existing `update_users_timestamp()` and `update_alunos_timestamp()` triggers demonstrate the pattern. Keeping the same approach avoids introducing a different mechanism.
- **Alternative considered**: Using application-level `updated_at` management (setting it in every UPDATE query) — rejected because it's less reliable and inconsistent with the existing approach.

## Risks / Trade-offs

- **[Low]** The migration may have already been partially or fully applied by manually fixing the syntax. Running the corrected migration on a healthy database should be idempotent (the `CREATE TABLE IF NOT EXISTS` pattern handles this).

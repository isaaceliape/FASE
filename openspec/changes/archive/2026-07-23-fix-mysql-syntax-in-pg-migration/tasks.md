---
type: note
title: Tasks
---

## Migration fix

- [x] 1.1 Replace `ON UPDATE CURRENT_TIMESTAMP` with `DEFAULT CURRENT_TIMESTAMP` on all 3 columns in `src/lib/db/migrations/006-workout-session-ui.sql`
- [x] 1.2 Add PL/pgSQL trigger functions for `workout_sessions`, `personal_records`, and `user_preferences` `updated_at` columns, matching the pattern in `scripts/init-postgres-schema.sql`

## Verify

- [x] 2.1 Run `npm run build` — confirm compiles successfully
- [x] 2.2 Run `npm test` — confirm all tests pass

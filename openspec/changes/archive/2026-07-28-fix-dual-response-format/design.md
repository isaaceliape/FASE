---
type: note
title: Design
---

## Context

Two response format systems coexist: `{ ok, data }` from `createApiHandler()` (50 routes) and `{ success, data }` from raw `NextResponse.json()` (14 routes). The `api-response.ts` module provides `{ success }` helpers that are a predecessor to `createApiHandler` but were never removed.

## Decisions

### Decision 1: Migrate all routes to createApiHandler
- All 14 routes using `{ success }` should be migrated to `createApiHandler()` for consistency.
- This gives them standardized auth, validation, error handling, and response format for free.

### Decision 2: Delete api-response.ts
- After migration, `api-response.ts` has zero callers and should be deleted.

### Decision 3: Handle cron routes differently
- Cron routes (`cron/notificacoes`, `cron/relatorios`) have custom response shapes. These can use `createApiHandler` for the handler pattern but may need custom response shapes.

### Risk
- Some routes use raw handlers for specific reasons (e.g., cron needs custom `x-cron-secret` auth). These need individual assessment.

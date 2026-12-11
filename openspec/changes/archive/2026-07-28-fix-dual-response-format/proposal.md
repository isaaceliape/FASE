---
type: note
title: Proposal
---

## Why

The codebase has two incompatible API response formats: 50 routes using `createApiHandler()` return `{ ok: bool, data, error }`, while 14+ routes use raw `NextResponse.json()` returning `{ success: bool, data, error }`. Clients must handle both formats. The `api-response.ts` helper module (with `badRequest()`, `unauthorized()`, `successResponse()` etc.) is unused dead code — a predecessor to `createApiHandler` that was never removed.

## What Changes

- Migrate all `{ success }` format routes to use `createApiHandler()` pattern
- Remove `src/lib/api-response.ts` after migration
- All API responses consistently use `{ ok, data, error }`

## Impact

- 7 route files using `api-response.ts` helpers
- 7 raw-handler routes using `{ success }` format
- `src/lib/api-response.ts` — deleted

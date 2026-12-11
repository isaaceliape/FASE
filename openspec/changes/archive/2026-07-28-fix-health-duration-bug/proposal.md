---
type: note
title: Proposal
---

## Why

The health endpoint's catch block computes `const duration = Date.now() - Date.now()` which always evaluates to 0ms. The `startTime` variable is out of scope in the catch handler.

## What Changes

- Move `startTime` declaration before the try block so it's accessible in catch
- Compute duration from `startTime` in catch handler as well

## Impact

- `src/app/api/health/route.ts` — single line fix

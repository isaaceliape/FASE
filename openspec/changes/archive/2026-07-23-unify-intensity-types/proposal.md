---
type: note
title: Proposal
---

## Why

Two identical intensity types exist in different files: `IntensidadeTipo` in `src/lib/db/db-types.ts` and `IntensidadeTreino` in `src/lib/types.ts`. Both define the same union (`'baixa' | 'media' | 'alta' | 'maxima'`). This duplication can cause confusion, import mismatches, and type drift over time. Unifying to a single type eliminates this risk.

## What Changes

- Remove `IntensidadeTreino` from `src/lib/types.ts`
- Update `src/lib/types.ts` to import and re-export `IntensidadeTipo` from `db-types.ts`
- Update all references to `IntensidadeTreino` to use `IntensidadeTipo`
- No breaking changes — identical underlying type

## Capabilities

### New Capabilities
<!-- No new capabilities — pure type refactoring -->

### Modified Capabilities
<!-- No spec-level behavior changes — purely an implementation fix -->

## Impact

- `src/lib/db/db-types.ts`: No changes (keep `IntensidadeTipo` as canonical)
- `src/lib/types.ts`: Remove local `IntensidadeTreino` type, import from `db-types`
- 4 references to `IntensidadeTreino` in `types.ts` need updating to `IntensidadeTipo`

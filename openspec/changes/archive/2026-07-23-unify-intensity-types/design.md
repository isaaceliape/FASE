---
type: note
title: Design
---

## Context

Two identical types define workout intensity values:
- `IntensidadeTipo` in `src/lib/db/db-types.ts` (used by database layer)
- `IntensidadeTreino` in `src/lib/types.ts` (used by old session model)

Both are `'baixa' | 'media' | 'alta' | 'maxima'`. Having two copies risks type drift and import confusion.

## Goals / Non-Goals

**Goals:**
- Eliminate `IntensidadeTreino` as a standalone type
- Make `IntensidadeTipo` the single canonical type
- Use re-export to maintain backward compatibility for consumers

**Non-Goals:**
- Renaming the type everywhere — keep `IntensidadeTipo` as the canonical name
- Changing any runtime behavior

## Decisions

### Decision 1: Keep IntensidadeTipo as canonical, re-export from types.ts
- **Approach**: Import `IntensidadeTipo` from `db-types.ts` in `types.ts`, create a type alias `IntensidadeTreino = IntensidadeTipo` for backward compat, then update all other files to use `IntensidadeTipo` directly.
- **Rationale**: `db-types.ts` is the shared type source of truth. Re-exporting avoids breaking imports that already reference `IntensidadeTreino`. Over time those can migrate to `IntensidadeTipo` directly.
- **Alternative considered**: Rename `IntensidadeTipo` to `IntensidadeTreino` everywhere — more invasive, not worth the churn for identical types.

## Risks / Trade-offs

- **[Low]** Any existing import of `IntensidadeTreino` that isn't re-exported from `types.ts` would break. Audit shows only `types.ts` itself uses `IntensidadeTreino` — it's not imported from other files. This is safe.

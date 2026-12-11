---
type: note
title: Tasks
---

## Type unification

- [x] 1.1 Replace `IntensidadeTreino` definition in `src/lib/types.ts` with an import/re-export from `db-types.ts`
- [x] 1.2 Audit and update all references from `IntensidadeTreino` to `IntensidadeTipo`
- [x] 1.3 Verify `SessionSummary.tsx` local `Intensidade` type is not affected (it's local, not imported)

## Verify

- [x] 2.1 Run `npm run build` — confirm compiles successfully
- [x] 2.2 Run `npm test` — confirm all tests pass

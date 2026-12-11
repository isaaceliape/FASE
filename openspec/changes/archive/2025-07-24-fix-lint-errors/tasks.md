---
type: note
title: Tasks
---

## 1. Fix React Hooks — `setState` in Effects (highest risk)

- [x] 1.1 Fix `src/contexts/WorkoutContext.tsx` — lazy useState initializer for localStorage
- [x] 1.2 Fix `src/components/treino/RestTimer.tsx` — wrap setState in setTimeout
- [x] 1.3 Fix `src/components/treino/SetRepCounter.tsx` — wrap setState in setTimeout
- [x] 1.4 Fix `src/hooks/useWorkoutTimer.ts` — wrap setState in setTimeout for rest completion

## 2. Fix Refs During Render

- [x] 2.1 Fix `src/hooks/useTimer.ts` — replace `initialSecondsRef` with state

## 3. Fix Forward Reference

- [x] 3.1 Fix `src/app/e2e-test/workout-flow/page.tsx` — hoist `handleRestComplete`

## 4. Fix Unescaped Entities

- [x] 4.1 Fix `src/app/privacidade/page.tsx` — escape quotes as &ldquo;/&rdquo;
- [x] 4.2 Fix `src/app/termos/page.tsx` — escape quotes as &ldquo;/&rdquo;

## 5. Fix `any` Types

- [x] 5.1 Fix `src/lib/api-handler.ts` — replaced all `any` with `unknown` or proper types
- [x] 5.2 Fix `src/app/admin/alunos/[id]/page.tsx` — `issue: any` → `issue: z.ZodIssue`
- [x] 5.3 Fix `.../exercicios/route.ts` — `as any` → typed object cast
- [x] 5.4 Fix `.../[exercicioId]/route.ts` — `values as any` → proper cast
- [x] 5.5 Fix `export/aluno/[id]/route.ts` — removed 2 unnecessary `as any` casts
- [x] 5.6 Fix `gif/route.ts` — removed `as any` cast on `authError`

## 6. Verify

- [x] 6.1 Run `npm run lint` — 0 errors, 222 warnings (all pre-existing)
- [x] 6.2 Run `npm run build` — compiled successfully
- [x] 6.3 Run `npm test` — 75 files, 1004 tests passing

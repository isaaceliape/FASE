---
type: note
title: Tasks
---

## Fix inverted auth

- [x] 1.1 Fix auth logic in `src/app/api/export/sessoes/route.ts` — return 401 when NOT authenticated, not the inverse

## Fix hardcoded user IDs

- [x] 2.1 Replace hardcoded `usuarioId = 1` with authenticated user ID in `src/app/api/sessoes/route.ts` (POST)
- [x] 2.2 Replace hardcoded `usuario_id: 1` with authenticated user ID in `src/app/api/alunos/route.ts` (POST)

## Fix admin escalation

- [x] 3.1 Remove `role` field from the update schema in `src/app/api/alunos/[id]/route.ts` (PUT)

## Verify

- [x] 4.1 Run `npm run build` — confirm compiles
- [x] 4.2 Run `npm test` — confirm all tests pass

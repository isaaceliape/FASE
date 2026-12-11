---
type: note
title: Proposal
---

## Why

Three auth-related bugs exist:
1. `api/export/sessoes/route.ts` has inverted auth logic — returns 401 when authenticated
2. `api/sessoes/route.ts` POST and `api/alunos/route.ts` POST hardcode `usuarioId = 1` instead of using the authenticated user
3. `api/alunos/[id]/route.ts` PUT allows any authenticated user to set `role: 'admin'` — privilege escalation

## What Changes

- Fix inverted auth logic in export/sessoes route
- Use authenticated user ID instead of hardcoded `1` in session and aluno creation
- Remove `role` from the update aluno schema or restrict it to admin-only

## Impact

- `src/app/api/export/sessoes/route.ts`
- `src/app/api/sessoes/route.ts`
- `src/app/api/alunos/route.ts`
- `src/app/api/alunos/[id]/route.ts`

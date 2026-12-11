---
type: note
title: Design
---

## Context

Three auth bugs discovered during codebase audit. Two involve hardcoded IDs bypassing auth; one allows privilege escalation.

## Decisions

### Decision 1: Fix inverted auth in export/sessoes
- Read the route and invert the condition so it returns 401 when NOT authenticated, not when authenticated.

### Decision 2: Replace hardcoded user IDs
- Both `api/sessoes/route.ts` (POST) and `api/alunos/route.ts` (POST) use `usuarioId = 1` or `usuario_id: 1`. Replace with `user.id` from the authenticated session.
- Note: `api/sessoes/route.ts` is the OLD sessions API — the new one at `api/treino/sessoes/` already uses `getAlunoByUserId(user!.id)`.

### Decision 3: Remove role from student-updateable schema
- Remove `role` field from the PUT schema in `api/alunos/[id]/route.ts` so only admin routes can change user roles.

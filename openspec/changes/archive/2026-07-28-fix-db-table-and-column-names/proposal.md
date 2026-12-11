---
type: note
title: Proposal
---

## Why

Four database-level naming bugs cause runtime SQL errors:
1. Migration 006 references `dias_plano` — table is `planos_dias`
2. `sessoes.ts` INSERT uses column `data` — schema column is `data_sessao`
3. `notificacoes.ts` queries `sessoes_treino` — table is `sessoes`
4. `notificacoes.ts` JOINs `usuarios` — table is `users`

## What Changes

- Fix FK reference in `006-workout-session-ui.sql`: `dias_plano` → `planos_dias`
- Fix column name in `src/lib/db/sessoes.ts`: `data` → `data_sessao` in INSERT and SELECT
- Fix table names in `src/lib/db/notificacoes.ts`: `sessoes_treino` → `sessoes`, `usuarios` → `users`

## Impact

- `src/lib/db/migrations/006-workout-session-ui.sql`
- `src/lib/db/sessoes.ts`
- `src/lib/db/notificacoes.ts`

---
type: note
title: Tasks
---

## Fix migration FK

- [x] 1.1 Fix `REFERENCES dias_plano(id)` → `REFERENCES planos_dias(id)` in `006-workout-session-ui.sql`

## Fix column name in sessoes.ts

- [x] 2.1 Fix `INSERT ... (data, ...)` → `(data_sessao, ...)` in `src/lib/db/sessoes.ts`
- [x] 2.2 Fix `ORDER BY s.data DESC` → `ORDER BY s.data_sessao DESC` in `src/lib/db/sessoes.ts`

## Fix table names in notificacoes.ts

- [x] 3.1 Replace `sessoes_treino` → `sessoes` in all queries in `src/lib/db/notificacoes.ts`
- [x] 3.2 Replace `usuarios` → `users` in all queries in `src/lib/db/notificacoes.ts`

## Verify

- [x] 4.1 Run `npm run build` — confirm compiles
- [x] 4.2 Run `npm test` — confirm all tests pass

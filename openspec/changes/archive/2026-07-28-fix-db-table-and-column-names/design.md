---
type: note
title: Design
---

## Context

Four table/column name mismatches between code and database schema will cause runtime SQL errors. All are simple renames.

## Decisions

### Decision 1: Fix FK reference in migration 006
- **Change**: `REFERENCES dias_plano(id)` → `REFERENCES planos_dias(id)`
- **Rationale**: The table is `planos_dias` per the main schema. This is a one-character fix.

### Decision 2: Fix column name in sessoes.ts
- **Change**: All `data` references pointing to the column → `data_sessao` in INSERT, SELECT, and RETURNING clauses
- **Rationale**: Schema defines the column as `data_sessao`. The INSERT was using a non-existent column name.

### Decision 3: Fix table names in notificacoes.ts
- **Change**: `sessoes_treino` → `sessoes`, `usuarios` → `users`
- **Rationale**: These tables were renamed during migration from SQLite to PostgreSQL but the notificacoes queries weren't updated.

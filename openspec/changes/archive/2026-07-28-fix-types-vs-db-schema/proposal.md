---
type: note
title: Proposal
---

## Why

TypeScript interfaces across the codebase are misaligned with the actual database schema. 5 migration-006 tables have no TS interface at all (ad-hoc inline types instead). Existing interfaces (PlanoTreino, PlanoDia, Meta, Badge, Sessao, etc.) have wrong field names, wrong types, missing columns, or extra phantom columns. Code trusting these types gets undefined at runtime.

Additionally, 4 Phase 05 tables (aluno_objetivos, aluno_metricas, aluno_fotos, aluno_config) are used in code but have no schema definition in the database.

## What Changes

- Add TS interfaces for: `WorkoutSession`, `SessionSet`, `PersonalRecord`, `MotivationalQuote`, `UserPreference`
- Fix `PlanoTreino`: remove phantom `aluno_id`, add missing fields
- Fix `PlanoDia`: change `dia_semana` type to string
- Fix `Meta`: align with `metas_aluno` schema
- Fix `Badge`: align with `badges_desbloqueados` schema
- Fix `Sessao`: rename `data` → `data_sessao`, add `usuario_id`
- Fix `ConsentimentoLgpd`: remove phantom `nome`/`consented`, add `versao_politica`
- Fix `LoginAttempt`: remove phantom `user_id`
- Add Phase 05 table schemas as migrations

## Impact

- `src/lib/db/db-types.ts` — add + fix interfaces
- `src/lib/types.ts` — fix Sessao interfaces
- `src/lib/db/migrations/` — add Phase 05 table definitions
- Various route files — update inline types to use shared interfaces

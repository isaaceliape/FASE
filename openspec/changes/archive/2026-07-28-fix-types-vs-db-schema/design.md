---
type: note
title: Design
---

## Context

21 type-vs-schema misalignments found. 5 migration-006 tables have no TS interfaces. 9 interfaces have wrong field names, types, or phantom columns. 4 Phase 05 tables used in code have no DB definition.

## Decisions

### Decision 1: Add missing interfaces for migration-006 tables
- Add `WorkoutSession`, `SessionSet`, `PersonalRecord`, `MotivationalQuote`, `UserPreference` interfaces to `db-types.ts`.

### Decision 2: Fix existing interfaces to match schema
- Use the SQL schema as the source of truth. Remove phantom fields, add missing fields, fix types.

### Decision 3: Add Phase 05 table schemas
- Create migration `007-aluno-perfil-tables.sql` with `aluno_objetivos`, `aluno_metricas`, `aluno_fotos`, `aluno_config` table definitions.

### Decision 4: Fix AlunoStatus enum
- Remove `PAUSADO` from the TypeScript enum to match SQL ENUM, or add it as a SQL migration first.

### Risk
- Phase 05 tables may already exist from manual schema changes. The migration uses `CREATE TABLE IF NOT EXISTS` for safety.

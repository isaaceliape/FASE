---
type: note
title: Tasks
---

## Add missing interfaces

- [x] 1.1 Add `WorkoutSession`, `SessionSet`, `PersonalRecord`, `MotivationalQuote`, `UserPreference` interfaces to `src/lib/db/db-types.ts`

## Fix existing interfaces

- [x] 2.1 Fix `PlanoTreino`: remove phantom `aluno_id`, add missing `observacoes_trainer`, `cliente_nome`, `cliente_email`, `cliente_telefone`, `aprovado_em`, `enviado_em`
- [x] 2.2 Fix `PlanoDia`: change `dia_semana` type from `number` to `string`
- [x] 2.3 Fix `Meta`: align fields with `metas_aluno` schema
- [x] 2.4 Fix `Badge`: align with `badges_desbloqueados` schema (fix field names)
- [x] 2.5 Fix `Sessao` (db-types): rename `data` → `data_sessao`, add `usuario_id`
- [x] 2.6 Fix `Sessao` (types.ts): rename `data` → `data_sessao`, add `usuario_id`
- [x] 2.7 Fix `SessaoExercicio` (db-types): remove phantom `duracao_segundos`, `distancia_metros`, `rpe`
- [x] 2.8 Fix `SessaoExercicio` (types.ts): change `repeticoes` to number, `peso_kg` to number
- [x] 2.9 Fix `ConsentimentoLgpd`: remove `nome`/`consented`, add `versao_politica`
- [x] 2.10 Fix `LoginAttempt`: remove phantom `user_id`

## Add missing DB schema

- [ ] 3.1 Create migration `007-aluno-perfil-tables.sql` with Phase 05 table definitions (aluno_objetivos, aluno_metricas, aluno_fotos, aluno_config)

## Fix enum

- [ ] 4.1 Add `PAUSADO` to SQL enum `aluno_status` or remove from TS `AlunoStatus`

## Verify

- [x] 5.1 Run `npm run build` — confirm compiles
- [x] 5.2 Run `npm test` — confirm all tests pass

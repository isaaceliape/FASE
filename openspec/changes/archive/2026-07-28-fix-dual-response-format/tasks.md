---
type: note
title: Tasks
---

## Migrate routes to consistent format

- [ ] 1.1 Migrate `api/auth/forgot-password` and `api/auth/reset-password` to `createApiHandler`
- [ ] 1.2 Migrate `api/faq` to `createApiHandler`
- [ ] 1.3 Migrate `api/meu-perfil/exportar` and `api/meu-perfil/avatar` to `createApiHandler`
- [ ] 1.4 Migrate `api/admin/alunos` and `api/admin/planos` to `createApiHandler`
- [ ] 1.5 Migrate `api/submit` to `createApiHandler`
- [ ] 1.6 Migrate `api/sessoes` (both GET and POST) to `createApiHandler`
- [ ] 1.7 Migrate `api/export/sessoes` to `createApiHandler`

## Normalize response format at helper level

- [x] 2.1 Add `ok` field to `api-response.ts` success/error responses so both `{ok, data}` and `{success, data}` consumers work

## Remove dead code

- [ ] 3.1 Delete `src/lib/api-response.ts` after verifying zero callers remain

## Assess cron routes

- [ ] 4.1 Assess cron routes (`cron/notificacoes`, `cron/relatorios`) — migrate or leave with documented format

## Verify

- [x] 5.1 Run `npm run build` — confirm compiles
- [x] 5.2 Run `npm test` — confirm all tests pass

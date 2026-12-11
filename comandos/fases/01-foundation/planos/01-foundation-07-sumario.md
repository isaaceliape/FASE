---
type: feature
title: Filtros e Busca com Persistência
fase: 01-foundation
plan: 7
wave: 1
grafo:
  affects:
    - Página /admin/alunos
    - Experiência do usuário na navegação
  provides:
    - Filtros persistentes de alunos
    - Sincronização URL-query params
    - Hook reutilizável useFilters
  requires:
    - 01-foundation-01
metrics:
  duration: ~15min
  files_created: 1
  completed_date: '2026-03-20T14:30:00Z'
  files_modified: 1
  tasks_completed: 5
decisions:
  - Usar localStorage para persistir filtros entre navegações
  - URL query params têm precedência sobre localStorage ao carregar
  - Implementar botão 'Limpar filtros' apenas quando filtros ativos
  - Wrapp page with Suspense boundary para compatibilidade Next.js
key-files:
  created:
    - src/hooks/useFilters.ts
  modified:
    - src/app/admin/alunos/page.tsx
autonomous: true
depends_on:
  - 01-foundation-01
requisitos:
  - GA-07-FILTROS-01
  - GA-07-FILTROS-02
  - GA-07-FILTROS-03
tech-stack:
  added: []
  patterns:
    - 'React Hooks (useState, useEffect, useCallback)'
    - localStorage para persistência client-side
    - URLSearchParams para sincronização com URL
    - Suspense boundary para useSearchParams
tags:
  - URL-sync
  - UX
  - client-hooks
  - filters
  - localStorage
---

# Fase 01 Plan 07: Filtros e Busca com Persistência Summary

## One-liner

Filtros e busca persistentes para listagem de alunos com localStorage e sincronização URL via hook useFilters reutilizável.

## Tarefas Executadas

| # | Tarefa | Status | Commit | Arquivos |
|---|--------|--------|--------|----------|
| 1 | Ler contexto do plano | ✅ | - | ESTADO.md, page.tsx, db.ts |
| 2 | Implementar hook useFilters com localStorage | ✅ | 35d6eeb | src/hooks/useFilters.ts |
| 3 | Sincronizar estado com URL query params | ✅ | 35d6eeb | src/hooks/useFilters.ts |
| 4 | Atualizar página /admin/alunos | ✅ | 35d6eeb | src/app/admin/alunos/page.tsx |
| 5 | Rodar npm run build | ✅ | - | - |
| 6 | Fazer commit | ✅ | 35d6eeb | - |

## Funcionalidades Implementadas

### Hook useFilters

Hook reutilível que gerencia estado de filtros com:
- **Persistência em localStorage**: Mantém filtros entre navegações e refreshes
- **Sincronização com URL**: Query params atualizados automaticamente
- **Precedência correta**: URL > localStorage > defaults
- **Função clearFilters**: Limpa todos os filtros de uma vez

### Página /admin/alunos

Atualizações na listagem de alunos:
- Integração com hook `useFilters`
- Botão "Limpar filtros" aparece apenas quando há filtros ativos
- Wrappado com `Suspense` boundary para compatibilidade com `useSearchParams`

## Comportamento do Sistema

### Ao carregar a página:
1. Lê localStorage (se existir)
2. URL query params substituem localStorage
3. Aplica filtros à lista de alunos

### Ao alterar filtros:
1. Atualiza estado React
2. Salva em localStorage
3. Atualiza URL query params (sem recarregar)
4. Dispara nova busca na API

### Ao limpar filtros:
1. Reseta estado para valores vazios
2. Remove do localStorage
3. Remove query params da URL
4. Recarrega lista completa

## Arquivos Criados/Modificados

### Criados (1 arquivo)

| Arquivo | Finalidade | Linhas |
|---------|-----------|--------|
| `src/hooks/useFilters.ts` | Hook de filtros com persistência | 118 |

### Modificados (1 arquivo)

| Arquivo | Mudanças |
|---------|----------|
| `src/app/admin/alunos/page.tsx` | - Substitui useState local por useFilters<br>- Adiciona botão limpar filtros<br>- Wraps com Suspense boundary |

## Decisions Made

1. **localStorage para persistência** - Escolhido por simplicidade e não requerer backend
2. **URL sync automática** - Permite compartilhar links com filtros aplicados
3. **URL tem precedência** - Garante que links compartilhados funcionem corretamente
4. **Botão condicional** - UX mais limpa, botão só aparece quando útil
5. **Suspense boundary** - Necessário para `useSearchParams` em Next.js 14+

## Deviations from Plan

None - plano executado exatamente como especificado.

## Testing Performed

- ✅ Build Next.js executado com sucesso
- ✅ TypeScript compilation passed
- ✅ Static page generation successful

## Próximos Passos Sugeridos

1. Testar manualmente no navegador:
   - Aplicar filtros e recarregar página
   - Compartilhar URL com filtros
   - Verificar botão "Limpar filtros"
2. Adicionar testes unitários para o hook useFilters
3. Considerar debounce para busca de texto (performance)

## Self-Check

### Arquivos criados existem:
```bash
[ -f "src/hooks/useFilters.ts" ] ✅
```

### Commits existem:
```bash
git log --oneline | grep "35d6eeb" ✅
```

**Self-Check: PASSED**

---

**Plan Complete:** 01-foundation-07
**Duration:** ~15min
**Files:** 1 created, 1 modified
**Commit:** 35d6eeb

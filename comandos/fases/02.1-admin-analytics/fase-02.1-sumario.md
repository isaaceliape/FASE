---
type: note
title: 'Sumário da Fase 02.1: Admin Dashboard & Analytics'
---

# Sumário da Fase 02.1: Admin Dashboard & Analytics

**Fase:** 02.1-admin-analytics  
**Tipo:** Fase Decimal (trabalho urgente mid-milestone)  
**Status:** 📝 PLANEJADA  
**Data Criação:** 2026-03-21

---

## Visão Geral

Melhorar o painel administrativo `/admin` com:
1. **Sidebar de navegação** para acesso rápido a todas as áreas
2. **Dashboard com estatísticas** em cards visuais
3. **Gráficos de analytics** para identificar tendências
4. **Lista de alunos recentes** com filtros rápidos
5. **Atalhos de teclado** para produtividade

---

## Estrutura de Planos

### Plano 02.1-01: Sidebar + Stats Cards (Etapa 1)

**Objetivo:** Criar layout com sidebar e dashboard de estatísticas básicas

**Arquivos Criados:**
- `src/app/admin/layout.tsx` - Layout com sidebar
- `src/app/admin/components/Sidebar.tsx` - Navegação lateral responsiva
- `src/components/admin/StatsCard.tsx` - Card de estatísticas reutilizável
- `src/app/admin/page.tsx` - Dashboard atualizado
- `src/app/api/admin/stats/route.ts` - API de estatísticas

**Features:**
- ✅ Sidebar fixa em desktop, overlay em mobile
- ✅ Links para: Dashboard, Alunos, Planos, Exercícios, Sessões, Anamneses
- ✅ StatsCards com: Alunos Ativos, Planos Ativos, Sessões (Mês), Anamneses Pendentes
- ✅ Ações rápidas com botões
- ✅ Responsivo: sidebar colapsa em mobile

**Requisitos Cobertos:**
- ADMIN-01: Sidebar de navegação
- ADMIN-02: Cards de estatísticas
- ADMIN-03: API de estatísticas

---

### Plano 02.1-02: Gráficos e Analytics (Etapa 2)

**Objetivo:** Adicionar gráficos visuais para tendências e métricas históricas

**Arquivos Criados:**
- `src/components/admin/AlunosChart.tsx` - Gráfico de linha (evolução de alunos)
- `src/components/admin/SessoesChart.tsx` - Gráfico de barra (sessões por semana)
- `src/app/api/admin/analytics/route.ts` - API de analytics
- `src/app/admin/page.tsx` - Dashboard com gráficos integrados
- `package.json` - Chart.js + react-chartjs-2

**Features:**
- ✅ Line chart: Evolução de alunos (últimos 6 meses)
- ✅ Bar chart: Sessões por semana (últimas 8 semanas)
- ✅ Dados vindos de API dedicada
- ✅ Responsivo: mantém aspect ratio em mobile
- ✅ Tooltips interativos

**Requisitos Cobertos:**
- ADMIN-04: Gráfico de evolução de alunos
- ADMIN-05: Gráfico de sessões por período

**Decisões Técnicas:**
- Biblioteca: Chart.js + react-chartjs-2
- Motivo: Leve, bem documentada, funciona com React
- Configuração SSR: externals no webpack

---

### Plano 02.1-03: Lista de Alunos + Filtros (Etapa 3)

**Objetivo:** Lista de alunos recentes com filtros rápidos e atalhos

**Arquivos Criados:**
- `src/components/admin/QuickFilters.tsx` - Filtros de status (toggle buttons)
- `src/components/admin/StudentList.tsx` - Lista de alunos recentes
- `src/app/admin/page.tsx` - Dashboard com lista integrada

**Features:**
- ✅ Tabela com últimos 10 alunos
- ✅ Filtros: Todos, Ativos, Inativos, Pendentes
- ✅ StatusBadge colorido por status
- ✅ Click na row → perfil do aluno
- ✅ Atalhos de teclado: `n` (novo aluno), `p` (novo plano), `s` (nova sessão)
- ✅ Tooltips visuais nos botões

**Requisitos Cobertos:**
- ADMIN-06: Lista de alunos recentes
- ADMIN-07: Atalhos de teclado

---

## Grafo de Dependências

```
02.1-01 (Sidebar + Stats)
    ↓
02.1-02 (Gráficos)
    ↓
02.1-03 (Lista + Filtros)
```

**Ordem de Execução:** Sequencial (cada plano depende do anterior)

---

## Métricas de Contexto Estimadas

| Plano | Tarefas | Arquivos | Contexto Estimado |
|-------|---------|----------|-------------------|
| 01 | 5 | 5 | ~40% |
| 02 | 5 | 5 | ~45% (instalação + gráficos) |
| 03 | 4 | 3 | ~35% |

**Total:** ~120-140% (3 planos sequenciais)

---

## Critérios de Sucesso da Fase

### Obrigatórios
- [ ] Sidebar visível em todas as páginas admin
- [ ] Dashboard exibe 4+ estatísticas
- [ ] Gráfico de evolução de alunos funcionando
- [ ] Gráfico de sessões por semana funcionando
- [ ] Lista de alunos com filtros funcionando
- [ ] Atalhos de teclado navegando corretamente
- [ ] Layout responsivo (mobile + desktop)
- [ ] npm run build passando
- [ ] npm run lint passando

### Desejáveis
- [ ] Tooltips nos botões de ação rápida
- [ ] Animações suaves no sidebar
- [ ] Performance otimizada (lazy loading de gráficos)

---

## Arquivos Modificados/Criados

### Novos (~12 arquivos)
```
src/app/admin/
├── layout.tsx                    # NOVO
├── components/
│   ├── Sidebar.tsx               # NOVO
│   └── AdminLayout.tsx           # (se necessário)
src/components/admin/
├── StatsCard.tsx                 # NOVO
├── AlunosChart.tsx               # NOVO
├── SessoesChart.tsx              # NOVO
├── QuickFilters.tsx              # NOVO
└── StudentList.tsx               # NOVO
src/app/api/admin/
├── stats/
│   └── route.ts                  # NOVO
└── analytics/
    └── route.ts                  # NOVO
```

### Modificados (~2 arquivos)
```
src/app/admin/page.tsx            # ATUALIZADO (dashboard)
package.json                      # ATUALIZADO (chart.js)
```

---

## Riscos e Mitigações

| Risco | Impacto | Mitigação |
|-------|---------|-----------|
| Chart.js conflicts com SSR | Médio | Configurar externals no webpack |
| Sidebar overlap em mobile | Baixo | Testar em múltiplos breakpoints |
| Performance de gráficos | Baixo | Lazy load, limitar data points |
| Atalhos conflitam com inputs | Baixo | Ignorar quando target for input |

---

## Dependências

### Entrada (o que precisamos)
- ✅ Phase 01 completa (CRUD de alunos já existe)
- ✅ API de alunos funcionando
- ✅ Tabela de alunos com status
- ✅ Componente StatusBadge existente

### Saída (o que impacta)
- ⏳ Melhora UX do admin em todas as páginas
- ⏳ Facilita navegação para futuras features
- ⏳ Base para notificações e alertas (futuro)

---

## Comandos de Execução

```bash
# Executar fase completa
/fase-executar-fase 02.1

# Ou plano por plano
/fase-executar-fase 02.1 --plano 01    # Sidebar + Stats
/fase-executar-fase 02.1 --plano 02    # Gráficos
/fase-executar-fase 02.1 --plano 03    # Lista + Filtros
```

---

## Checklist de Validação

### Validação Técnica
- [ ] Build Next.js sem erros
- [ ] ESLint sem erros
- [ ] Todos imports resolvidos
- [ ] Types TypeScript corretos
- [ ] APIs retornam formato esperado

### Validação Funcional
- [ ] Sidebar aparece em desktop
- [ ] Sidebar toggle funciona em mobile
- [ ] StatsCards exibem dados reais
- [ ] Gráficos renderizam sem erros
- [ ] Filtros atualizam lista
- [ ] Atalhos de teclado funcionam
- [ ] Links navegam corretamente

### Validação de Responsividade
- [ ] Mobile (375px): sidebar overlay, gráficos empilham
- [ ] Tablet (768px): layout adaptado
- [ ] Desktop (1024px+): sidebar fixo, grid 2-3 cols

---

**Fase criada em:** 2026-03-21  
**Próximo passo:** Executar `/fase-executar-fase 02.1`  
**Status:** 📝 PRONTA PARA EXECUÇÃO

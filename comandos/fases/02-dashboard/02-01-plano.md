---
type: execute
title: 02 01 Plano
fase: 02-dashboard
plan: 1
wave: 1
autonomous: true
depends_on: []
requisitos:
  - DASHBOARD-01
  - DASHBOARD-02
  - DASHBOARD-03
files_modified:
  - src/app/dashboard/page.tsx
  - src/app/dashboard/layout.tsx
  - src/app/api/dashboard/route.ts
  - src/app/api/meu-plano/route.ts
  - src/app/api/minhas-sessoes/route.ts
---

<objective>
Criar estrutura básica do dashboard do aluno com proteção de rota e APIs REST para fornecer dados do plano de treino ativo e histórico de sessões.
</objective>

<context>
@src/lib/auth.ts
@src/lib/db.ts
@src/lib/types.ts
@src/app/admin/page.tsx

## Padrões do Projeto

- API Routes: `src/app/api/{recurso}/route.ts`
- Pages: `src/app/{rota}/page.tsx` com Suspense boundary
- Autenticação: `requireAuth()`, `isAdmin()`, `isStudent()` em auth.ts
- Tipos: Exportados de `src/lib/types.ts`
- Componentes: `card bg-base-100 shadow-xl`, `btn btn-primary`

## Roles Existentes
- `admin`: Acesso total ao `/admin`
- `student`: Acesso restrito ao `/dashboard`
</context>

<tasks>

<task type="auto">
  <name>Tarefa 1: Criar layout.tsx com proteção de rota</name>
  <files>src/app/dashboard/layout.tsx</files>
  <action>
    Criar `src/app/dashboard/layout.tsx` que:
    1. Verifica autenticação do usuário (redirect para /login se não logado)
    2. Verifica role=student (redirect para /admin se for admin)
    3. Renderiza children com layout consistente (navbar, container)
    4. Usa middleware ou client-side checks compatíveis com Next.js
    
    Implementar verificação client-side após mount para evitar flash de conteúdo:
    ```tsx
    'use client';
    import { useEffect, useState } from 'react';
    import { useRouter } from 'next/navigation';
    // ... verifica role e redirect
    ```
  </action>
  <verify>
    <automated>npm run build --silent 2>&1 | head -20</automated>
  </verify>
  <done>Layout redireciona admin para /admin, não-logado para /login, student vê o dashboard</done>
</task>

<task type="auto">
  <name>Tarefa 2: Criar página principal /dashboard</name>
  <files>src/app/dashboard/page.tsx</files>
  <action>
    Criar `src/app/dashboard/page.tsx` como Server Component ou Client Component:
    1. Título "Meu Dashboard" ou "Olá, {nome}"
    2. Layout em grid responsivo (1 col mobile, 2 cols md+)
    3. Placeholder para PlanoCard (será implementado no plano 02)
    4. Placeholder para SessaoList (será implementado no plano 03)
    5. Wrapped em Suspense boundary
    
    Estrutura inicial:
    ```tsx
    export default function DashboardPage() {
      return (
        <div className="space-y-6">
          <h1 className="text-2xl font-bold">Meu Dashboard</h1>
          <div className="grid gap-6 md:grid-cols-2">
            {/* PlanoCard placeholder */}
            {/* SessaoList placeholder */}
          </div>
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>npm run build --silent 2>&1 | grep -E "(Error|error|✓)" | head -10</automated>
  </verify>
  <done>Página acessível em /dashboard para students, mostra estrutura básica</done>
</task>

<task type="auto">
  <name>Tarefa 3: Criar API /api/dashboard</name>
  <files>src/app/api/dashboard/route.ts</files>
  <action>
    Criar `src/app/api/dashboard/route.ts`:
    1. GET: Retorna dados consolidados do dashboard
       - Informações básicas do aluno (nome, email, status)
       - Contagem de sessões realizadas
       - Próxima sessão agendada (se houver)
    2. Valida autenticação (401 se não logado)
    3. Valida role=student (403 se admin)
    4. Busca dados do aluno via usuário logado (user.username → busca aluno por usuario_id)
    
    Response shape:
    ```json
    {
      "success": true,
      "data": {
        "aluno": { "id", "nome_completo", "email", "status" },
        "stats": { "totalSessoes": 5, "sessoesMes": 2 },
        "proximoTreino": "2026-03-25"
      }
    }
    ```
  </action>
  <verify>
    <automated>grep -l "api/dashboard" src/app/api/dashboard/route.ts && echo "File exists"</automated>
  </verify>
  <done>API retorna dados consolidados do dashboard para student autenticado</done>
</task>

<task type="auto">
  <name>Tarefa 4: Criar API /api/meu-plano</name>
  <files>src/app/api/meu-plano/route.ts</files>
  <action>
    Criar `src/app/api/meu-plano/route.ts`:
    1. GET: Retorna o plano de treino ativo do aluno logado
    2. Busca aluno pelo user.username
    3. Usa getPlanoTreinoById com JOINs para dias e exercícios
    4. Se não tiver plano, retorna { plano: null }
    
    Response shape:
    ```json
    {
      "success": true,
      "data": {
        "plano": {
          "id": 1,
          "nome": "Treino Hipertrofia",
          "descricao": "4 dias",
          "dias": [
            {
              "id": 1,
              "nome": "Segunda",
              "foco": "Peito/Tri",
              "exercicios": [
                { "nome": "Supino Reto", "series": 4, "repeticoes": "12" }
              ]
            }
          ]
        } | null
      }
    }
    ```
  </action>
  <verify>
    <automated>grep -l "meu-plano" src/app/api/meu-plano/route.ts && echo "File exists"</automated>
  </verify>
  <done>API retorna plano de treino ativo com exercícios detalhados</done>
</task>

<task type="auto">
  <name>Tarefa 5: Criar API /api/minhas-sessoes</name>
  <files>src/app/api/minhas-sessoes/route.ts</files>
  <action>
    Criar `src/app/api/minhas-sessoes/route.ts`:
    1. GET: Retorna lista de sessões do aluno logado
    2. Query params opcionais: page, limit
    3. Limitar a 10 sessões por padrão (mais recentes)
    4. Ordenar por data_sessao DESC
    5. Include exercícios da sessão
    
    Response shape:
    ```json
    {
      "success": true,
      "data": {
        "sessoes": [
          {
            "id": 1,
            "data_sessao": "2026-03-20",
            "duracao_minutos": 60,
            "intensidade": "alta",
            "tipo": "Treino A",
            "exercicios": [
              { "nome": "Supino", "series": 4, "repeticoes": "12", "peso_kg": "60" }
            ]
          }
        ],
        "pagination": { "page": 1, "limit": 10, "total": 5, "totalPages": 1 }
      }
    }
    ```
  </action>
  <verify>
    <automated>grep -l "minhas-sessoes" src/app/api/minhas-sessoes/route.ts && echo "File exists"</automated>
  </verify>
  <done>API retorna histórico de sessões do aluno com paginação</done>
</task>

</tasks>

<verification>
- Build Next.js executa sem erros
- Arquivos de API criados em src/app/api/dashboard, meu-plano, minhas-sessoes
- Página dashboard em src/app/dashboard/page.tsx existe
</verification>

<success_criteria>
- Estudante logado acessa /dashboard e vê estrutura básica
- Admin acessando /dashboard é redirecionado para /admin
- Usuário não-logado é redirecionado para /login
- APIs retornam dados corretos para student autenticado
- APIs retornam 401/403 para acessos não autorizados
- npm run build passa sem erros
</success_criteria>

<output>
Após conclusão, crie `comandos/fases/02-dashboard/02-01-PLANO.md` e `comandos/fases/02-dashboard/02-dashboard-01-SUMARIO.md`
</output>

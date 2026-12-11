---
type: execute
title: 02 02 Plano
fase: 02-dashboard
plan: 2
wave: 2
autonomous: true
depends_on:
  - 02-01
requisitos:
  - DASHBOARD-04
  - DASHBOARD-05
files_modified:
  - src/app/dashboard/page.tsx
  - src/app/dashboard/components/PlanoCard.tsx
  - src/app/dashboard/components/ExercicioCard.tsx
  - src/app/dashboard/components/DiaCard.tsx
---

<objective>
Implementar componentes de exibição do plano de treino ativo do aluno, incluindo cards para dias de treino e exercícios.
</objective>

<context>
@comandos/fases/02-dashboard/02-01-SUMARIO.md
@src/app/api/meu-plano/route.ts
@src/app/admin/alunos/page.tsx

## Estrutura de Componentes
```
src/app/dashboard/
├── page.tsx
├── layout.tsx
└── components/
    ├── PlanoCard.tsx      # Card principal do plano
    ├── DiaCard.tsx        # Card de dia de treino
    └── ExercicioCard.tsx  # Card de exercício
```

## Padrões de UI do Projeto
- Cards: `card bg-base-100 shadow-xl`
- Badges: `badge badge-primary`, `badge badge-success`
- Layout grid: `grid gap-4 md:grid-cols-2 lg:grid-cols-3`
- Loading: `loading loading-spinner loading-lg`
- Responsivo: Mobile-first com sm:, md:, lg: breakpoints
</context>

<tasks>

<task type="auto">
  <name>Tarefa 1: Criar PlanoCard.tsx</name>
  <files>src/app/dashboard/components/PlanoCard.tsx</files>
  <action>
    Criar `src/app/dashboard/components/PlanoCard.tsx`:
    1. Props: plano (PlanoCompleto | null), loading, error
    2. Se loading: Skeleton com 3 linhas
    3. Se error: Mensagem de erro com retry button
    4. Se plano null: Card "Nenhum plano atribuído" com ícone
    5. Se plano: Exibe nome, descrição, duração, dias
    
    Estrutura:
    ```tsx
    interface Props {
      plano: PlanoCompleto | null;
      loading: boolean;
      error?: string;
    }
    
    export function PlanoCard({ plano, loading, error }: Props) {
      if (loading) return <PlanoCardSkeleton />;
      if (error) return <PlanoCardError message={error} />;
      if (!plano) return <PlanoCardEmpty />;
      
      return (
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h3 className="card-title">{plano.nome}</h3>
            <p className="text-sm opacity-70">{plano.descricao}</p>
            <div className="flex gap-2 mt-2">
              <span className="badge badge-primary">{plano.duracao_semanas} semanas</span>
              <span className="badge badge-secondary">{plano.dias.length} dias</span>
            </div>
            {/* Renderizar dias */}
          </div>
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>npm run build --silent 2>&1 | grep -E "(Error|error)" | head -5</automated>
  </verify>
  <done>PlanoCard exibe plano com skeleton, erro e estados vazios</done>
</task>

<task type="auto">
  <name>Tarefa 2: Criar DiaCard.tsx</name>
  <files>src/app/dashboard/components/DiaCard.tsx</files>
  <action>
    Criar `src/app/dashboard/components/DiaCard.tsx`:
    1. Props: dia (PlanoDia), exercicios (PlanoExercicioComDetalhe[])
    2. Exibe nome do dia, foco, duração
    3. Lista de exercícios com ExercicioCard
    4. Collapsible em mobile (details/summary ou accordion)
    5. Badge colorido por tipo de treino
    
    Estrutura:
    ```tsx
    interface Props {
      dia: {
        id: number;
        nome: string;
        foco: string | null;
        duracao_minutos: number | null;
      };
      exercicios: Array<{
        id: number;
        series: number;
        repeticoes: string;
        descanso_segundos: number;
        exercicio: Exercicio | null;
      }>;
    }
    
    export function DiaCard({ dia, exercicios }: Props) {
      return (
        <div className="card bg-base-200">
          <div className="card-body p-4">
            <div className="flex justify-between items-center">
              <h4 className="font-bold">{dia.nome}</h4>
              {dia.foco && <span className="badge badge-accent">{dia.foco}</span>}
            </div>
            <ul className="mt-2 space-y-2">
              {exercicios.map(ex => (
                <ExercicioCard key={ex.id} exercicio={ex} />
              ))}
            </ul>
          </div>
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>ls src/app/dashboard/components/DiaCard.tsx && echo "File exists"</automated>
  </verify>
  <done>DiaCard exibe informações do dia com lista de exercícios</done>
</task>

<task type="auto">
  <name>Tarefa 3: Criar ExercicioCard.tsx</name>
  <files>src/app/dashboard/components/ExercicioCard.tsx</files>
  <action>
    Criar `src/app/dashboard/components/ExercicioCard.tsx`:
    1. Props: exercicio (com detalhes)
    2. Exibe nome do exercício, grupo muscular
    3. Séries, repetições, peso, descanso
    4. Observações se existirem
    5. Layout compacto para caber em listas
    
    Estrutura:
    ```tsx
    interface Props {
      exercicio: {
        id: number;
        series: number;
        repeticoes: string;
        peso_kg: string | null;
        descanso_segundos: number;
        observacoes: string | null;
        exercicio: {
          nome: string;
          grupo_muscular: string;
          descricao: string | null;
        } | null;
      };
    }
    
    export function ExercicioCard({ exercicio }: Props) {
      return (
        <li className="flex justify-between items-center text-sm">
          <div>
            <span className="font-medium">{exercicio.exercicio?.nome || 'Exercício'}</span>
            <span className="text-xs opacity-60 ml-2">
              {exercicio.exercicio?.grupo_muscular}
            </span>
          </div>
          <div className="text-right">
            <span className="badge badge-outline">{exercicio.series}x{exercicio.repeticoes}</span>
            {exercicio.peso_kg && (
              <span className="ml-2 text-xs">{exercicio.peso_kg}kg</span>
            )}
          </div>
        </li>
      );
    }
    ```
  </action>
  <verify>
    <automated>ls src/app/dashboard/components/ExercicioCard.tsx && echo "File exists"</automated>
  </verify>
  <done>ExercicioCard exibe detalhes do exercício de forma compacta</done>
</task>

<task type="auto">
  <name>Tarefa 4: Integrar componentes na página dashboard</name>
  <files>src/app/dashboard/page.tsx</files>
  <action>
    Atualizar `src/app/dashboard/page.tsx`:
    1. Adicionar estado para plano, loading, error
    2. useEffect para buscar dados de /api/meu-plano
    3. Renderizar PlanoCard com dados
    4. Mostrar loading state durante fetch
    5. Tratar erros de API
    
    Código:
    ```tsx
    'use client';
    
    import { useState, useEffect } from 'react';
    import { PlanoCard } from './components/PlanoCard';
    
    export default function DashboardPage() {
      const [plano, setPlano] = useState(null);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState<string>();
      
      useEffect(() => {
        fetch('/api/meu-plano')
          .then(res => res.json())
          .then(data => {
            if (data.success) setPlano(data.data.plano);
            else setError(data.error);
          })
          .catch(() => setError('Erro ao carregar plano'))
          .finally(() => setLoading(false));
      }, []);
      
      return (
        <div className="space-y-6">
          <h1 className="text-2xl font-bold">Meu Treino</h1>
          <PlanoCard plano={plano} loading={loading} error={error} />
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>npm run build --silent 2>&1 | grep -E "(Error|error|✓)" | head -10</automated>
  </verify>
  <done>Página dashboard exibe plano de treino com componentes integrados</done>
</task>

</tasks>

<verification>
- Build executa sem erros
- Todos os componentes existem em src/app/dashboard/components/
- Página importa e usa PlanoCard
</verification>

<success_criteria>
- Componentes renderizam corretamente com dados mockados
- Loading skeleton aparece durante fetch
- Estado vazio (sem plano) tratado
- Estado de erro tratado com retry
- Layout responsivo em mobile e desktop
- npm run build passa
</success_criteria>

<output>
Após conclusão, crie `comandos/fases/02-dashboard/02-dashboard-02-SUMARIO.md`
</output>

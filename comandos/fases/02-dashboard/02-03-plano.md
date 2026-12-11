---
type: execute
title: 02 03 Plano
fase: 02-dashboard
plan: 3
wave: 3
autonomous: true
depends_on:
  - 02-02
requisitos:
  - DASHBOARD-06
files_modified:
  - src/app/dashboard/page.tsx
  - src/app/dashboard/components/SessaoList.tsx
  - src/app/dashboard/components/SessaoCard.tsx
---

<objective>
Implementar componentes de histórico de sessões de treino e garantir responsividade completa do dashboard.
</objective>

<context>
@comandos/fases/02-dashboard/02-02-SUMARIO.md
@src/app/api/minhas-sessoes/route.ts
@src/app/dashboard/components/PlanoCard.tsx

## Estrutura de Componentes
```
src/app/dashboard/
├── page.tsx
├── layout.tsx
└── components/
    ├── PlanoCard.tsx
    ├── DiaCard.tsx
    ├── ExercicioCard.tsx
    ├── SessaoList.tsx       # NOVO
    └── SessaoCard.tsx       # NOVO
```

## Tipos de Sessão (existentes em db.ts)
```typescript
interface SessaoTreino {
  id: number;
  aluno_id: number;
  data_sessao: string;
  duracao_minutos: number | null;
  intensidade: 'baixa' | 'media' | 'alta' | 'maxima' | null;
  tipo: string | null;
  observacoes: string | null;
}

interface SessaoExercicio {
  id: number;
  exercicio_id: number;
  series: number;
  repeticoes: string;
  peso_kg: string | null;
  descanso_segundos: number;
}
```
</context>

<tasks>

<task type="auto">
  <name>Tarefa 1: Criar SessaoCard.tsx</name>
  <files>src/app/dashboard/components/SessaoCard.tsx</files>
  <action>
    Criar `src/app/dashboard/components/SessaoCard.tsx`:
    1. Props: sessao com exercícios e detalhes
    2. Exibe data formatada, duração, intensidade
    3. Badge colorido para intensidade:
       - baixa: badge-info
       - media: badge-warning
       - alta: badge-error
       - maxima: badge-error badge-lg
    4. Lista resumida de exercícios (primeiros 3 + "...")
    5. Indicador de concluída (checkmark badge-success)
    
    Estrutura:
    ```tsx
    interface Props {
      sessao: {
        id: number;
        data_sessao: string;
        duracao_minutos: number | null;
        intensidade: string | null;
        tipo: string | null;
        exercicios: Array<{
          series: number;
          repeticoes: string;
          exercicio: { nome: string } | null;
        }>;
      };
    }
    
    export function SessaoCard({ sessao }: Props) {
      const intensityColors = {
        baixa: 'badge-info',
        media: 'badge-warning',
        alta: 'badge-error',
        maxima: 'badge-error'
      };
      
      return (
        <div className="card bg-base-100 shadow">
          <div className="card-body p-4">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold">
                  {formatDate(sessao.data_sessao)}
                </h4>
                {sessao.tipo && <p className="text-sm opacity-70">{sessao.tipo}</p>}
              </div>
              <div className="flex gap-2">
                {sessao.intensidade && (
                  <span className={`badge ${intensityColors[sessao.intensidade]}`}>
                    {sessao.intensidade}
                  </span>
                )}
                <span className="badge badge-success gap-1">
                  <CheckIcon /> Concluída
                </span>
              </div>
            </div>
            <div className="mt-2 text-sm">
              {sessao.duracao_minutos && (
                <span className="opacity-70">{sessao.duracao_minutos} min</span>
              )}
              <span className="mx-2">•</span>
              <span>{sessao.exercicios.length} exercícios</span>
            </div>
          </div>
        </div>
      );
    }
    
    function formatDate(dateStr: string) {
      return new Date(dateStr).toLocaleDateString('pt-BR', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
      });
    }
    ```
  </action>
  <verify>
    <automated>ls src/app/dashboard/components/SessaoCard.tsx && echo "File exists"</automated>
  </verify>
  <done>SessaoCard exibe sessão com data, intensidade e status</done>
</task>

<task type="auto">
  <name>Tarefa 2: Criar SessaoList.tsx</name>
  <files>src/app/dashboard/components/SessaoList.tsx</files>
  <action>
    Criar `src/app/dashboard/components/SessaoList.tsx`:
    1. Props: sessoes[], loading, error, pagination
    2. Título "Histórico de Treinos"
    3. Lista de SessaoCard ordenados por data (recente primeiro)
    4. Se loading: skeleton com 3 cards
    5. Se error: mensagem com retry
    6. Se vazio: "Nenhum treino registrado ainda"
    7. Paginação simples (se mais de limite)
    
    Estrutura:
    ```tsx
    interface Props {
      sessoes: Sessao[];
      loading: boolean;
      error?: string;
      onRetry?: () => void;
    }
    
    export function SessaoList({ sessoes, loading, error, onRetry }: Props) {
      if (loading) return <SessaoListSkeleton />;
      if (error) return <SessaoListError message={error} onRetry={onRetry} />;
      
      return (
        <div className="space-y-4">
          <h3 className="text-lg font-bold">Histórico de Treinos</h3>
          
          {sessoes.length === 0 ? (
            <div className="text-center py-8 opacity-50">
              <p>Nenhum treino registrado ainda.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sessoes.map(sessao => (
                <SessaoCard key={sessao.id} sessao={sessao} />
              ))}
            </div>
          )}
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>ls src/app/dashboard/components/SessaoList.tsx && echo "File exists"</automated>
  </verify>
  <done>SessaoList gerencia lista de sessões com estados</done>
</task>

<task type="auto">
  <name>Tarefa 3: Integrar SessaoList na página dashboard</name>
  <files>src/app/dashboard/page.tsx</files>
  <action>
    Atualizar `src/app/dashboard/page.tsx`:
    1. Adicionar estado para sessoes, loadingSessoes, errorSessoes
    2. useEffect para buscar /api/minhas-sessoes
    3. Layout em 2 colunas (md+): plano à esquerda, histórico à direita
    4. Em mobile: empilhar verticalmente
    5. Consistência visual com admin panel
    
    Código:
    ```tsx
    export default function DashboardPage() {
      const [plano, setPlano] = useState(null);
      const [sessoes, setSessoes] = useState([]);
      const [loadingPlano, setLoadingPlano] = useState(true);
      const [loadingSessoes, setLoadingSessoes] = useState(true);
      const [errorPlano, setErrorPlano] = useState<string>();
      const [errorSessoes, setErrorSessoes] = useState<string>();
      
      useEffect(() => {
        // Fetch plano
        fetch('/api/meu-plano')
          .then(res => res.json())
          .then(data => {
            if (data.success) setPlano(data.data.plano);
            else setErrorPlano(data.error);
          })
          .catch(() => setErrorPlano('Erro ao carregar'))
          .finally(() => setLoadingPlano(false));
          
        // Fetch sessões
        fetch('/api/minhas-sessoes')
          .then(res => res.json())
          .then(data => {
            if (data.success) setSessoes(data.data.sessoes);
            else setErrorSessoes(data.error);
          })
          .catch(() => setErrorSessoes('Erro ao carregar'))
          .finally(() => setLoadingSessoes(false));
      }, []);
      
      return (
        <div className="space-y-6">
          <h1 className="text-2xl font-bold">Meu Dashboard</h1>
          
          {/* Layout em grid: 2 cols em md+ */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section>
              <h2 className="text-xl font-bold mb-4">Meu Treino</h2>
              <PlanoCard 
                plano={plano} 
                loading={loadingPlano} 
                error={errorPlano} 
              />
            </section>
            
            <section>
              <SessaoList 
                sessoes={sessoes}
                loading={loadingSessoes}
                error={errorSessoes}
              />
            </section>
          </div>
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>npm run build --silent 2>&1 | grep -E "(Error|error|✓)" | head -10</automated>
  </verify>
  <done>Dashboard completo com plano e histórico em layout responsivo</done>
</task>

<task type="auto">
  <name>Tarefa 4: Adicionar header com saudação e ações</name>
  <files>src/app/dashboard/layout.tsx</files>
  <action>
    Atualizar `src/app/dashboard/layout.tsx` para adicionar:
    1. Navbar com logo/nome do app
    2. Saudação personalizada "Olá, {nome}"
    3. Botão de logout
    4. Layout consistente com resto da aplicação
    
    Código:
    ```tsx
    export default function DashboardLayout({ children }: { children: React.ReactNode }) {
      const router = useRouter();
      // ... existing auth checks
      
      const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/login');
      };
      
      return (
        <div className="min-h-screen bg-base-200">
          <nav className="navbar bg-base-100 shadow">
            <div className="flex-1">
              <span className="normal-case text-xl font-bold">
                🏋️ Barradas
              </span>
            </div>
            <div className="flex-none gap-2">
              <button 
                onClick={handleLogout}
                className="btn btn-ghost btn-sm"
              >
                Sair
              </button>
            </div>
          </nav>
          <main className="container mx-auto p-4 max-w-6xl">
            {children}
          </main>
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>grep -c "navbar" src/app/dashboard/layout.tsx && echo "Navbar found"</automated>
  </verify>
  <done>Dashboard com navbar consistente e logout funcional</done>
</task>

</tasks>

<verification>
- Build executa sem erros
- SessaoCard e SessaoList existem
- Layout responsivo (grid empilha em mobile)
- Navbar com logout
</verification>

<success_criteria>
- Histórico de sessões exibido com cards
- Layout responsivo: 2 cols em lg+, 1 col em mobile
- Loading states funcionam
- Erro states tratados
- Navbar com logout funcional
- npm run build passa
</success_criteria>

<output>
Após conclusão, crie `comandos/fases/02-dashboard/02-dashboard-03-SUMARIO.md` e atualize `comandos/ROTEIRO.md`
</output>

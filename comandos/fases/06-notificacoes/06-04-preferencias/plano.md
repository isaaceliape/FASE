---
type: execute
title: Plano
fase: 06-notificacoes
plan: 4
wave: 1
autonomous: true
depends_on:
  - 06-03-relatorios
requisitos:
  - NOTIFICACOES-04
  - NOTIFICACOES-05
  - NOTIFICACOES-06
files_modified:
  - src/app/dashboard/preferencias/page.tsx
  - src/app/api/notificacoes-preferencias/route.ts
  - src/components/dashboard/PreferencesForm.tsx
  - src/lib/types.ts
  - src/tests/api/notificacoes-preferencias.test.ts
  - src/tests/components/PreferencesForm.test.tsx
  - src/lib/notifications.ts
---

<objective>
Implementar página de preferências de notificações para o aluno controlar como e quando recebe notificações de adesão, inatividade e badges, integrando com o sistema de cron jobs de notificações (Phase 06-03).
</objective>

<context>
@src/lib/db/migrations/005-notificacoes.sql
@src/app/api/cron/notificacoes/route.ts
@src/lib/notifications.ts
@src/app/dashboard/layout.tsx
@src/components/dashboard/BadgesDisplay.tsx

## Database Schema

`preferences_notificacao` table:
- id SERIAL PRIMARY KEY
- aluno_id INTEGER UNIQUE REFERENCES alunos(id)
- email_enabled BOOLEAN DEFAULT true
- sms_enabled BOOLEAN DEFAULT false
- push_enabled BOOLEAN DEFAULT false
- frequencia_minima_dias INTEGER DEFAULT 7
- updated_at TIMESTAMP

## Padrões do Projeto

- API Routes: `src/app/api/{recurso}/route.ts`
- Pages: `src/app/dashboard/{page}/page.tsx` com layout sidebar
- Autenticação: `getCurrentUser()`, `isStudentUser()` em auth.ts
- Form Components: `FormField` from `@/components/FormField`
- Tipos: Exportados de `src/lib/types.ts`
- Componentes: `card bg-base-100 shadow-xl`, `btn btn-primary`

## Integração com Cron Job

O cron job em `/api/cron/notificacoes` verifica `shouldSendNotification(aluno_id, tipo)` antes de enviar.
A função deve respeitar:
1. `email_enabled` na `preferences_notificacao`
2. `frequencia_minima_dias` (não enviar mesmo tipo com menos dias de intervalo)
3. Status do aluno (ativo/inativo)

</context>

<tasks>

<task type="auto">
  <name>Tarefa 1: Criar tipos TypeScript para preferências</name>
  <files>src/lib/types.ts</files>
  <action>
    Adicionar tipos em `src/lib/types.ts`:
    ```typescript
    export type PreferenciasNotificacao = {
      id: number;
      aluno_id: number;
      email_enabled: boolean;
      sms_enabled: boolean;
      push_enabled: boolean;
      frequencia_minima_dias: number;
      updated_at: string;
    };

    export type PreferenciasNotificacaoUpdate = {
      email_enabled?: boolean;
      sms_enabled?: boolean;
      push_enabled?: boolean;
      frequencia_minima_dias?: number;
    };

    export type NotificacaoType = 'baixa_adesao' | 'inatividade' | 'badge';
    export type NotificacaoCanal = 'email' | 'sms' | 'push';
    export type NotificacaoStatus = 'pendente' | 'enviada' | 'falhou';

    export type Notificacao = {
      id: number;
      aluno_id: number;
      tipo: NotificacaoType;
      canal: NotificacaoCanal;
      status: NotificacaoStatus;
      enviado_em: string | null;
      lido_em: string | null;
      created_at: string;
    };
    ```
  </action>
  <verify>
    <automated>grep -A 10 "PreferenciasNotificacao" src/lib/types.ts | head -15</automated>
  </verify>
  <done>Tipos criados e exportados em src/lib/types.ts</done>
</task>

<task type="auto">
  <name>Tarefa 2: Criar API GET /api/notificacoes-preferencias</name>
  <files>src/app/api/notificacoes-preferencias/route.ts</files>
  <action>
    Criar `src/app/api/notificacoes-preferencias/route.ts`:
    1. GET: Busca preferências do aluno logado
    2. Valida autenticação (401 se não logado)
    3. Valida role=student (403 se admin)
    4. Busca aluno pelo user.id
    5. Consulta preferences_notificacao by aluno_id
    6. Se não existir, retorna defaults (email_enabled: true, rest: false)
    
    Response:
    ```json
    {
      "success": true,
      "data": {
        "id": 5,
        "aluno_id": 1,
        "email_enabled": true,
        "sms_enabled": false,
        "push_enabled": false,
        "frequencia_minima_dias": 7,
        "updated_at": "2026-04-05T10:00:00Z"
      }
    }
    ```
  </action>
  <verify>
    <automated>npm run test -- src/tests/api/notificacoes-preferencias.test.ts --run 2>&1 | grep -E "PASS|FAIL|✓|✗" | head -5</automated>
  </verify>
  <done>API GET retorna preferências do aluno autenticado</done>
</task>

<task type="auto">
  <name>Tarefa 3: Criar API POST /api/notificacoes-preferencias para update</name>
  <files>src/app/api/notificacoes-preferencias/route.ts</files>
  <action>
    Estender `src/app/api/notificacoes-preferencias/route.ts` com POST:
    1. POST: Atualiza preferências do aluno logado
    2. Valida autenticação (401)
    3. Valida role=student (403)
    4. Valida body com Zod schema:
       ```typescript
       const updateSchema = z.object({
         email_enabled: z.boolean().optional(),
         sms_enabled: z.boolean().optional(),
         push_enabled: z.boolean().optional(),
         frequencia_minima_dias: z.number().int().min(1).max(30).optional(),
       });
       ```
    5. Atualiza preferences_notificacao (INSERT if not exists via UPSERT)
    6. Retorna preferências atualizadas
    
    Requisitos:
    - Pelo menos um canal deve estar habilitado (email_enabled OR sms_enabled OR push_enabled)
    - frequencia_minima_dias deve estar entre 1-30
    - Se validação falhar, retorna 400 com erro específico
  </action>
  <verify>
    <automated>npm run test -- src/tests/api/notificacoes-preferencias.test.ts --run 2>&1 | grep -c "✓"</automated>
  </verify>
  <done>API POST atualiza preferências com validação</done>
</task>

<task type="auto">
  <name>Tarefa 4: Criar componente PreferencesForm</name>
  <files>src/components/dashboard/PreferencesForm.tsx</files>
  <action>
    Criar `src/components/dashboard/PreferencesForm.tsx`:
    1. Client component que carrega e salva preferências
    2. Usa FormField para cada input
    3. Checkboxes para: email_enabled, sms_enabled, push_enabled
    4. Select com opções [1, 3, 7, 14, 30] para frequencia_minima_dias
    5. Carrega preferências ao montar (useEffect com fetch GET)
    6. Valida que pelo menos um canal está marcado
    7. Submit button: "Salvar Preferências"
    8. Mostra loading state e success/error messages
    9. Usa toast (ou alert) para feedback ao usuário
    
    Structure:
    ```tsx
    'use client';
    export default function PreferencesForm() {
      const [preferences, setPreferences] = useState<PreferenciasNotificacao | null>(null);
      const [loading, setLoading] = useState(true);
      const [saving, setSaving] = useState(false);
      const [error, setError] = useState<string | null>(null);
      
      // Load preferences
      useEffect(() => { ... }, []);
      
      // Handle submit
      const handleSubmit = async (e) => { ... };
      
      return (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Checkboxes para canais */}
          {/* Select para frequencia */}
          {/* Submit button */}
        </form>
      );
    }
    ```
  </action>
  <verify>
    <automated>npm run test -- src/tests/components/PreferencesForm.test.tsx --run 2>&1 | grep -c "✓"</automated>
  </verify>
  <done>Componente carrega e salva preferências com validação</done>
</task>

<task type="auto">
  <name>Tarefa 5: Criar página /dashboard/preferencias</name>
  <files>src/app/dashboard/preferencias/page.tsx</files>
  <action>
    Criar `src/app/dashboard/preferencias/page.tsx`:
    1. Server component que renderiza layout + PreferencesForm
    2. Título: "Preferências de Notificações"
    3. Descrição: "Controle como e quando você recebe notificações sobre sua adesão, inatividade e badges conquistados"
    4. Sections:
       a) "Canais de Comunicação" - checkboxes para email, sms, push
       b) "Frequência de Notificações" - select para dias mínimos
       c) "Resumo das Notificações" - tabela com tipos e suas descrições
    5. Use card styling: `card bg-base-100 shadow-xl p-6`
    
    Layout:
    ```tsx
    export default function PreferenciasPage() {
      return (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Preferências de Notificações</h1>
            <p className="text-base-content/70">Controle como recebe notificações</p>
          </div>
          
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <PreferencesForm />
            </div>
            
            <aside className="card bg-base-100 shadow-xl p-6">
              <h3 className="font-bold">Sobre Notificações</h3>
              {/* Info about notification types */}
            </aside>
          </div>
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>npm run build --silent 2>&1 | grep -E "error|Error" | wc -l</automated>
  </verify>
  <done>Página acessível em /dashboard/preferencias com formulário</done>
</task>

<task type="auto">
  <name>Tarefa 6: Integrar preferências no cron job</name>
  <files>src/lib/notifications.ts</files>
  <action>
    Modificar `src/lib/notifications.ts`:
    1. Função `shouldSendNotification(alunoId: number, tipo: NotificacaoType): Promise<boolean>`
    2. Verifica:
       a) Se preferences_notificacao.email_enabled = true (por enquanto só email)
       b) Se último envio do mesmo tipo foi há > frequencia_minima_dias atrás
       c) Se aluno está ativo (status = 'ATIVO')
    3. Query para last notification:
       ```sql
       SELECT enviado_em FROM notificacoes 
       WHERE aluno_id = $1 AND tipo = $2 AND status = 'enviada'
       ORDER BY enviado_em DESC LIMIT 1
       ```
    4. Se nunca foi enviado, retorna true
    5. Se foi enviado, calcula dias desde enviado_em
    6. Retorna true se days_since >= frequencia_minima_dias
    
    Helper function:
    ```typescript
    export async function shouldSendNotification(
      alunoId: number,
      tipo: NotificacaoType
    ): Promise<boolean> {
      const prefs = await getPreferencesNotificacao(alunoId);
      if (!prefs?.email_enabled) return false;
      
      const lastNotification = await getLastNotification(alunoId, tipo);
      if (!lastNotification) return true;
      
      const daysSince = daysBetween(lastNotification.enviado_em, new Date());
      return daysSince >= prefs.frequencia_minima_dias;
    }
    ```
  </action>
  <verify>
    <automated>grep -n "shouldSendNotification" src/lib/notifications.ts | head -1</automated>
  </verify>
  <done>shouldSendNotification respeta preferências do usuário</done>
</task>

<task type="auto">
  <name>Tarefa 7: Criar testes da API de preferências</name>
  <files>src/tests/api/notificacoes-preferencias.test.ts</files>
  <action>
    Criar `src/tests/api/notificacoes-preferencias.test.ts`:
    
    Testes para GET:
    1. Retorna 401 se não autenticado
    2. Retorna 403 se admin
    3. Retorna preferências do aluno
    4. Cria defaults se não existir
    
    Testes para POST:
    1. Retorna 401 se não autenticado
    2. Retorna 403 se admin
    3. Atualiza preferências com valores válidos
    4. Retorna 400 se todos canais desabilitados
    5. Retorna 400 se frequencia fora de [1, 30]
    6. Insere novo registro se não existe
    7. Retorna preferências atualizadas
    
    Mock strategy:
    - Mock database queries com vi.fn()
    - Mock getCurrentUser() para diferentes roles
    - Validar request/response shapes
  </action>
  <verify>
    <automated>npm run test -- src/tests/api/notificacoes-preferencias.test.ts --run 2>&1 | tail -3</automated>
  </verify>
  <done>Testes da API em src/tests/api/notificacoes-preferencias.test.ts</done>
</task>

<task type="auto">
  <name>Tarefa 8: Criar testes do componente PreferencesForm</name>
  <files>src/tests/components/PreferencesForm.test.tsx</files>
  <action>
    Criar `src/tests/components/PreferencesForm.test.tsx`:
    
    Testes:
    1. Carrega preferências ao montar
    2. Renderiza checkboxes para email, sms, push
    3. Renderiza select com opções [1, 3, 7, 14, 30]
    4. Desabilita submit se todos canais desabilitados
    5. Envia POST com dados atualizados ao submeter
    6. Mostra loading state ao carregar
    7. Mostra loading state ao salvar
    8. Mostra success message ao salvar com sucesso
    9. Mostra error message se falhar
    10. Atualiza form com valores carregados
    
    Mock strategy:
    - Mock global.fetch para GET e POST
    - Usar render, screen, fireEvent, waitFor
    - Validar estado visual durante loading e após sucesso
  </action>
  <verify>
    <automated>npm run test -- src/tests/components/PreferencesForm.test.tsx --run 2>&1 | tail -3</automated>
  </verify>
  <done>Testes do componente PreferencesForm</done>
</task>

<task type="auto">
  <name>Tarefa 9: Integração com sidebar navigation</name>
  <files>src/components/dashboard/SidebarNav.tsx</files>
  <action>
    Adicionar link para Preferências na navigation sidebar:
    1. Procurar arquivo que renderiza sidebar (provavelmente em layout.tsx ou SidebarNav.tsx)
    2. Adicionar nova rota no menu:
       ```
       - Ícone: ⚙️ ou cog icon
       - Label: "Preferências"
       - Href: "/dashboard/preferencias"
       - Active state: pathname === '/dashboard/preferencias'
       ```
    3. Posicionar após "Meu Perfil" ou em seção de Settings
    4. Usar mesmos estilos dos links existentes
  </action>
  <verify>
    <automated>grep -n "preferencias" src/components/dashboard/SidebarNav.tsx</automated>
  </verify>
  <done>Link para preferências adicionado à sidebar navigation</done>
</task>

<task type="auto">
  <name>Tarefa 10: TypeScript check e build</name>
  <files>.</files>
  <action>
    Executar validações:
    1. `npx tsc --noEmit` - verificar tipos
    2. `npm run build --silent` - build produção
    3. Corrigir qualquer erro encontrado
    4. Garantir zero warnings
  </action>
  <verify>
    <automated>npx tsc --noEmit && npm run build --silent 2>&1 | tail -3</automated>
  </verify>
  <done>Zero TypeScript errors e build passa</done>
</task>

</tasks>

<verification>
- Página em /dashboard/preferencias carrega sem erros
- GET /api/notificacoes-preferencias retorna preferências do aluno
- POST /api/notificacoes-preferencias atualiza com validação
- shouldSendNotification respeta email_enabled e frequencia_minima_dias
- Cron job (phase 06-03) integra com preferências sem quebras
- Todos os testes passam (API + componente)
- Build Next.js sem erros
</verification>

<success_criteria>
- Aluno logado acessa /dashboard/preferencias e vê formulário
- Pode habilitar/desabilitar canais de notificação (email primário)
- Pode configurar frequência mínima entre notificações (1-30 dias)
- Formulário valida que pelo menos um canal está ativo
- Preferências são persistidas no banco
- Cron job respeita preferências ao enviar notificações
- Todas as alterações são auditadas em updated_at
- Admin não pode acessar /dashboard/preferencias (redireciona)
- Usuário não-logado é redirecionado para /login
- npm run build e npx tsc --noEmit passam sem erros
</success_criteria>

<output>
Após conclusão, criar:
- `comandos/fases/06-notificacoes/06-04-preferencias/PLANO.md` ✓
- `comandos/fases/06-notificacoes/06-04-preferencias/SUMARIO.md` (após execução)
</output>

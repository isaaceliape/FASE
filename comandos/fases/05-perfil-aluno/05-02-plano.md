---
type: execute
title: 05 02 Plano
fase: 05-perfil-aluno
plan: 2
wave: 2
autonomous: true
depends_on:
  - 05-01
must_haves:
  truths:
    - Aluno vê gráfico de evolução de peso/medidas
    - Aluno pode adicionar nova medida corporal
    - Perfil exibe timeline de histórico de status
    - 'Perfil integra badges, metas e streak counter'
    - Layout responsivo mobile/desktop
  artifacts:
    - path: src/components/profile/MedidasTracker.tsx
      exports:
        - MedidasTracker
      provides: Gráfico e formulário de medidas corporais
    - path: src/components/profile/StatusHistory.tsx
      exports:
        - StatusHistory
      provides: Timeline de status do aluno
    - path: src/app/api/meu-perfil/objetivos/route.ts
      exports:
        - GET
        - POST
      provides: API GET/POST para objetivos
    - path: src/app/api/meu-perfil/historico-status/route.ts
      exports:
        - GET
      provides: API GET para histórico de status
    - path: src/app/dashboard/meu-perfil/page.tsx
      contains: >-
        ProfileAvatar, ObjetivosForm, MedidasTracker, BadgesDisplay,
        MetasProgress, StatusHistory
      provides: Página de perfil completa integrada
  key_links:
    - to: src/components/profile/MedidasTracker.tsx
      via: import
      from: src/app/dashboard/meu-perfil/page.tsx
      pattern: import.*MedidasTracker
    - to: recharts
      via: import
      from: src/components/profile/MedidasTracker.tsx
      pattern: import.*LineChart.*from.*recharts
requisitos:
  - PERFIL-05
  - PERFIL-06
  - PERFIL-07
  - PERFIL-08
files_modified:
  - src/app/dashboard/meu-perfil/page.tsx
  - src/app/api/meu-perfil/objetivos/route.ts
  - src/app/api/meu-perfil/historico-status/route.ts
  - src/components/profile/MedidasTracker.tsx
  - src/components/profile/StatusHistory.tsx
  - src/components/profile/PerfilSections.tsx
---

<objective>
Completar página "/meu-perfil" com tracker de medidas corporais, histórico de status, e integração de todos os componentes. Adicionar APIs de objetivos e histórico.

Purpose: Oferecer visão completa do progresso do aluno e histórico de jornada
Output: Página de perfil 100% funcional com todas as 6 novas seções
</objective>

<context>
@src/app/dashboard/meu-perfil/page.tsx
@src/components/dashboard/BadgesDisplay.tsx
@src/components/dashboard/MetasProgress.tsx
@src/components/dashboard/StreakCounter.tsx
@src/components/dashboard/ExerciseProgressChart.tsx
@src/lib/db-async.ts
@src/lib/types.ts

## Componentes Existentes para Reutilizar
- `BadgesDisplay.tsx`: Grid de badges conquistadas
- `MetasProgress.tsx`: Lista de metas com barras de progresso
- `StreakCounter.tsx`: Contador de streak de treinos
- `ExerciseProgressChart.tsx`: Gráfico de evolução de exercícios

## Padrões de Gráficos (Recharts)
```tsx
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

<ResponsiveContainer width="100%" height={250}>
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="data_medicao" />
    <YAxis />
    <Tooltip />
    <Line type="monotone" dataKey="peso_kg" stroke="hsl(var(--p))" strokeWidth={2} />
  </LineChart>
</ResponsiveContainer>
```

## Estrutura da Página Final
```
┌─────────────────────────────────────┐
│  [Avatar]  Nome do Aluno            │
│            @username • Status       │
│            [StreakCounter]          │
├─────────────────────────────────────┤
│  📊 Badges & Conquistas             │
│  [BadgesDisplay grid]               │
├─────────────────────────────────────┤
│  🎯 Metas Ativas                    │
│  [MetasProgress list]               │
├─────────────────────────────────────┤
│  📈 Medidas Corporais               │
│  [Gráfico] + [Form nova medida]     │
├─────────────────────────────────────┤
│  🎯 Objetivos Fitness               │
│  [ObjetivosForm]                    │
├─────────────────────────────────────┤
│  📋 Dados Pessoais                  │
│  [Form existente]                   │
├─────────────────────────────────────┤
│  🏥 Contato de Emergência           │
│  [Form existente]                   │
├─────────────────────────────────────┤
│  📜 Histórico de Status             │
│  [StatusHistory timeline]           │
└─────────────────────────────────────┘
```
</context>

<tasks>

<task type="auto">
  <name>Tarefa 1: Criar API de objetivos</name>
  <files>src/app/api/meu-perfil/objetivos/route.ts</files>
  <action>
    Criar `src/app/api/meu-perfil/objetivos/route.ts`:
    
    ```typescript
    import { NextRequest, NextResponse } from 'next/server';
    import { getCurrentUser, isStudentUser } from '@/lib/auth';
    import { getAlunoByUserId, getAlunoObjetivos, upsertAlunoObjetivos } from '@/lib/db-async';
    
    export async function GET(request: NextRequest) {
      try {
        const user = await getCurrentUser(request);
        if (!user) {
          return NextResponse.json(
            { success: false, error: 'Não autenticado' },
            { status: 401 }
          );
        }
    
        if (!isStudentUser(user)) {
          return NextResponse.json(
            { success: false, error: 'Não autorizado' },
            { status: 403 }
          );
        }
    
        const aluno = await getAlunoByUserId(user.id);
        if (!aluno) {
          return NextResponse.json(
            { success: false, error: 'Aluno não encontrado' },
            { status: 404 }
          );
        }
    
        const objetivos = await getAlunoObjetivos(aluno.id);
    
        return NextResponse.json({
          success: true,
          data: { objetivos },
        });
      } catch (error) {
        console.error('Erro ao buscar objetivos:', error);
        return NextResponse.json(
          { success: false, error: 'Erro ao buscar objetivos' },
          { status: 500 }
        );
      }
    }
    
    export async function POST(request: NextRequest) {
      try {
        const user = await getCurrentUser(request);
        if (!user) {
          return NextResponse.json(
            { success: false, error: 'Não autenticado' },
            { status: 401 }
          );
        }
    
        if (!isStudentUser(user)) {
          return NextResponse.json(
            { success: false, error: 'Não autorizado' },
            { status: 403 }
          );
        }
    
        const aluno = await getAlunoByUserId(user.id);
        if (!aluno) {
          return NextResponse.json(
            { success: false, error: 'Aluno não encontrado' },
            { status: 404 }
          );
        }
    
        const body = await request.json();
        const { objetivo_principal, objetivos_secundarios } = body;
    
        if (!objetivo_principal) {
          return NextResponse.json(
            { success: false, error: 'Objetivo principal é obrigatório' },
            { status: 400 }
          );
        }
    
        await upsertAlunoObjetivos(aluno.id, {
          objetivo_principal,
          objetivos_secundarios: objetivos_secundarios || [],
        });
    
        return NextResponse.json({ success: true });
      } catch (error) {
        console.error('Erro ao salvar objetivos:', error);
        return NextResponse.json(
          { success: false, error: 'Erro ao salvar objetivos' },
          { status: 500 }
        );
      }
    }
    ```
  </action>
  <verify>
    <automated>ls src/app/api/meu-perfil/objetivos/route.ts && echo "API route exists"</automated>
  </verify>
  <done>API de objetivos funcionando (GET/POST)</done>
</task>

<task type="auto">
  <name>Tarefa 2: Criar API de histórico de status</name>
  <files>src/app/api/meu-perfil/historico-status/route.ts</files>
  <action>
    Criar `src/app/api/meu-perfil/historico-status/route.ts`:
    
    ```typescript
    import { NextRequest, NextResponse } from 'next/server';
    import { getCurrentUser, isStudentUser } from '@/lib/auth';
    import { getAlunoByUserId, getStatusHistory } from '@/lib/db-async';
    
    export async function GET(request: NextRequest) {
      try {
        const user = await getCurrentUser(request);
        if (!user) {
          return NextResponse.json(
            { success: false, error: 'Não autenticado' },
            { status: 401 }
          );
        }
    
        if (!isStudentUser(user)) {
          return NextResponse.json(
            { success: false, error: 'Não autorizado' },
            { status: 403 }
          );
        }
    
        const aluno = await getAlunoByUserId(user.id);
        if (!aluno) {
          return NextResponse.json(
            { success: false, error: 'Aluno não encontrado' },
            { status: 404 }
          );
        }
    
        const historico = await getStatusHistory(aluno.id);
    
        return NextResponse.json({
          success: true,
          data: { historico },
        });
      } catch (error) {
        console.error('Erro ao buscar histórico:', error);
        return NextResponse.json(
          { success: false, error: 'Erro ao buscar histórico' },
          { status: 500 }
        );
      }
    }
    ```
  </action>
  <verify>
    <automated>ls src/app/api/meu-perfil/historico-status/route.ts && echo "API route exists"</automated>
  </verify>
  <done>API de histórico de status funcionando</done>
</task>

<task type="auto">
  <name>Tarefa 3: Criar componente MedidasTracker.tsx</name>
  <files>src/components/profile/MedidasTracker.tsx</files>
  <action>
    Criar `src/components/profile/MedidasTracker.tsx`:
    
    ```tsx
    'use client';
    
    import { useState, useEffect } from 'react';
    import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
    import { FormField } from '@/components/FormField';
    
    interface Metrica {
      id: number;
      peso_kg: number | null;
      altura_cm: number | null;
      circunferencia_cintura_cm: number | null;
      data_medicao: string;
    }
    
    interface Props {
      alunoId: number;
    }
    
    export function MedidasTracker({ alunoId }: Props) {
      const [metricas, setMetricas] = useState<Metrica[]>([]);
      const [loading, setLoading] = useState(true);
      const [showForm, setShowForm] = useState(false);
      const [formData, setFormData] = useState({
        peso_kg: '',
        altura_cm: '',
        circunferencia_cintura_cm: '',
        data_medicao: new Date().toISOString().split('T')[0],
      });
      const [saving, setSaving] = useState(false);
    
      useEffect(() => {
        fetchMetricas();
      }, [alunoId]);
    
      const fetchMetricas = async () => {
        try {
          const res = await fetch('/api/meu-perfil/metricas');
          const data = await res.json();
          if (data.success) {
            setMetricas(data.data.historico.map((m: Metrica) => ({
              ...m,
              data_medicao: new Date(m.data_medicao).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
            })));
          }
        } catch (err) {
          console.error('Erro ao buscar métricas:', err);
        } finally {
          setLoading(false);
        }
      };
    
      const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
          const res = await fetch('/api/meu-perfil/metricas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              peso_kg: formData.peso_kg ? parseFloat(formData.peso_kg) : null,
              altura_cm: formData.altura_cm ? parseInt(formData.altura_cm) : null,
              circunferencia_cintura_cm: formData.circunferencia_cintura_cm ? parseFloat(formData.circunferencia_cintura_cm) : null,
              data_medicao: formData.data_medicao,
            }),
          });
    
          const data = await res.json();
          if (data.success) {
            await fetchMetricas();
            setShowForm(false);
            setFormData({
              peso_kg: '',
              altura_cm: '',
              circunferencia_cintura_cm: '',
              data_medicao: new Date().toISOString().split('T')[0],
            });
          }
        } catch (err) {
          console.error('Erro ao salvar:', err);
        } finally {
          setSaving(false);
        }
      };
    
      if (loading) {
        return <div className="flex justify-center p-8"><span className="loading loading-spinner"></span></div>;
      }
    
      return (
        <div className="space-y-6">
          {/* Gráfico */}
          <div className="card bg-base-100 shadow-xl border-2 border-primary p-4">
            <h3 className="text-lg font-bold text-base-content mb-4 flex items-center gap-2">
              <span>📈</span> Evolução de Peso
            </h3>
            {metricas.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={metricas}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="data_medicao" />
                  <YAxis label={{ value: 'kg', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="peso_kg" name="Peso (kg)" stroke="hsl(var(--p))" strokeWidth={2} dot={{ r: 4 }} />
                  {metricas.some(m => m.circunferencia_cintura_cm) && (
                    <Line type="monotone" dataKey="circunferencia_cintura_cm" name="Cintura (cm)" stroke="hsl(var(--s))" strokeWidth={2} dot={{ r: 4 }} />
                  )}
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center py-8 text-base-content/60">
                <p className="text-4xl mb-2">📊</p>
                <p>Nenhuma medida registrada ainda</p>
                <p className="text-sm">Adicione sua primeira medida abaixo</p>
              </div>
            )}
          </div>
    
          {/* Botão toggle form */}
          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className="btn btn-secondary w-full"
          >
            {showForm ? 'Cancelar' : '+ Adicionar Nova Medida'}
          </button>
    
          {/* Formulário */}
          {showForm && (
            <form onSubmit={handleSubmit} className="card bg-base-100 shadow-xl border-2 border-secondary p-6 space-y-4">
              <h3 className="text-lg font-bold text-base-content">Nova Medida</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="Peso (kg)"
                  name="peso_kg"
                  type="number"
                  step="0.1"
                  value={formData.peso_kg}
                  onChange={(e) => setFormData(prev => ({ ...prev, peso_kg: e.target.value }))}
                  placeholder="70.5"
                />
                
                <FormField
                  label="Altura (cm)"
                  name="altura_cm"
                  type="number"
                  value={formData.altura_cm}
                  onChange={(e) => setFormData(prev => ({ ...prev, altura_cm: e.target.value }))}
                  placeholder="175"
                />
                
                <FormField
                  label="Cintura (cm)"
                  name="circunferencia_cintura_cm"
                  type="number"
                  step="0.1"
                  value={formData.circunferencia_cintura_cm}
                  onChange={(e) => setFormData(prev => ({ ...prev, circunferencia_cintura_cm: e.target.value }))}
                  placeholder="85"
                />
                
                <FormField
                  label="Data"
                  name="data_medicao"
                  type="date"
                  value={formData.data_medicao}
                  onChange={(e) => setFormData(prev => ({ ...prev, data_medicao: e.target.value }))}
                />
              </div>
    
              <button
                type="submit"
                disabled={saving}
                className="btn btn-secondary w-full"
              >
                {saving ? 'Salvando...' : 'Salvar Medida'}
              </button>
            </form>
          )}
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>ls src/components/profile/MedidasTracker.tsx && echo "Component exists"</automated>
  </verify>
  <done>Componente MedidasTracker com gráfico e formulário funcionando</done>
</task>

<task type="auto">
  <name>Tarefa 4: Criar componente StatusHistory.tsx</name>
  <files>src/components/profile/StatusHistory.tsx</files>
  <action>
    Criar `src/components/profile/StatusHistory.tsx`:
    
    ```tsx
    'use client';
    
    import { useState, useEffect } from 'react';
    
    interface StatusChange {
      id: number;
      status_anterior: string | null;
      status_novo: string;
      responsavel: string | null;
      criado_em: string;
    }
    
    const STATUS_LABELS: Record<string, string> = {
      'PENDENTE': 'Pendente',
      'ATIVO': 'Ativo',
      'PAUSADO': 'Pausado',
      'INATIVO': 'Inativo',
      'COMPLETO': 'Completo',
    };
    
    const STATUS_ICONS: Record<string, string> = {
      'PENDENTE': '⏳',
      'ATIVO': '✅',
      'PAUSADO': '⏸️',
      'INATIVO': '❌',
      'COMPLETO': '🎉',
    };
    
    interface Props {
      alunoId: number;
    }
    
    export function StatusHistory({ alunoId }: Props) {
      const [historico, setHistorico] = useState<StatusChange[]>([]);
      const [loading, setLoading] = useState(true);
    
      useEffect(() => {
        const fetchHistorico = async () => {
          try {
            const res = await fetch('/api/meu-perfil/historico-status');
            const data = await res.json();
            if (data.success) {
              setHistorico(data.data.historico);
            }
          } catch (err) {
            console.error('Erro ao buscar histórico:', err);
          } finally {
            setLoading(false);
          }
        };
    
        fetchHistorico();
      }, [alunoId]);
    
      if (loading) {
        return <div className="flex justify-center p-8"><span className="loading loading-spinner"></span></div>;
      }
    
      if (historico.length === 0) {
        return (
          <div className="text-center py-8 text-base-content/60">
            <p className="text-4xl mb-2">📜</p>
            <p>Nenhum histórico de status disponível</p>
          </div>
        );
      }
    
      return (
        <div className="space-y-4">
          {historico.map((change, index) => (
            <div key={change.id} className="flex gap-4">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-content flex items-center justify-center text-sm font-bold">
                  {STATUS_ICONS[change.status_novo] || '📍'}
                </div>
                {index < historico.length - 1 && (
                  <div className="w-0.5 flex-1 bg-base-300 my-2"></div>
                )}
              </div>
    
              {/* Content */}
              <div className="flex-1 pb-4">
                <div className="card bg-base-100 shadow p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      {change.status_anterior ? (
                        <p className="text-sm text-base-content/70">
                          <span className="font-semibold">{STATUS_LABELS[change.status_anterior] || change.status_anterior}</span>
                          {' → '}
                          <span className="font-bold text-primary">{STATUS_LABELS[change.status_novo] || change.status_novo}</span>
                        </p>
                      ) : (
                        <p className="text-sm font-bold text-primary">
                          Status inicial: {STATUS_LABELS[change.status_novo] || change.status_novo}
                        </p>
                      )}
                    </div>
                    <span className="text-xs text-base-content/60">
                      {new Date(change.criado_em).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  {change.responsavel && (
                    <p className="text-xs text-base-content/60 mt-2">
                      Por: {change.responsavel}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>ls src/components/profile/StatusHistory.tsx && echo "Component exists"</automated>
  </verify>
  <done>Componente StatusHistory com timeline vertical funcionando</done>
</task>

<task type="auto">
  <name>Tarefa 5: Integrar todos componentes na página meu-perfil</name>
  <files>src/app/dashboard/meu-perfil/page.tsx</files>
  <action>
    Atualizar `src/app/dashboard/meu-perfil/page.tsx` para incluir todas as novas seções:
    
    ```tsx
    'use client';
    
    import { useEffect, useState } from 'react';
    import { useRouter } from 'next/navigation';
    import { FormField } from '@/components/FormField';
    import { ProfileAvatar } from '@/components/profile/ProfileAvatar';
    import { ObjetivosForm } from '@/components/profile/ObjetivosForm';
    import { MedidasTracker } from '@/components/profile/MedidasTracker';
    import { StatusHistory } from '@/components/profile/StatusHistory';
    import { BadgesDisplay } from '@/components/dashboard/BadgesDisplay';
    import { MetasProgress } from '@/components/dashboard/MetasProgress';
    import { StreakCounter } from '@/components/dashboard/StreakCounter';
    
    // ... (interfaces e estados existentes)
    
    // Adicionar novos estados
    const [objetivos, setObjetivos] = useState<any>(null);
    const [showObjetivosForm, setShowObjetivosForm] = useState(false);
    
    // ... (fetchProfile existente)
    
    // Adicionar fetch de objetivos
    useEffect(() => {
      const fetchObjetivos = async () => {
        try {
          const res = await fetch('/api/meu-perfil/objetivos');
          const data = await res.json();
          if (data.success) {
            setObjetivos(data.data.objetivos);
          }
        } catch (err) {
          console.error('Erro ao buscar objetivos:', err);
        }
      };
      fetchObjetivos();
    }, []);
    
    // ... (resto do código existente)
    
    // No return, adicionar novas seções ANTES dos dados pessoais:
    return (
      <div className="min-h-screen bg-base-100 py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-8 my-8">
          
          {/* Header com Avatar e Info */}
          <div className="card bg-base-100 shadow-xl border-2 border-primary p-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <ProfileAvatar
                initialUrl={profile?.foto_url}
                alunoId={profile?.id || 0}
                onUploadSuccess={(url) => setProfile(prev => prev ? { ...prev, foto_url: url } : null)}
              />
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-3xl font-black text-base-content">{profile?.nome_completo}</h1>
                <p className="text-base-content/60">@{profile?.username}</p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-2">
                  <span className="badge badge-primary">{profile?.role === 'student' ? 'Aluno' : profile?.role}</span>
                  <span className={`badge ${profile?.status === 'ATIVO' ? 'badge-success' : 'badge-warning'}`}>
                    {profile?.status}
                  </span>
                </div>
                {profile && <StreakCounter alunoId={profile.id} />}
              </div>
            </div>
          </div>
    
          {/* Badges */}
          {profile && (
            <div className="card bg-base-100 shadow-xl border-2 border-primary p-6">
              <h2 className="text-xl font-bold text-base-content mb-4 flex items-center gap-2">
                <span>🏆</span> Conquistas e Badges
              </h2>
              <BadgesDisplay alunoId={profile.id} />
            </div>
          )}
    
          {/* Metas */}
          {profile && (
            <div className="card bg-base-100 shadow-xl border-2 border-primary p-6">
              <h2 className="text-xl font-bold text-base-content mb-4 flex items-center gap-2">
                <span>🎯</span> Metas Ativas
              </h2>
              <MetasProgress alunoId={profile.id} />
            </div>
          )}
    
          {/* Medidas Tracker */}
          {profile && (
            <div className="card bg-base-100 shadow-xl border-2 border-primary p-6">
              <h2 className="text-xl font-bold text-base-content mb-4 flex items-center gap-2">
                <span>📈</span> Medidas Corporais
              </h2>
              <MedidasTracker alunoId={profile.id} />
            </div>
          )}
    
          {/* Objetivos */}
          <div className="card bg-base-100 shadow-xl border-2 border-primary p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-base-content flex items-center gap-2">
                <span>🎯</span> Objetivos Fitness
              </h2>
              <button
                type="button"
                onClick={() => setShowObjetivosForm(!showObjetivosForm)}
                className="btn btn-sm btn-secondary"
              >
                {showObjetivosForm ? 'Cancelar' : 'Editar'}
              </button>
            </div>
            {showObjetivosForm ? (
              <ObjetivosForm
                initialObjetivo={objetivos?.objetivo_principal}
                initialSecundarios={objetivos?.objetivos_secundarios}
                onSave={() => {
                  setShowObjetivosForm(false);
                  fetchObjetivos();
                }}
              />
            ) : objetivos ? (
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-base-content/60">Objetivo Principal</p>
                  <p className="text-lg font-bold text-primary capitalize">
                    {objetivos.objetivo_principal}
                  </p>
                </div>
                {objetivos.objetivos_secundarios?.length > 0 && (
                  <div>
                    <p className="text-sm text-base-content/60">Objetivos Secundários</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {objetivos.objetivos_secundarios.map((sec: string) => (
                        <span key={sec} className="badge badge-secondary">
                          {sec.replace(/_/g, ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-base-content/60">Nenhum objetivo definido. Clique em "Editar" para adicionar.</p>
            )}
          </div>
    
          {/* Dados Pessoais (formulário existente) */}
          <div className="card bg-base-100 shadow-xl border-2 border-primary p-6">
            <h2 className="text-xl font-bold text-base-content mb-4 flex items-center gap-2">
              <span>📋</span> Dados Pessoais
            </h2>
            {/* ... formulário existente ...}
          </div>
    
          {/* Contato de Emergência (formulário existente) */}
          <div className="card bg-base-100 shadow-xl border-2 border-primary p-6">
            <h2 className="text-xl font-bold text-base-content mb-4 flex items-center gap-2">
              <span>🏥</span> Contato de Emergência
            </h2>
            {/* ... formulário existente ...}
          </div>
    
          {/* Histórico de Status */}
          {profile && (
            <div className="card bg-base-100 shadow-xl border-2 border-primary p-6">
              <h2 className="text-xl font-bold text-base-content mb-4 flex items-center gap-2">
                <span>📜</span> Histórico de Status
              </h2>
              <StatusHistory alunoId={profile.id} />
            </div>
          )}
    
        </div>
      </div>
    );
    ```
  </action>
  <verify>
    <automated>npm run build --silent 2>&1 | grep -E \"(Error|error)\" | head -5</automated>
  </verify>
  <done>Página meu-perfil integrada com todas as novas seções</done>
</task>

</tasks>

<verification>
- Build Next.js executa sem erros
- APIs criadas: /api/meu-perfil/objetivos, /api/meu-perfil/historico-status
- Componentes criados: MedidasTracker, StatusHistory
- Página meu-perfil integrada com todas as seções
- Recharts importado e funcionando
- Layout responsivo (mobile/desktop)
- npm run build passa sem erros
</verification>

<success_criteria>
- Aluno vê gráfico de evolução de peso com Recharts
- Aluno pode adicionar nova medida corporal
- Histórico de status exibido como timeline vertical
- Objetivos fitness exibidos com opção de editar
- Badges e metas integradas na página
- Streak counter visível no header
- Layout responsivo (test mobile 375px, desktop 1024px+)
- npm run build passa sem erros
</success_criteria>

<output>
Após conclusão, criar:
- `comandos/fases/05-perfil-aluno/05-02-SUMARIO.md`
- Atualizar `comandos/ROTEIRO.md` com Phase 05 completa
- Atualizar `comandos/REQUISITOS.md` com requisitos PERFIL-01 a PERFIL-08
</output>

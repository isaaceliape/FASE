---
type: execute
title: 05 01 Plano
fase: 05-perfil-aluno
plan: 1
wave: 1
autonomous: true
depends_on: []
must_haves:
  truths:
    - Aluno pode upload de foto de perfil (avatar)
    - Aluno pode definir e atualizar objetivos fitness
    - 'Aluno pode registrar e acompanhar medidas corporais (peso, altura)'
    - Perfil exibe badges e conquistas do aluno
    - Perfil exibe metas ativas com progresso
    - Perfil exibe histórico de status do aluno
  artifacts:
    - path: src/app/dashboard/meu-perfil/page.tsx
      contains: >-
        ProfileAvatar, ObjetivosForm, MedidasTracker, BadgesDisplay,
        MetasProgress
      provides: Página principal de perfil renovada
    - path: src/app/api/meu-perfil/route.ts
      exports:
        - GET
        - PUT
      provides: API GET/PUT para dados do perfil
    - path: src/app/api/meu-perfil/avatar/route.ts
      exports:
        - POST
      provides: API POST para upload de avatar
    - path: src/app/api/meu-perfil/metricas/route.ts
      exports:
        - GET
        - POST
      provides: API GET/POST para métricas corporais
    - path: src/components/profile/ProfileAvatar.tsx
      exports:
        - ProfileAvatar
      provides: Componente de upload e exibição de avatar
    - path: src/components/profile/ObjetivosForm.tsx
      exports:
        - ObjetivosForm
      provides: Formulário de objetivos fitness
    - path: src/components/profile/MedidasTracker.tsx
      exports:
        - MedidasTracker
      provides: Tracker de medidas corporais com histórico
  key_links:
    - to: src/components/profile/ProfileAvatar.tsx
      via: import
      from: src/app/dashboard/meu-perfil/page.tsx
      pattern: import.*ProfileAvatar
    - to: src/lib/db-async.ts
      via: import
      from: src/app/api/meu-perfil/route.ts
      pattern: import.*updateAluno.*getAlunoByUserId
requisitos:
  - PERFIL-01
  - PERFIL-02
  - PERFIL-03
  - PERFIL-04
files_modified:
  - src/app/dashboard/meu-perfil/page.tsx
  - src/app/api/meu-perfil/route.ts
  - src/lib/db-async.ts
  - src/lib/types.ts
  - src/components/profile/ProfileAvatar.tsx
  - src/components/profile/ObjetivosForm.tsx
---

<objective>
Expandir página "/meu-perfil" com funcionalidades completas de gerenciamento de perfil: foto de avatar, objetivos fitness, medidas corporais, badges, metas ativas e histórico de status.

Purpose: Oferecer aos alunos uma experiência completa de acompanhamento de progresso e personalização do perfil
Output: Página de perfil renovada com 6 novas seções + 3 novas APIs
</objective>

<context>
@src/app/dashboard/meu-perfil/page.tsx
@src/app/api/meu-perfil/route.ts
@src/lib/db-async.ts
@src/lib/types.ts
@src/components/dashboard/BadgesDisplay.tsx
@src/components/dashboard/MetasProgress.tsx
@src/components/dashboard/StreakCounter.tsx
@scripts/init-postgres-schema.sql

## Estado Atual do Perfil
- Dados Pessoais: nome, email, telefone, data_nascimento, sexo
- Contato de Emergência: nome, telefone
- Informações da Conta (read-only): username, role, status

## Padrões do Projeto
- API Routes: `src/app/api/{recurso}/route.ts` com validação de auth
- Pages: Client Components com 'use client' para interatividade
- Upload de arquivos: FormData + Blob storage (ver export.ts para pattern)
- Componentes: `card bg-base-100 shadow-xl`, `btn btn-primary`, DaisyUI
- Tipos: Exportados de `src/lib/types.ts`
- DB: Funções em `src/lib/db-async.ts`

## Schema Existente
- `alunos`: id, usuario_id, nome_completo, email, telefone, data_nascimento, sexo, status, contato_emergencia_*
- `form_submissions`: objetivo, genero_objetivo, peso_kg, altura_cm (dados da anamnese)
- `sessoes_exercicios`: peso_kg (histórico de pesos por exercício)
- `metas`: id, aluno_id, tipo, valor_alvo, valor_atual, data_limite, concluida
- `badges`: id, aluno_id, tipo, nome, descricao, desbloqueado_em
- `status_aluno_history`: id, aluno_id, status_anterior, status_novo, criado_em

## Novas Tabelas Necessárias
- `aluno_objetivos`: objetivo_principal, objetivos_secundarios[], data_definicao
- `aluno_metricas`: peso_kg, altura_cm, circunferencias (JSON), data_medicao
- `aluno_foto_perfil`: url, storage_key, uploaded_at
</context>

<tasks>

<task type="auto">
  <name>Tarefa 1: Criar schema de migração para novas tabelas</name>
  <files>scripts/migrations/05-perfil-aluno.sql</files>
  <action>
    Criar `scripts/migrations/05-perfil-aluno.sql` com:
    
    1. Tabela `aluno_objetivos`:
    ```sql
    CREATE TABLE aluno_objetivos (
      id SERIAL PRIMARY KEY,
      aluno_id INTEGER NOT NULL UNIQUE,
      objetivo_principal VARCHAR(50) NOT NULL,
      objetivos_secundarios JSONB DEFAULT '[]',
      data_definicao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE
    );
    CREATE INDEX idx_aluno_objetivos_aluno_id ON aluno_objetivos(aluno_id);
    ```
    
    2. Tabela `aluno_metricas`:
    ```sql
    CREATE TABLE aluno_metricas (
      id SERIAL PRIMARY KEY,
      aluno_id INTEGER NOT NULL,
      peso_kg DECIMAL(5,2),
      altura_cm INTEGER,
      circunferencia_cintura_cm DECIMAL(5,2),
      circunferencia_braco_cm DECIMAL(5,2),
      circunferencia_coixa_cm DECIMAL(5,2),
      data_medicao DATE NOT NULL DEFAULT CURRENT_DATE,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE
    );
    CREATE INDEX idx_aluno_metricas_aluno_id ON aluno_metricas(aluno_id);
    CREATE INDEX idx_aluno_metricas_data ON aluno_metricas(data_medicao);
    ```
    
    3. Tabela `aluno_fotos`:
    ```sql
    CREATE TABLE aluno_fotos (
      id SERIAL PRIMARY KEY,
      aluno_id INTEGER NOT NULL UNIQUE,
      url TEXT NOT NULL,
      storage_key TEXT NOT NULL,
      uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE
    );
    CREATE INDEX idx_aluno_fotos_aluno_id ON aluno_fotos(aluno_id);
    ```
    
    4. Adicionar colunas em `alunos` (se necessário):
    ```sql
    ALTER TABLE alunos ADD COLUMN IF NOT EXISTS altura_cm INTEGER;
    ALTER TABLE alunos ADD COLUMN IF NOT EXISTS objetivo VARCHAR(100);
    ```
  </action>
  <verify>
    <automated>ls scripts/migrations/05-perfil-aluno.sql && echo "Migration file exists"</automated>
  </verify>
  <done>Migration SQL criado com todas as tabelas e índices necessários</done>
</task>

<task type="auto">
  <name>Tarefa 2: Atualizar types.ts com novos tipos</name>
  <files>src/lib/types.ts</files>
  <action>
    Adicionar em `src/lib/types.ts`:
    
    ```typescript
    // PERFIL-01: Objetivos Fitness
    export type ObjetivoPrincipal = 
      | 'emagrecimento'
      | 'hipertrofia'
      | 'forca'
      | 'resistencia'
      | 'saude'
      | 'flexibilidade';
    
    export type ObjetivoSecundario =
      | 'ganhar_massa_muscular'
      | 'perder_gordura'
      | 'melhorar_condicionamento'
      | 'aumentar_flexibilidade'
      | 'reduzir_estresse'
      | 'melhorar_postura';
    
    export interface AlunoObjetivos {
      id: number;
      aluno_id: number;
      objetivo_principal: ObjetivoPrincipal;
      objetivos_secundarios: ObjetivoSecundario[];
      data_definicao: string;
      updated_at: string;
    }
    
    // PERFIL-02: Medidas Corporais
    export interface AlunoMetricas {
      id: number;
      aluno_id: number;
      peso_kg: number | null;
      altura_cm: number | null;
      circunferencia_cintura_cm: number | null;
      circunferencia_braco_cm: number | null;
      circunferencia_coixa_cm: number | null;
      data_medicao: string;
      created_at: string;
    }
    
    // PERFIL-03: Foto de Perfil
    export interface AlunoFoto {
      id: number;
      aluno_id: number;
      url: string;
      storage_key: string;
      uploaded_at: string;
    }
    
    // Atualizar ProfileData existente
    export interface ProfileData extends AlunoObjetivos, AlunoMetricas {
      id: number;
      nome_completo: string;
      email: string | null;
      telefone: string;
      data_nascimento: string;
      sexo: string;
      status: string;
      contato_emergencia_nome: string;
      contato_emergencia_telefone: string;
      username: string;
      role: string;
      foto_url?: string | null;
    }
    ```
  </action>
  <verify>
    <automated>grep -l "AlunoObjetivos\|AlunoMetricas\|AlunoFoto" src/lib/types.ts && echo "Types added"</automated>
  </verify>
  <done>Tipos TypeScript adicionados para objetivos, métricas e foto de perfil</done>
</task>

<task type="auto">
  <name>Tarefa 3: Adicionar funções DB para novas tabelas</name>
  <files>src/lib/db-async.ts</files>
  <action>
    Adicionar em `src/lib/db-async.ts`:
    
    ```typescript
    // PERFIL-01: Objetivos
    export async function getAlunoObjetivos(alunoId: number): Promise<AlunoObjetivos | null> {
      const db = await getDb();
      const result = await db
        .selectFrom('aluno_objetivos')
        .selectAll()
        .where('aluno_id', '=', alunoId)
        .executeTakeFirst();
      return result || null;
    }
    
    export async function upsertAlunoObjetivos(
      alunoId: number,
      data: Partial<AlunoObjetivos>
    ): Promise<void> {
      const db = await getDb();
      await db
        .insertInto('aluno_objetivos')
        .values({ ...data, aluno_id: alunoId })
        .onConflict((oc) => oc.column('aluno_id').doUpdateSet(data))
        .execute();
    }
    
    // PERFIL-02: Métricas
    export async function getAlunoMetricas(alunoId: number, limit = 10): Promise<AlunoMetricas[]> {
      const db = await getDb();
      return db
        .selectFrom('aluno_metricas')
        .selectAll()
        .where('aluno_id', '=', alunoId)
        .orderBy('data_medicao', 'desc')
        .limit(limit)
        .execute();
    }
    
    export async function getUltimaMetrica(alunoId: number): Promise<AlunoMetricas | null> {
      const db = await getDb();
      const result = await db
        .selectFrom('aluno_metricas')
        .selectAll()
        .where('aluno_id', '=', alunoId)
        .orderBy('data_medicao', 'desc')
        .limit(1)
        .executeTakeFirst();
      return result || null;
    }
    
    export async function createAlunoMetrica(
      alunoId: number,
      data: Partial<AlunoMetricas>
    ): Promise<void> {
      const db = await getDb();
      await db
        .insertInto('aluno_metricas')
        .values({ ...data, aluno_id: alunoId })
        .execute();
    }
    
    // PERFIL-03: Foto de Perfil
    export async function getAlunoFoto(alunoId: number): Promise<AlunoFoto | null> {
      const db = await getDb();
      const result = await db
        .selectFrom('aluno_fotos')
        .selectAll()
        .where('aluno_id', '=', alunoId)
        .executeTakeFirst();
      return result || null;
    }
    
    export async function updateAlunoFoto(
      alunoId: number,
      url: string,
      storageKey: string
    ): Promise<void> {
      const db = await getDb();
      await db
        .insertInto('aluno_fotos')
        .values({ aluno_id: alunoId, url, storage_key: storageKey })
        .onConflict((oc) => oc.column('aluno_id').doUpdateSet({ url, storage_key: storageKey }))
        .execute();
    }
    
    // PERFIL-04: Histórico de Status (já existe, só expor)
    export async function getStatusHistory(alunoId: number): Promise<StatusAlunoHistory[]> {
      const db = await getDb();
      return db
        .selectFrom('status_aluno_history')
        .selectAll()
        .where('aluno_id', '=', alunoId)
        .orderBy('criado_em', 'desc')
        .limit(20)
        .execute();
    }
    ```
  </action>
  <verify>
    <automated>grep -c "getAlunoObjetivos\|getAlunoMetricas\|getAlunoFoto\|getStatusHistory" src/lib/db-async.ts</automated>
  </verify>
  <done>Funções de banco de dados criadas para todas as novas entidades</done>
</task>

<task type="auto">
  <name>Tarefa 4: Criar API de upload de avatar</name>
  <files>src/app/api/meu-perfil/avatar/route.ts</files>
  <action>
    Criar `src/app/api/meu-perfil/avatar/route.ts`:
    
    ```typescript
    import { NextRequest, NextResponse } from 'next/server';
    import { getCurrentUser, isStudentUser } from '@/lib/auth';
    import { getAlunoByUserId, updateAlunoFoto } from '@/lib/db-async';
    import { writeFile, mkdir } from 'fs/promises';
    import { join } from 'path';
    import { randomUUID } from 'crypto';
    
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
    
        const formData = await request.formData();
        const file = formData.get('avatar') as File;
    
        if (!file) {
          return NextResponse.json(
            { success: false, error: 'Nenhum arquivo enviado' },
            { status: 400 }
          );
        }
    
        // Validar tipo de arquivo
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
          return NextResponse.json(
            { success: false, error: 'Formato inválido. Use JPG, PNG ou WebP' },
            { status: 400 }
          );
        }
    
        // Validar tamanho (max 5MB)
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
          return NextResponse.json(
            { success: false, error: 'Arquivo muito grande. Máximo 5MB' },
            { status: 400 }
          );
        }
    
        // Salvar arquivo localmente (em produção: upload para S3/blob storage)
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const filename = `${randomUUID()}-${file.name}`;
        const uploadDir = join(process.cwd(), 'public', 'uploads', 'avatars');
        await mkdir(uploadDir, { recursive: true });
        const path = join(uploadDir, filename);
        await writeFile(path, buffer);
    
        // URL pública do avatar
        const url = `/uploads/avatars/${filename}`;
    
        // Salvar no banco
        await updateAlunoFoto(aluno.id, url, filename);
    
        return NextResponse.json({
          success: true,
          data: { url },
        });
      } catch (error) {
        console.error('Erro ao upload avatar:', error);
        return NextResponse.json(
          { success: false, error: 'Erro ao fazer upload' },
          { status: 500 }
        );
      }
    }
    
    export async function DELETE(request: NextRequest) {
      // Implementar remoção de avatar se necessário
    }
    ```
  </action>
  <verify>
    <automated>ls src/app/api/meu-perfil/avatar/route.ts && echo "API route exists"</automated>
  </verify>
  <done>API de upload de avatar funcionando com validações</done>
</task>

<task type="auto">
  <name>Tarefa 5: Criar API de métricas corporais</name>
  <files>src/app/api/meu-perfil/metricas/route.ts</files>
  <action>
    Criar `src/app/api/meu-perfil/metricas/route.ts`:
    
    ```typescript
    import { NextRequest, NextResponse } from 'next/server';
    import { getCurrentUser, isStudentUser } from '@/lib/auth';
    import { getAlunoByUserId, getAlunoMetricas, createAlunoMetrica, getUltimaMetrica } from '@/lib/db-async';
    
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
    
        const metricas = await getAlunoMetricas(aluno.id);
        const ultima = await getUltimaMetrica(aluno.id);
    
        return NextResponse.json({
          success: true,
          data: {
            historico: metricas,
            ultima: ultima,
          },
        });
      } catch (error) {
        console.error('Erro ao buscar métricas:', error);
        return NextResponse.json(
          { success: false, error: 'Erro ao buscar métricas' },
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
        const { peso_kg, altura_cm, circunferencia_cintura_cm, circunferencia_braco_cm, circunferencia_coixa_cm, data_medicao } = body;
    
        // Validar pelo menos um campo
        if (!peso_kg && !altura_cm && !circunferencia_cintura_cm && !circunferencia_braco_cm && !circunferencia_coixa_cm) {
          return NextResponse.json(
            { success: false, error: 'Informe pelo menos uma medida' },
            { status: 400 }
          );
        }
    
        await createAlunoMetrica(aluno.id, {
          peso_kg: peso_kg ? parseFloat(peso_kg) : null,
          altura_cm: altura_cm ? parseInt(altura_cm) : null,
          circunferencia_cintura_cm: circunferencia_cintura_cm ? parseFloat(circunferencia_cintura_cm) : null,
          circunferencia_braco_cm: circunferencia_braco_cm ? parseFloat(circunferencia_braco_cm) : null,
          circunferencia_coixa_cm: circunferencia_coixa_cm ? parseFloat(circunferencia_coixa_cm) : null,
          data_medicao: data_medicao || new Date().toISOString().split('T')[0],
        });
    
        return NextResponse.json({ success: true });
      } catch (error) {
        console.error('Erro ao salvar métricas:', error);
        return NextResponse.json(
          { success: false, error: 'Erro ao salvar métricas' },
          { status: 500 }
        );
      }
    }
    ```
  </action>
  <verify>
    <automated>ls src/app/api/meu-perfil/metricas/route.ts && echo "API route exists"</automated>
  </verify>
  <done>API de métricas funcionando (GET histórico, POST nova medida)</done>
</task>

<task type="auto">
  <name>Tarefa 6: Criar componente ProfileAvatar.tsx</name>
  <files>src/components/profile/ProfileAvatar.tsx</files>
  <action>
    Criar `src/components/profile/ProfileAvatar.tsx`:
    
    ```tsx
    'use client';
    
    import { useState, useRef } from 'react';
    import Image from 'next/image';
    
    interface Props {
      initialUrl?: string | null;
      alunoId: number;
      onUploadSuccess?: (url: string) => void;
    }
    
    export function ProfileAvatar({ initialUrl, alunoId, onUploadSuccess }: Props) {
      const [preview, setPreview] = useState(initialUrl || null);
      const [uploading, setUploading] = useState(false);
      const [error, setError] = useState('');
      const fileInputRef = useRef<HTMLInputElement>(null);
    
      const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
    
        // Validar tipo
        if (!file.type.startsWith('image/')) {
          setError('Selecione um arquivo de imagem válido');
          return;
        }
    
        // Validar tamanho (5MB)
        if (file.size > 5 * 1024 * 1024) {
          setError('Arquivo muito grande. Máximo 5MB');
          return;
        }
    
        setError('');
        setUploading(true);
    
        try {
          const formData = new FormData();
          formData.append('avatar', file);
    
          const res = await fetch('/api/meu-perfil/avatar', {
            method: 'POST',
            body: formData,
          });
    
          const data = await res.json();
    
          if (!data.success) {
            throw new Error(data.error || 'Erro ao upload');
          }
    
          setPreview(data.data.url);
          onUploadSuccess?.(data.data.url);
        } catch (err) {
          console.error('Upload error:', err);
          setError(err instanceof Error ? err.message : 'Erro ao fazer upload');
        } finally {
          setUploading(false);
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
        }
      };
    
      return (
        <div className="flex flex-col items-center gap-4">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary shadow-xl bg-base-200">
              {preview ? (
                <Image
                  src={preview}
                  alt="Foto de perfil"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl">
                  👤
                </div>
              )}
            </div>
    
            {/* Overlay com botão de upload */}
            <button
              type="button"
              className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              <span className="text-white text-2xl">
                {uploading ? '⏳' : '📷'}
              </span>
            </button>
          </div>
    
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileSelect}
            className="hidden"
          />
    
          <div className="text-center">
            <p className="text-sm font-semibold text-base-content">
              {uploading ? 'Enviando...' : 'Clique para alterar foto'}
            </p>
            <p className="text-xs text-base-content/60">
              JPG, PNG ou WebP (máx. 5MB)
            </p>
          </div>
    
          {error && (
            <div className="alert alert-error alert-sm">
              <span>{error}</span>
            </div>
          )}
        </div>
      );
    }
    ```
  </action>
  <verify>
    <automated>ls src/components/profile/ProfileAvatar.tsx && echo "Component exists"</automated>
  </verify>
  <done>Componente de avatar com upload e preview funcionando</done>
</task>

<task type="auto">
  <name>Tarefa 7: Criar componente ObjetivosForm.tsx</name>
  <files>src/components/profile/ObjetivosForm.tsx</files>
  <action>
    Criar `src/components/profile/ObjetivosForm.tsx`:
    
    ```tsx
    'use client';
    
    import { useState, useEffect } from 'react';
    import { FormField } from '@/components/FormField';
    
    type ObjetivoPrincipal = 'emagrecimento' | 'hipertrofia' | 'forca' | 'resistencia' | 'saude' | 'flexibilidade';
    type ObjetivoSecundario = 'ganhar_massa_muscular' | 'perder_gordura' | 'melhorar_condicionamento' | 'aumentar_flexibilidade' | 'reduzir_estresse' | 'melhorar_postura';
    
    interface Props {
      initialObjetivo?: ObjetivoPrincipal | null;
      initialSecundarios?: ObjetivoSecundario[];
      onSave?: () => void;
    }
    
    const OBJETIVOS_PRINCIPAIS: { value: ObjetivoPrincipal; label: string; icon: string }[] = [
      { value: 'emagrecimento', label: 'Emagrecimento', icon: '🔥' },
      { value: 'hipertrofia', label: 'Hipertrofia', icon: '💪' },
      { value: 'forca', label: 'Força', icon: '🏋️' },
      { value: 'resistencia', label: 'Resistência', icon: '🏃' },
      { value: 'saude', label: 'Saúde', icon: '❤️' },
      { value: 'flexibilidade', label: 'Flexibilidade', icon: '🧘' },
    ];
    
    const OBJETIVOS_SECUNDARIOS: { value: ObjetivoSecundario; label: string }[] = [
      { value: 'ganhar_massa_muscular', label: 'Ganhar massa muscular' },
      { value: 'perder_gordura', label: 'Perder gordura' },
      { value: 'melhorar_condicionamento', label: 'Melhorar condicionamento' },
      { value: 'aumentar_flexibilidade', label: 'Aumentar flexibilidade' },
      { value: 'reduzir_estresse', label: 'Reduzir estresse' },
      { value: 'melhorar_postura', label: 'Melhorar postura' },
    ];
    
    export function ObjetivosForm({ initialObjetivo, initialSecundarios, onSave }: Props) {
      const [objetivoPrincipal, setObjetivoPrincipal] = useState<ObjetivoPrincipal | ''>(
        initialObjetivo || ''
      );
      const [objetivosSecundarios, setObjetivosSecundarios] = useState<ObjetivoSecundario[]>(
        initialSecundarios || []
      );
      const [saving, setSaving] = useState(false);
      const [success, setSuccess] = useState('');
    
      const handleSecundarioToggle = (secundario: ObjetivoSecundario) => {
        setObjetivosSecundarios(prev =>
          prev.includes(secundario)
            ? prev.filter(s => s !== secundario)
            : [...prev, secundario]
        );
      };
    
      const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!objetivoPrincipal) return;
    
        setSaving(true);
        try {
          const res = await fetch('/api/meu-perfil/objetivos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              objetivo_principal: objetivoPrincipal,
              objetivos_secundarios: objetivosSecundarios,
            }),
          });
    
          const data = await res.json();
          if (!data.success) throw new Error(data.error);
    
          setSuccess('Objetivos atualizados!');
          setTimeout(() => setSuccess(''), 3000);
          onSave?.();
        } catch (err) {
          console.error('Erro ao salvar objetivos:', err);
        } finally {
          setSaving(false);
        }
      };
    
      return (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-base-content mb-4">Objetivo Principal</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {OBJETIVOS_PRINCIPAIS.map(obj => (
                <button
                  key={obj.value}
                  type="button"
                  onClick={() => setObjetivoPrincipal(obj.value)}
                  className={`p-4 rounded-lg border-2 transition-all flex flex-col items-center gap-2
                    ${objetivoPrincipal === obj.value
                      ? 'border-primary bg-primary/10'
                      : 'border-base-300 hover:border-primary/50'}`}
                >
                  <span className="text-3xl">{obj.icon}</span>
                  <span className="text-sm font-semibold text-center">{obj.label}</span>
                </button>
              ))}
            </div>
          </div>
    
          <div>
            <h3 className="text-lg font-bold text-base-content mb-4">Objetivos Secundários (opcional)</h3>
            <div className="space-y-2">
              {OBJETIVOS_SECUNDARIOS.map(obj => (
                <label key={obj.value} className="flex items-center gap-3 cursor-pointer p-2 rounded hover:bg-base-200">
                  <input
                    type="checkbox"
                    checked={objetivosSecundarios.includes(obj.value)}
                    onChange={() => handleSecundarioToggle(obj.value)}
                    className="checkbox checkbox-sm checkbox-primary"
                  />
                  <span className="text-base-content">{obj.label}</span>
                </label>
              ))}
            </div>
          </div>
    
          {success && (
            <div className="alert alert-success alert-sm">
              <span>{success}</span>
            </div>
          )}
    
          <button
            type="submit"
            disabled={saving || !objetivoPrincipal}
            className="btn btn-primary w-full"
          >
            {saving ? 'Salvando...' : 'Salvar Objetivos'}
          </button>
        </form>
      );
    }
    ```
  </action>
  <verify>
    <automated>ls src/components/profile/ObjetivosForm.tsx && echo "Component exists"</automated>
  </verify>
  <done>Componente de objetivos com seleção visual funcionando</done>
</task>

</tasks>

<verification>
- Build Next.js executa sem erros
- Migration SQL criado em scripts/migrations/
- Tipos adicionados em src/lib/types.ts
- Funções DB adicionadas em src/lib/db-async.ts
- APIs criadas: /api/meu-perfil/avatar, /api/meu-perfil/metricas
- Componentes criados: ProfileAvatar, ObjetivosForm
- npm run build passa sem erros
</verification>

<success_criteria>
- Aluno pode fazer upload de foto de perfil (avatar)
- Foto é exibida no perfil com preview
- Aluno pode selecionar objetivo principal e secundários
- Objetivos são salvos no banco de dados
- APIs retornam dados corretos para aluno autenticado
- APIs retornam 401/403 para acessos não autorizados
- Upload valida tipo e tamanho do arquivo
- npm run build passa sem erros
</success_criteria>

<output>
Após conclusão, criar:
- `comandos/fases/05-perfil-aluno/05-01-SUMARIO.md`
- Atualizar `comandos/ROTEIRO.md` com Phase 05
- Atualizar `comandos/REQUISITOS.md` com requisitos PERFIL-*
</output>

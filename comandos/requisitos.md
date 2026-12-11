---
type: note
title: Rastreabilidade de Requisitos - Phase 01
---

# Rastreabilidade de Requisitos - Phase 01

## GA-01: CRUD de Alunos
**Status**: ✅ Concluído (Plano 01)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Criar novo aluno | ✅ | 01 |
| Editar dados do aluno | ✅ | 01 |
| Visualizar lista de alunos | ✅ | 01 |
| Excluir aluno (soft delete) | ✅ | 01 |
| Email é validado e único | ✅ | 01 |

## GA-02: Sistema de Status
**Status**: ✅ Concluído (Plano 01)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Status é exibido visualmente | ✅ | 01 |
| Transições de status registradas | ✅ | 01 (no db) |
| Dashboard mostra contagem | ⏳ Pendente | - |

## GA-03: Filtros e Busca
**Status**: ⏳ Pendente (Plano 07)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Busca textual por nome, email, telefone | ✅ | 01 (parcial) |
| Filtros podem ser combinados | ⏳ Pendente | 07 |
| Filtros são persistidos na URL | ⏳ Pendente | 07 |

## GA-04: Anamnese Completa
**Status**: ✅ Concluído (Plano 02)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Campos de saúde (colesterol, diabetes, hipertensão, etc.) salvos em tabela anamneses | ✅ | 02 |
| Campos de percentual de gordura por gênero | ✅ | 02 |
| API GET /api/anamneses (lista paginada com auth) | ✅ | 02 |
| API GET /api/anamneses/:id (com JOIN form_submissions) | ✅ | 02 |

## GA-05: Consentimento LGPD
**Status**: ✅ Concluído (Plano 02)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Checkbox LGPD obrigatório no formulário público | ✅ | 02 |
| Registro de timestamp, IP e versão da política | ✅ | 02 |
| Tabela consentimentos_lgpd com rastreabilidade legal | ✅ | 02 |
| Formulário bloqueado até aceitar LGPD | ✅ | 02 |

## GA-06: Contato de Emergência
**Status**: ✅ Concluído (Plano 02)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Nome do contato de emergência (obrigatório, min 3 chars) | ✅ | 02 |
| Telefone do contato (obrigatório, min 10 chars) | ✅ | 02 |
| Salvo na tabela anamneses vinculado ao submission_id | ✅ | 02 |

## GA-07: Exportação de Dados
**Status**: ⏳ Pendente (Plano 06)

| Requisito | Status | Plano |
|-----------|--------|-------|
| PDF (legível) | ⏳ Pendente | 06 |
| JSON (portável) | ⏳ Pendente | 06 |

## PT-01: Criar e Editar Treinos
**Status**: ✅ Concluído (Plano 04)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Criar treino com divisão customizável | ✅ | 04 |
| Adicionar/remover dias | ✅ | 04 |
| Adicionar/remover exercícios por dia | ✅ | 04 |
| Definir séries, repetições e descanso | ✅ | 04 |

## PT-02: Biblioteca de Exercícios
**Status**: ✅ Concluído (Plano 03)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Exercícios pré-cadastrados (100+) | ✅ | 03 |
| Personal pode adicionar exercícios | ✅ | 03 |
| Busca e filtro na biblioteca | ✅ | 03 |
| Exercícios podem ter variações | ✅ | 03 |

## PT-03: Atribuir Treino
**Status**: ✅ Concluído (Plano 04)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Atribuir treino a aluno | ✅ | 04 |
| Definir período de vigência | ✅ | 04 |
| Aluno pode ter apenas um treino ativo | ✅ | 04 |

## PT-04: Registrar Sessão
**Status**: ⏳ Pendente (Plano 05)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Registrar sessão | ⏳ Pendente | 05 |
| Histórico de sessões | ⏳ Pendente | 05 |

## PT-05: Histórico de Cargas
**Status**: ⏳ Pendente (Plano 05)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Gráfico de evolução de carga | ⏳ Pendente | 05 |
| Comparação com sessões anteriores | ⏳ Pendente | 05 |
| Alerta de estagnação | ⏳ Pendente | 05 |

---

# PERFIL: Perfil do Aluno

## PERFIL-01: Foto de Perfil / Avatar
**Status**: ⏳ Pendente (Phase 05, Plano 01)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Upload de imagem (JPG, PNG, WebP) | ⏳ Pendente | 05-01 |
| Validação de tamanho (máx 5MB) | ⏳ Pendente | 05-01 |
| Preview com overlay | ⏳ Pendente | 05-01 |
| Armazenamento em blob storage | ⏳ Pendente | 05-01 |

## PERFIL-02: Objetivos Fitness
**Status**: ⏳ Pendente (Phase 05, Plano 01)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Seleção de objetivo principal (6 opções) | ⏳ Pendente | 05-01 |
| Multi-select de objetivos secundários | ⏳ Pendente | 05-01 |
| Salvamento em `aluno_objetivos` | ⏳ Pendente | 05-01 |

## PERFIL-03: Medidas Corporais
**Status**: ⏳ Pendente (Phase 05, Plano 02)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Gráfico de evolução (Recharts) | ⏳ Pendente | 05-02 |
| Peso, altura, circunferências | ⏳ Pendente | 05-02 |
| Formulário de nova medida | ⏳ Pendente | 05-02 |
| Histórico de medidas | ⏳ Pendente | 05-02 |

## PERFIL-04: Badges & Conquistas
**Status**: ✅ Reutiliza componente existente

| Requisito | Status | Plano |
|-----------|--------|-------|
| Grid de badges conquistadas | ✅ Reutiliza | 05-02 |
| Tooltips com descrições | ✅ Reutiliza | 05-02 |

## PERFIL-05: Metas Ativas
**Status**: ✅ Reutiliza componente existente

| Requisito | Status | Plano |
|-----------|--------|-------|
| Lista de metas com progresso | ✅ Reutiliza | 05-02 |
| Inline update | ✅ Reutiliza | 05-02 |

## PERFIL-06: Streak Counter
**Status**: ✅ Reutiliza componente existente

| Requisito | Status | Plano |
|-----------|--------|-------|
| Exibição no header | ✅ Reutiliza | 05-02 |
| Contagem de dias consecutivos | ✅ Reutiliza | 05-02 |

## PERFIL-07: Histórico de Status
**Status**: ⏳ Pendente (Phase 05, Plano 02)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Timeline vertical | ⏳ Pendente | 05-02 |
| Ícones por status | ⏳ Pendente | 05-02 |
| Responsável e timestamp | ⏳ Pendente | 05-02 |

## PERFIL-08: Dados Pessoais
**Status**: ✅ Existente (já implementado)

## PERFIL-09: Contato de Emergência
**Status**: ✅ Existente (já implementado)

## PERFIL-10: Configurações de Notificação
**Status**: ⏳ Pendente (Phase 05, Plano 03)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Toggle email notificações | ⏳ Pendente | 05-03 |
| Toggle email lembrete treino | ⏳ Pendente | 05-03 |
| Toggle email relatório semanal | ⏳ Pendente | 05-03 |
| Toggle WhatsApp lembrete | ⏳ Pendente | 05-03 |

## PERFIL-11: Exportar Meus Dados
**Status**: ⏳ Pendente (Phase 05, Plano 03)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Export JSON | ⏳ Pendente | 05-03 |
| Export PDF/HTML | ⏳ Pendente | 05-03 |
| Dados completos (aluno + métricas + sessões) | ⏳ Pendente | 05-03 |

## PERFIL-12: Segurança
**Status**: ⏳ Pendente (Phase 05, Plano 03)

| Requisito | Status | Plano |
|-----------|--------|-------|
| Change password | ⏳ Pendente | 05-03 |
| Validação senha atual | ⏳ Pendente | 05-03 |
| Validação nova senha (min 8 chars) | ⏳ Pendente | 05-03 |
| Delete account (confirmação) | ⏳ Pendente | 05-03 |

---

**Total de Requisitos**: 56
**Concluídos**: 22 (39%)
**Reutilizam Componentes**: 3 (5%)
**Pendentes**: 31 (56%)

---
**Atualizado em**: 2026-04-04

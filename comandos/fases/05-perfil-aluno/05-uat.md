---
type: note
title: UAT Conversacional - Fase 05 (Perfil do Aluno)
---

# UAT Conversacional - Fase 05 (Perfil do Aluno)

## Sessão
- Fase: 05-perfil-aluno
- Início: 2026-04-09
- Status: em andamento
- Modo: um teste por vez

## Legenda
- PENDENTE: ainda não executado
- APROVADO: comportamento validado
- FALHOU: issue encontrada e precisa correção

## Plano de Testes

| ID | Área | Cenário | Resultado | Evidência |
|---|---|---|---|---|
| T01 | Avatar | Upload válido JPG/PNG/WebP até 5MB atualiza preview e persiste | PENDENTE | - |
| T02 | Avatar | Upload inválido (tipo/tamanho) exibe erro amigável | PENDENTE | - |
| T03 | Objetivos | Salvar objetivo principal + secundários persiste após reload | PENDENTE | - |
| T04 | Métricas | Adicionar medida cria item e atualiza gráfico | PENDENTE | - |
| T05 | Histórico | Timeline de status renderiza com labels e datas | PENDENTE | - |
| T06 | Notificações | Toggle salva preferência e mantém estado após reload | PENDENTE | - |
| T07 | Exportação | Export JSON gera download com dados do aluno | PENDENTE | - |
| T08 | Exportação | Export HTML/PDF gera arquivo baixável | PENDENTE | - |
| T09 | Segurança | Alteração de senha válida retorna sucesso | PENDENTE | - |
| T10 | Segurança | Senha inválida/confirm divergente retorna erro correto | PENDENTE | - |
| T11 | Segurança | Delete account exige confirmação textual e não executa ação destrutiva | PENDENTE | - |
| T12 | Acesso | Sem autenticação ou role inválida retorna 401/403 nas APIs novas | PENDENTE | - |

## Registro Conversacional

### Teste atual
- T01 Avatar: Upload válido JPG/PNG/WebP até 5MB atualiza preview e persiste

### Resultado recebido do usuário
- Aguardando execução do T01

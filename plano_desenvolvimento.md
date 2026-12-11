---
type: note
title: Plano de Desenvolvimento - Barradas Personal Trainer
---

# Plano de Desenvolvimento - Barradas Personal Trainer

## Fase 1: Validação em Produção (Semana 1)
**Objetivo:** Garantir que o deploy está funcionando e todas as mudanças recentes estão operacionais

### Tarefas:
- [ ] **1.1 Verificar Deploy Vercel**
  - Verificar logs de build no dashboard Vercel
  - Confirmar que último commit foi deployado
  - Checar se não há erros de runtime

- [ ] **1.2 Testar Login na Produção**
  - Acessar https://barradas.vercel.app/login
  - Testar login com usuário de teste (`teste` / `teste123`)
  - Verificar redirecionamento correto (dashboard ou admin)
  - Testar login com Google (se configurado)

- [ ] **1.3 Validar Ícones FontAwesome**
  - Verificar se ícones carregam corretamente em produção
  - Checar se não há emojis renderizados (devem ser SVG)
  - Validar acessibilidade (aria-labels)

- [ ] **1.4 Testar Fluxo Dashboard Aluno**
  - Navegar para /dashboard/meu-perfil
  - Verificar se dados do usuário teste aparecem
  - Testar funcionalidades: badges, metas, gráficos
  - Verificar exportação de dados

- [ ] **1.5 Testar Fluxo Admin (se aplicável)**
  - Login como admin
  - Verificar dashboard admin
  - Testar CRUD de alunos

### Critérios de Sucesso:
- ✅ Login funciona em produção
- ✅ Ícones FontAwesome renderizam corretamente
- ✅ Dashboard carrega sem erros de console
- ✅ Todas as funcionalidades testadas operam normalmente

---

## Fase 2: Correção de E2E Tests (Semana 1-2)
**Objetivo:** Alcançar 100% de testes E2E passando

### Tarefas:
- [ ] **2.1 Analisar Falhas Restantes**
  - Rodar `npm run test:e2e` e identificar padrões de falha
  - Categorizar falhas: auth, dados, selectors, validação
  - Documentar quais testes precisam de dados específicos

- [ ] **2.2 Criar Fixtures de Teste**
  - Criar script para popular banco de teste com dados consistentes
  - Dados necessários: admin, alunos, planos, sessões
  - Garantir que testes são determinísticos

- [ ] **2.3 Corrigir Testes de Autenticação**
  - Atualizar todos os beforeEach para novo fluxo NextAuth
  - Verificar tokens e sessões
  - Corrigir redirects esperados

- [ ] **2.4 Corrigir Testes de Formulário**
  - Resolver strict mode violations
  - Usar selectores mais específicos
  - Adicionar waits onde necessário

- [ ] **2.5 Corrigir Testes de API**
  - Ajustar expectativas de status codes
  - Verificar headers de autenticação
  - Mockar chamadas externas se necessário

- [ ] **2.6 Rodar Suite Completa**
  - Executar todos os 172 testes
  - Meta: 95%+ passando
  - Documentar quais falhas são aceitáveis

### Critérios de Sucesso:
- ✅ 95%+ dos testes E2E passando
- ✅ Suite completa roda em < 10 minutos
- ✅ Testes são determinísticos (não flaky)

---

## Fase 3: Documentação (Semana 2)
**Objetivo:** Documentar processos e scripts para facilitar desenvolvimento

### Tarefas:
- [ ] **3.1 Documentar Scripts de Teste**
  - Adicionar seção "Desenvolvimento" no README
  - Documentar `npm run test:user:create`
  - Documentar `npm run test:user:seed`
  - Explicar quando usar cada script

- [ ] **3.2 Documentar E2E Tests**
  - Como rodar testes E2E localmente
  - Como interpretar resultados
  - Como adicionar novos testes E2E
  - Requisitos: Playwright, banco de dados

- [ ] **3.3 Documentar Processo de Deploy**
  - Fluxo de trabalho git (branch, PR, merge)
  - Como verificar deploy na Vercel
  - Rollback procedures
  - Environment variables necessárias

- [ ] **3.4 Criar CHANGELOG**
  - Documentar mudanças recentes (emojis → FontAwesome)
  - Listar breaking changes
  - Adicionar migration guides se necessário

- [ ] **3.5 Atualizar CONTRIBUTING.md (se existir)**
  - Guia de estilo de código
  - Como rodar quality checks antes de commit
  - Processo de code review

### Critérios de Sucesso:
- ✅ README atualizado com informações de desenvolvimento
- ✅ CHANGELOG criado e atualizado
- ✅ Novo desenvolvedor consegue configurar ambiente em < 30 minutos

---

## Fase 4: Limpeza e Manutenção (Semana 2-3)
**Objetivo:** Limpar dados de teste e manter qualidade do código

### Tarefas:
- [ ] **4.1 Limpar Dados de Teste**
  - Decidir: manter ou remover usuário "teste" de produção
  - Se remover: criar script de cleanup
  - Se manter: documentar credenciais internamente

- [ ] **4.2 Limpar Scripts Temporários**
  - Avaliar se `create-test-user.ts` e `seed-test-user.ts` devem ficar
  - Mover para pasta `scripts/dev/` se necessário
  - Adicionar comentários explicativos

- [ ] **4.3 Corrigir Warnings de Lint Restantes**
  - Resolver issues de `no-explicit-any`
  - Corrigir hooks dependencies
  - Remover imports não usados

- [ ] **4.4 Otimizar Performance**
  - Analisar bundle size (Next.js analyzer)
  - Remover dependências não usadas
  - Otimizar imports FontAwesome (tree shaking)

- [ ] **4.5 Atualizar Dependências**
  - Rodar `npm audit` e corrigir vulnerabilidades
  - Atualizar pacotes outdated
  - Testar após atualizações

### Critérios de Sucesso:
- ✅ Zero erros de lint críticos
- ✅ Zero vulnerabilidades de segurança (high/critical)
- ✅ Bundle size otimizado

---

## Fase 5: Melhorias e Features (Semana 3+)
**Objetivo:** Adicionar valor ao produto

### Tarefas Sugeridas:
- [ ] **5.1 Feature: Perfil do Admin**
  - Igualar funcionalidades do perfil admin ao do aluno
  - Adicionar badges, metas, histórico para admin
  - Sincronizar layout entre perfis

- [ ] **5.2 Feature: Testes de Integração**
  - Adicionar testes para APIs críticas
  - Testar autenticação NextAuth
  - Testar fluxo de exportação de dados

- [ ] **5.3 Feature: Health Check Endpoint**
  - Criar `/api/health` com checks de banco
  - Adicionar monitoramento básico
  - Integrar com Vercel Analytics

- [ ] **5.4 Feature: Rate Limiting**
  - Implementar rate limiting em endpoints de auth
  - Proteger contra brute force
  - Adicionar logs de tentativas

- [ ] **5.5 Feature: PWA (Progressive Web App)**
  - Adicionar manifest.json
  - Implementar service worker básico
  - Permitir instalação no mobile

### Critérios de Sucesso:
- ✅ Novas features implementadas e testadas
- ✅ Testes E2E atualizados para cobrir novas features
- ✅ Documentação atualizada

---

## Checklist Geral de Qualidade

Antes de considerar cada fase completa:

- [ ] Build passa sem erros (`npm run build`)
- [ ] Testes unitários passam (`npm test`)
- [ ] Lint não tem erros críticos (`npm run lint`)
- [ ] E2E tests relevantes passam (`npm run test:e2e`)
- [ ] Commit message segue padrão convencional
- [ ] Push para origin bem-sucedido
- [ ] Deploy na Vercel bem-sucedido

---

## Notas

- **Prioridade:** Fase 1 > Fase 2 > Fase 3 > Fase 4 > Fase 5
- **Tempo estimado:** 3 semanas para completar até Fase 4
- **Dependências:** Algumas tarefas podem ser paralelizadas
- **Revisões:** Fazer commits pequenos e frequentes

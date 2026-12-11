<div align="center">

# FASE. v6.0.0

## Framework de Automação Sem Enrolação

**Comandos em português brasileiro sobre o [GSD Core](https://github.com/open-gsd/gsd-core).**

[![npm version](https://img.shields.io/npm/v/fase-ai?style=for-the-badge&logo=npm&logoColor=white&color=CB3837)](https://www.npmjs.com/package/fase-ai)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**Mac e Linux. Node.js 24+** (requisito do GSD Core)

**[Landing Page](https://isaaceliape.github.io/FASE/)** · **[Documentação](https://isaaceliape.github.io/FASE/docs/)**

</div>

---

## O que é isso?

A partir da v6.0.0, o FASE é uma **camada em português brasileiro sobre o GSD Core**:
uma capability do GSD Core com comandos em português, fragmentos de prompt em
pt-BR e `response_language` configurado para português. O motor — workflows,
agentes e ferramentas — é o GSD Core, mantido upstream.

Sendo honesto sobre os limites: os comandos, a conversa, as perguntas e os
artefatos de planejamento são em português; os prompts internos dos agentes e
nomes técnicos consolidados continuam em inglês. Não é mais um fork traduzido
inteiro do antigo get-shit-done (arquivado upstream em junho de 2026).

## Instalação

```bash
npx fase-ai            # Claude Code (padrão)
npx fase-ai --opencode # OpenCode
npx fase-ai --both     # os dois
npx fase-ai --dry-run  # só mostra o que faria
```

O instalador instala o GSD Core 1.24.0, instala a capability `fase`,
reinstala o core para registrar as skills, disponibiliza os nomes exatos
`/fase-*` e define `response_language` para português.

## Comandos

Os nomes primários usam o sufixo **`-etapa`** (como no pacote publicado até a
v5.1.0). Os variantes **`-fase`** — por exemplo `/fase-planejar-fase` — são
aliases documentados e também funcionam. São 34 comandos primários e 8 aliases.

| Comando FASE | Delega para | Descrição |
|---|---|---|
| `/fase-ajuda` | `/gsd-help` | Mostra os comandos disponíveis e o guia de uso |
| `/fase-novo-projeto` | `/gsd-new-project` | Inicializa um novo projeto com contexto profundo |
| `/fase-novo-marco` | `/gsd-new-milestone` | Inicia um novo ciclo de marco (milestone) |
| `/fase-completar-marco` | `/gsd-complete-milestone` | Arquiva o marco concluído e prepara a próxima versão |
| `/fase-auditar-marco` | `/gsd-audit-milestone` | Audita a conclusão do marco contra a intenção original |
| `/fase-planejar-etapa` | `/gsd-plan-phase` | Cria o plano detalhado de uma etapa (fase) | Alias: `/fase-planejar-fase`.
| `/fase-executar-etapa` | `/gsd-execute-phase` | Executa todos os planos de uma etapa | Alias: `/fase-executar-fase`.
| `/fase-discutir-etapa` | `/gsd-discuss-phase` | Reúne o contexto da etapa com perguntas antes de planejar | Alias: `/fase-discutir-fase`.
| `/fase-pesquisar-etapa` | `/gsd-plan-phase` | Pesquisa e planeja uma etapa (sem equivalente direto; delega ao plan-phase) | Alias: `/fase-pesquisar-fase`.
| `/fase-validar-etapa` | `/gsd-validate-phase` | Audita e preenche lacunas de validação de uma etapa concluída | Alias: `/fase-validar-fase`.
| `/fase-adicionar-etapa` | `/gsd-phase` | Adiciona uma etapa ao roteiro (roadmap) | Alias: `/fase-adicionar-fase`.
| `/fase-inserir-etapa` | `/gsd-phase` | Insere uma etapa em posição específica do roteiro | Alias: `/fase-inserir-fase`.
| `/fase-remover-etapa` | `/gsd-phase` | Remove uma etapa do roteiro | Alias: `/fase-remover-fase`.
| `/fase-listar-premissas` | `/gsd-discuss-phase` | Lista premissas da etapa (via discuss-phase) |
| `/fase-planejar-lacunas` | `/gsd-plan-phase` | Identifica lacunas no planejamento (via plan-phase) |
| `/fase-verificar-trabalho` | `/gsd-verify-work` | Valida o que foi construído com testes conversacionais (UAT) |
| `/fase-checar-tarefas` | `/gsd-progress` | Verifica tarefas e progresso (via progress) |
| `/fase-progresso` | `/gsd-progress` | Verifica o progresso e avança o fluxo |
| `/fase-rapido` | `/gsd-quick` | Executa uma tarefa rápida com garantias do GSD |
| `/fase-adicionar-tarefa` | `/gsd-capture` | Captura uma tarefa, ideia ou nota |
| `/fase-adicionar-testes` | `/gsd-add-tests` | Gera testes para uma etapa concluída |
| `/fase-mapear-codigo` | `/gsd-map-codebase` | Analisa o código com agentes mapeadores em paralelo |
| `/fase-debug` | `/gsd-debug` | Depuração sistemática com estado persistente |
| `/fase-pausar-trabalho` | `/gsd-pause-work` | Cria o handoff de contexto ao pausar o trabalho |
| `/fase-retomar-trabalho` | `/gsd-resume-work` | Retoma o trabalho da sessão anterior com contexto |
| `/fase-configuracoes` | `/gsd-settings` | Configura o fluxo e o perfil de modelo |
| `/fase-definir-perfil` | `/gsd-profile-user` | Gera o perfil do desenvolvedor |
| `/fase-atualizar` | `/gsd-update` | Atualiza o GSD para a versão mais recente |
| `/fase-saude` | `/gsd-health` | Diagnostica a saúde do diretório de planejamento |
| `/fase-limpar` | `/gsd-cleanup` | Arquiva diretórios de etapas de marcos concluídos |
| `/fase-arquitetar` | `/gsd-explore` | Explora ideias e arquitetura (via explore; sem equivalente direto) |
| `/fase-contexto` | `/gsd-progress` | Mostra o contexto e o estado atual (via progress) |
| `/fase-verificar-instalacao` | `/gsd-health` | Verifica a instalação e a saúde do planejamento |
| `/fase-reaplicar-patches` | `/gsd-undo` | Reaplica/reverte patches (via undo; sem equivalente direto) |

## Arquitetura

- `overlay/` — a capability: `capability.json`, `mapping.json` (fonte da
  verdade nome português → comando GSD), `skills/fase-*/SKILL.md` (42 skills:
  34 primárias + 8 aliases), `fragments/*-pt-br.md` e o instalador
  `bin/fase-ai.mjs`.
- O pacote npm `fase-ai` é esse instalador. Os comandos `fase-ai` e `fase`
  apontam para ele.
- O código legado da v5 (`src/`, `dist/`, `agentes/`, `comandos/` etc.)
  permanece no repositório como referência histórica, mas não faz mais parte
  do pacote publicado nem é instalado.

## Créditos

- **Motor:** [GSD Core](https://github.com/open-gsd/gsd-core) (sucessor do get-shit-done)
- **Camada em português e manutenção:** Isaac Eliape
- **Licença:** MIT

> "Chega de enrolação. Descreve o que quer e FASE acontecer."

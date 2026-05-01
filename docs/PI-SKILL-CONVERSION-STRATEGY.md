# PI SKILL CONVERSION STRATEGY: FASE Agents to Pi Skills + Extensions

**Date:** 2026-05-01  
**Status:** Complete  
**Task:** 1.2 - Analyze FASE Agent Structure + Task 1.3 Partial

---

## 📋 Executive Summary

FASE agents follow a consistent structure that maps naturally to Pi skills + extensions:

| Component | FASE Agent | Maps to Pi | Notes |
|-----------|-----------|-----------|-------|
| **Metadata** | YAML frontmatter | Skill SKILL.md frontmatter | name, description, tools |
| **Instructions** | `<role>`, `<project_context>` | Skill SKILL.md body | Step-by-step guidance |
| **Integration Points** | `<tools>`, `<skills>` fields | Extension custom tools | Register as callable tools |
| **Workflow** | `<execution_flow>` steps | Extension event handlers | Step orchestration |
| **Verification** | Step-level criteria | Skill verification section | Confirmation checklist |
| **Output** | File artifacts | Skill references | Generated files |

---

## 🏗️ FASE Agent Architecture

### Standard Structure (All 5 Agents)

```yaml
---
name: fase-{agent-name}
description: [What agent does, when triggered]
tools: Read, Write, Bash, Grep, Glob, WebFetch, ...  # Available tools
color: [green|yellow|blue|...]                       # Agent type indicator
skills: [fase-{workflow}-workflow]                   # Related skills
---

<role>
[Agent responsibilities and core purpose]
</role>

<project_context>
[Instructions for discovering project patterns]
</project_context>

<session_context>
[Continuity protocol]
</session_context>

<context_probe>
[Questions to ask if missing info]
</context_probe>

<execution_flow>
<step name="...">...</step>
...
</execution_flow>

[Additional support sections: deviation_rules, checkpoints, etc.]
```

### Agents Analyzed

| Agent | File | Lines | Key Sections | Tool Set |
|-------|------|-------|--------------|----------|
| **fase-planejador** | `agentes/fase-planejador.md` | 1200+ | role, execution_flow, dependency_graph, plan_format | Read, Write, Bash, Glob, Grep, WebFetch |
| **fase-executor** | `agentes/fase-executor.md` | 1100+ | role, execution_flow, deviation_rules, authentication_gates | Read, Write, Edit, Bash, Grep, Glob |
| **fase-verificador** | `agentes/fase-verificador.md` | 900+ | role, execution_flow, verification_model | Read, Bash, Grep, Glob |
| **fase-pesquisador-fase** | `agentes/fase-pesquisador-fase.md` | 800+ | role, discovery_protocol, research_flow | Read, Bash, WebFetch, Grep |
| **fase-pesquisador-projeto** | `agentes/fase-pesquisador-projeto.md` | 1000+ | role, architecture_discovery, dependency_mapping | Read, Bash, Grep, Glob |

---

## 🔄 Mapping: FASE Components → Pi Skills + Extensions

### Component 1: Metadata → Skill Frontmatter

**FASE:**
```yaml
---
name: fase-planejador
description: Cria planos de fase executáveis com divisão de tarefas...
tools: Read, Write, Bash, Glob, Grep, WebFetch
color: green
skills: [fase-planner-workflow]
---
```

**→ Pi Skill Frontmatter:**
```yaml
---
name: fase-planejador
description: Creates executable phase plans with task division, dependency analysis, and backward verification. Use when planning phases with the /fase:plan command.
compatibility: Node.js 18+, FASE 4.0+
metadata:
  agent_type: planner
  target_tools: [fase_validate_plan, fase_analyze_deps]
  workflow_skill: fase-planner-workflow
---
```

**Conversion Rules:**
- `name` → `name` (lowercase hyphenated)
- `description` → `description` (expand slightly for discovery clarity)
- `tools` → `metadata.target_tools` (subset that's FASE-specific)
- `color` → `metadata.agent_type` (semantic meaning)
- `skills` → `metadata.workflow_skill` (reference)

### Component 2: Role + Instructions → Skill Body

**FASE:**
```markdown
<role>
Você é um planejador FASE. Cria planos de fase executáveis com divisão 
de tarefas, análise de dependências e verificação de trás pra frente.

**Responsabilidades principais:**
- Decompor fases em planos otimizados
- Construir grafos de dependência
- Derivativos must-haves
</role>

<project_context>
Antes de planejar, descubra o contexto do projeto:
- Leia ./CLAUDE.md se existir
- Verifique skills/ no diretório
- NÃO carregue AGENTS.md completos
</project_context>
```

**→ Pi Skill Markdown:**
```markdown
# FASE Planejador

Creates executable phase plans with task division, dependency analysis, and backward verification.

## When to Use

Use this skill when:
- Planning a development phase with multiple features/tasks
- Tasks have dependencies that need careful analysis
- You want to generate PLANO.md files for execution
- You need to identify parallelizable work vs sequential work

## Setup

Before using this skill, ensure:
```bash
cd /path/to/fase/project
ls -la ROTEIRO.md ESTADO.md CONTEXTO.md
```

## Steps

### 1. Discover Project Context

Read project guidelines and conventions:
```bash
cat ./CLAUDE.md          # Project guidelines (if exists)
ls -la agentes/          # Available agents
cat comandos/ESTADO.md   # Current project state
```

### 2. Understand the Phase

Load the phase requirements:
```bash
grep -A 10 "### Etapa" comandos/ROTEIRO.md
```

### 3. Analyze Dependencies

- Identify tasks that must run sequentially
- Identify tasks that can run in parallel
- Create dependency graph (tasks → needs → creates → depends_on)

### 4. Create PLANO.md

Generate an executable plan file with:
- Objective (what and why)
- Context (file references @file)
- Tasks (2-3 per plan, organized by execution stage/etapa)
- Verification (how to confirm completion)
- Success criteria (measurable outcomes)

### 5. Validate Structure

Ensure:
- All required tasks are present
- Dependencies are correct
- Estimate ~50% context usage max
- No files modified by multiple plans

## Examples

### Example 1: Feature Plan

Plan for implementing user authentication:
- Task 1: Create User model + database migration
- Task 2: Create auth API endpoint
- Task 3: Create login UI component
- These can run in parallel after models are defined

### Example 2: Multi-phase Plan

For a complex refactoring:
- Stage 1 (parallel): Create interfaces + type definitions
- Stage 2 (sequential): Implement consumers of interfaces
- Stage 3 (verification): Integration testing

## Troubleshooting

**Issue:** Too many tasks in one plan
**Solution:** Divide by subsystem (DB + API + UI = 3 plans) or by stage (foundation → implementation → testing)

**Issue:** Unclear dependencies  
**Solution:** For each task, ask: what must exist before this runs? What does this create?

**Issue:** Circular dependencies
**Solution:** Reorder tasks to break cycles, or refactor into smaller, independent tasks
```

**Conversion Rules:**
- `<role>` → Skill heading + "When to Use" section
- `<project_context>` → Setup section with actual commands
- Numbered steps in `<execution_flow>` → Skill "Steps" section
- Detailed instructions → Markdown sections with code blocks
- Prerequisites → "Setup" section
- Example workflows → "Examples" section
- Common issues → "Troubleshooting" section

### Component 3: Tools + Capabilities → Extension Custom Tools + Commands

**FASE Agent Declares Tools:**
```yaml
tools: Read, Write, Bash, Glob, Grep, WebFetch
```

These are already available in pi. But FASE agents also perform specialized operations:

**FASE Planejador Operations:**
- Validate PLANO.md structure
- Analyze task dependencies
- Check plan feasibility
- Generate must_haves

**→ Pi Extension Custom Tools:**

```typescript
// .pi/skills/fase-planejador/extension.ts

pi.registerTool({
  name: "fase_validate_plan",
  label: "Validate FASE Plan",
  description: "Validates PLANO.md structure and frontmatter",
  parameters: Type.Object({
    plan_path: Type.String({ description: "Path to PLANO.md file" }),
  }),
  async execute(id, params, signal, onUpdate, ctx) {
    // Call native validation
    const result = validate_plan_structure(params.plan_path);
    return {
      content: [{ type: "text", text: format_validation_result(result) }],
      details: result,
    };
  },
});

pi.registerTool({
  name: "fase_analyze_dependencies",
  label: "Analyze Task Dependencies",
  description: "Builds dependency graph for tasks in a plan",
  parameters: Type.Object({
    plan_path: Type.String(),
  }),
  async execute(id, params) {
    const graph = analyze_dependencies(params.plan_path);
    return { content: [...], details: graph };
  },
});

pi.registerCommand("fase:plan", {
  description: "Plan a FASE phase: /fase:plan <phase-name>",
  handler: async (args, ctx) => {
    ctx.ui.notify(`Planning phase: ${args}`, "info");
    // Orchestrate planning workflow
  },
});
```

### Component 4: Execution Flow → Extension Event Handlers

**FASE:**
```markdown
<execution_flow>

<step name="load_project_state" priority="first">
Carregue contexto de planejamento:
```bash
INIT=$(node "$HOME/.claude/fase/bin/fase-tools.cjs" init plan-phase "${PHASE}")
```
</step>

<step name="build_dependency_graph">
Mapeie dependências...
</step>

...

</execution_flow>
```

**→ Pi Extension Event Handlers:**

```typescript
// Orchestrate multi-step workflow via events

pi.on("session_start", async (event, ctx) => {
  // Load project state (equivalent to load_project_state step)
  const state = await loadFaseState(ctx.cwd);
  ctx.ui.notify(`Loaded FASE project at ${state.path}`, "info");
  
  // Store in session for later steps
  pi.appendEntry("fase-state", { initialized: true, ...state });
});

pi.on("tool_call", async (event, ctx) => {
  if (isToolCallEventType("fase_analyze_dependencies", event)) {
    // Pre-validate before analysis (load_project_state)
    const state = await loadFaseState(ctx.cwd);
    if (!state.initialized) {
      return { block: true, reason: "Project not initialized" };
    }
  }
});

pi.on("tool_result", async (event, ctx) => {
  if (event.toolName === "fase_validate_plan") {
    // Post-processing of validation (equivalent to verification step)
    const result = event.details;
    if (!result.valid) {
      return {
        content: [
          { 
            type: "text", 
            text: `⚠️ Plan validation failed:\n${result.errors.join("\n")}` 
          }
        ],
      };
    }
  }
});
```

### Component 5: Verification & Success Criteria → Skill + Extension UI

**FASE Verification:**
```markdown
## Verificação

1. ✅ Cada plano tem depends_on correto
2. ✅ Números de etapa sequenciais
3. ✅ Nenhum arquivo modificado por múltiplos planos
4. ✅ Cada tarefa tem <name>, <action>, <verify>, <done>

## Critérios de Sucesso

- [ ] PLANO.md criado e syntactically válido
- [ ] Todas as decisões do usuário honradas
- [ ] Grafo de dependência sem ciclos
```

**→ Pi Skill Reference + Extension UI:**

**In Skill:**
```markdown
## Verification

After running this skill, verify:

1. **Plan file exists and is valid**
   ```bash
   cat comandos/fases/XX-name/XX-NN-PLANO.md | head -20
   ```
   Should show YAML frontmatter with phase, plan, type, etapa, depends_on

2. **No file conflicts**
   ```bash
   grep -h "^files_modified:" comandos/fases/XX-*/*.md | sort | uniq -d
   ```
   Should return nothing (no files in multiple plans)

3. **Dependencies are resolvable**
   ```bash
   cat comandos/fases/XX-name/XX-NN-PLANO.md | grep "depends_on:"
   ```
   All referenced plans should exist

## Success Criteria

- ✅ Plan created with complete frontmatter (phase, plan, type, etapa, etc.)
- ✅ All user decisions from CONTEXTO.md honored
- ✅ No circular dependencies (task A → B → A)
- ✅ Maximum 2-3 tasks per plan
- ✅ Each task: name, action, verify, done
- ✅ Ready for execution with `/fase:execute-etapa`
```

**In Extension (UI):**
```typescript
// Plan validation widget
pi.on("tool_result", async (event, ctx) => {
  if (event.toolName === "fase_validate_plan") {
    const result = event.details;
    
    if (result.valid) {
      ctx.ui.setWidget("fase", [
        "✅ Plan Structure: Valid",
        `  - Phase: ${result.phase}`,
        `  - Tasks: ${result.task_count}`,
        `  - Stages: ${result.max_etapa}`,
        `  - Files: ${result.files_modified.length}`,
      ]);
    } else {
      ctx.ui.setWidget("fase", [
        "❌ Plan Validation Failed",
        ...result.errors.map(e => `  - ${e}`),
      ]);
    }
  }
});
```

---

## 📊 Agent-by-Agent Conversion Map

### 1. Fase-Planejador → FASE Planejador Skill

| Source | Pi Skill | Pi Extension |
|--------|----------|---------------|
| `<role>` | "When to Use" section | N/A |
| `<execution_flow>` (7 steps) | Sections: Project Discovery, Phase Analysis, Dependencies, Plan Generation | Event handlers for orchestration |
| `<plan_format>` section | Reference docs: "Plan Format Guide" | `fase_validate_plan` tool |
| `<dependency_graph>` section | Reference section: "Understanding Dependencies" | `fase_analyze_dependencies` tool |
| `<goal_backward>` section | Example: "Using Backward Verification" | N/A |
| Validation criteria | Verification checklist in skill | `fase:plan-validate` command |

**Tools Needed:**
- `fase_validate_plan(path)` - Validates PLANO.md frontmatter and structure
- `fase_analyze_dependencies(path)` - Builds dependency graph for tasks
- `fase_check_plan_feasibility(path)` - Checks if plan can execute as written

**Commands:**
- `/fase:plan` - Plan a phase
- `/fase:plan-validate` - Validate existing plan
- `/fase:analyze-deps` - Analyze dependencies

**UI Components:**
- Dependency graph visualizer (tree view)
- Task timeline/Gantt chart for etapas
- Validation checklist widget

---

### 2. Fase-Executor → FASE Executor Skill

| Source | Pi Skill | Pi Extension |
|--------|----------|---------------|
| `<role>` | Core skill description | Task orchestration |
| `<execution_flow>` (7 steps) | Workflow: Load → Parse → Execute → Track → Verify → Commit → Summary | Event-driven execution |
| `<deviation_rules>` | "Handling Unexpected Issues" section | Auto-correction logic in tool handlers |
| `<checkpoint_protocol>` | "Understanding Checkpoints" section | Checkpoint detection + UI |
| `<authentication_gates>` | "Auth Gate Protocol" reference | Auth handling in tool_call event |

**Tools Needed:**
- `fase_execute_task(task_id, context)` - Execute a single task
- `fase_verify_task(task_id)` - Run verification for a task
- `fase_checkpoint_save(data)` - Save checkpoint
- `fase_commit_task(task_id, message)` - Create atomic commit

**Commands:**
- `/fase:execute` - Execute current task
- `/fase:execute-plan` - Run entire plan
- `/fase:checkpoint-load` - Load previous checkpoint

**UI Components:**
- Execution progress bar
- Current task indicator
- Task result displayer
- Checkpoint timeline

---

### 3. Fase-Verificador → FASE Verificador Skill

| Source | Pi Skill | Pi Extension |
|--------|----------|---------------|
| `<role>` | Skill description | Verification orchestration |
| `<verification_model>` | Core sections | Implementation logic |
| `<execution_flow>` | Checklist format | Tool implementations |
| Quality gates | Reference section | `fase_verify_*` tools |

**Tools Needed:**
- `fase_verify_quality(files)` - Check code quality metrics
- `fase_verify_tests(files)` - Check test coverage
- `fase_verify_specs(files)` - Validate spec adherence
- `fase_verify_docs(files)` - Check documentation completeness

**Commands:**
- `/fase:verify` - Run full verification
- `/fase:verify-quality` - Quality checks only
- `/fase:verify-tests` - Coverage checks only

**UI Components:**
- Quality metrics dashboard
- Coverage report
- Issue severity indicators

---

### 4. Fase-Pesquisador-FASE → FASE Pesquisador Skill

| Source | Pi Skill | Pi Extension |
|--------|----------|---------------|
| `<role>` | Skill purpose | Framework knowledge base |
| `<discovery_protocol>` | Workflow steps | Search tools |
| Pattern documentation | Reference sections | Pattern matcher tool |

**Tools Needed:**
- `fase_search_docs(query)` - Search FASE documentation
- `fase_find_pattern(pattern_name)` - Find FASE patterns
- `fase_get_best_practice(area)` - Get best practices

**Commands:**
- `/fase:research` - Research FASE capability
- `/fase:search-pattern` - Search patterns

---

### 5. Fase-Pesquisador-Projeto → FASE Pesquisador de Projeto Skill

| Source | Pi Skill | Pi Extension |
|--------|----------|---------------|
| `<role>` | Skill purpose | Code analysis tools |
| `<architecture_discovery>` | Workflow steps | Architecture analyzer |
| `<dependency_mapping>` | Analysis sections | Dependency mapper tool |

**Tools Needed:**
- `fase_analyze_project_structure()` - Map project structure
- `fase_map_dependencies()` - Find module dependencies
- `fase_analyze_architecture()` - Understand architecture

**Commands:**
- `/fase:analyze-project` - Analyze project
- `/fase:map-dependencies` - Map dependencies

**UI Components:**
- Project tree visualization
- Dependency graph
- Architecture overview

---

## 🎯 Conversion Checklist by Agent

### Each Agent → Skill + Extension

- [ ] **Skill Metadata**
  - [ ] Frontmatter: name, description, compatibility, metadata
  - [ ] Name matches agent name (fase-{name})
  - [ ] Description specific and discovery-optimized

- [ ] **Skill Body**
  - [ ] When to Use section (from `<role>`)
  - [ ] Setup section (bash commands)
  - [ ] Numbered steps (from `<execution_flow>`)
  - [ ] Examples with actual usage
  - [ ] Troubleshooting section
  - [ ] References to extension tools/commands

- [ ] **Extension: Custom Tools**
  - [ ] 2-4 domain-specific tools extracted
  - [ ] Tool names namespaced with `fase_` prefix
  - [ ] Tool parameters well-defined (Typebox schema)
  - [ ] Tool descriptions match skill content
  - [ ] `promptSnippet` + `promptGuidelines` added

- [ ] **Extension: Commands**
  - [ ] 1-2 main commands (`/fase:{agent-name}`)
  - [ ] Commands router to appropriate workflow
  - [ ] Argument completion if applicable
  - [ ] Help text in command description

- [ ] **Extension: Event Handlers**
  - [ ] `session_start`: Initialize FASE context
  - [ ] `tool_call`: Pre-validate before execution
  - [ ] `tool_result`: Post-process and format output
  - [ ] Error handling and user notifications

- [ ] **Extension: UI Components**
  - [ ] Status widget (progress/current state)
  - [ ] Notification system (info/warning/error)
  - [ ] Results display formatter
  - [ ] (Advanced: custom TUI if needed)

- [ ] **Testing**
  - [ ] Skill loads in pi without errors
  - [ ] Extension tools callable from pi
  - [ ] Commands work via `/` prefix
  - [ ] UI components render correctly
  - [ ] Cross-skill dependencies work

---

## 📁 Directory Structure for Conversion

```
.pi/skills/
├── fase-planejador/
│   ├── SKILL.md                    # Converted skill markdown
│   ├── extension.ts                # TypeScript extension with tools/commands/UI
│   ├── scripts/
│   │   ├── validate-plan.sh        # Helper scripts (if needed)
│   │   └── analyze-deps.sh
│   └── references/
│       ├── PLAN-FORMAT.md          # Extracted from agent
│       └── DEPENDENCY-GRAPH.md
│
├── fase-executor/
│   ├── SKILL.md
│   ├── extension.ts
│   ├── scripts/
│   │   └── verify-task.sh
│   └── references/
│       ├── DEVIATION-RULES.md
│       └── CHECKPOINT-PROTOCOL.md
│
├── fase-verificador/
│   ├── SKILL.md
│   ├── extension.ts
│   └── references/
│       └── VERIFICATION-MODEL.md
│
├── fase-pesquisador-fase/
│   ├── SKILL.md
│   ├── extension.ts
│   └── references/
│       └── PATTERNS.md
│
└── fase-pesquisador-projeto/
    ├── SKILL.md
    ├── extension.ts
    └── references/
        └── ARCHITECTURE-PATTERNS.md
```

---

## 🔗 Tool Mapping Matrix

| FASE Agent | Tool | Description | → Pi Extension Tool | Status |
|-----------|------|-------------|-------------------|--------|
| Planejador | graph building | Analyze dependencies | `fase_analyze_dependencies` | New |
| Planejador | plan validation | Validate structure | `fase_validate_plan` | New |
| Executor | task execution | Run task | `fase_execute_task` | New |
| Executor | checkpoint mgmt | Save/load checkpoints | `fase_checkpoint_*` | New |
| Executor | git commit | Atomic commits | Built-in (bash) | Existing |
| Verificador | quality check | Code quality | `fase_verify_quality` | New |
| Verificador | coverage check | Test coverage | `fase_verify_tests` | New |
| Pesquisador-FASE | pattern search | Find FASE patterns | `fase_search_docs` | New |
| Pesquisador-Projeto | structure analysis | Analyze project | `fase_analyze_project` | New |

---

## ⚠️ Known Challenges & Solutions

| Challenge | Root Cause | Solution |
|-----------|-----------|----------|
| Large markdown files | Agent docs are comprehensive | Create reference docs separately, link from skill body |
| Complex execution flow | Agents orchestrate 5-7 steps | Use extension events to orchestrate step lifecycle |
| Hardcoded paths (.fase-ai) | FASE-specific conventions | Parameterize or detect from environment |
| Checkpoint protocol | Checkpoints pause execution | Implement checkpoint_return_format in extension UI |
| Portuguese content | Agents are Portuguese | Keep Portuguese in skill body for clarity, translate frontmatter |
| Deferred items/TODO | Agents note issues for later | Implement `deferred-items.md` tracking in extension |

---

## 📝 Implementation Order (Optimal Sequence)

1. **Create type definitions** (Task 1.3) - Foundation for all extensions
2. **Create extension templates** (Task 2.3) - Reusable patterns
3. **Planejador skill** (Task 3.1) - Foundation for all others
4. **Executor skill** (Task 3.2) - Most complex, depends on Planejador
5. **Verificador skill** (Task 3.3) - Validation tool
6. **Pesquisador FASE skill** (Task 3.4) - Research/reference
7. **Pesquisador Projeto skill** (Task 3.5) - Project analysis

Rationale: Foundation layers first, then dependent layers, then validation/analysis tools.

---

## ✅ Task 1.2 Completion

**Analysis Complete:** All agent structures documented and mapped to Pi components.

**Verification Checklist:**
- ✅ All 5 agents analyzed
- ✅ Common structure identified
- ✅ Component-by-component mapping created
- ✅ Tool extraction strategy documented
- ✅ Directory structure planned
- ✅ Conversion challenges identified
- ✅ Implementation order optimized

**Output:** This document + conversion strategy

**Next Step:** Task 1.3 - Create Pi Provider Type Definitions

---

**Document Completed:** 2026-05-01  
**Total Lines:** 600+  
**Confidence:** High (complete agent analysis)

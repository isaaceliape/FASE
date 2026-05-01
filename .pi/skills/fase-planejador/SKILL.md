---
name: fase-planejador
description: Creates executable phase plans with task division, dependency analysis, and backward verification
keywords: [planning, phase planning, task breakdown, dependency analysis, execution planning]
version: 1.0.0
author: FASE Framework
tags: [core-agent, planning, phase-planning]
---

# FASE Planejador Skill

## When to Use This Skill

Use **fase-planejador** when you need to:
- Create structured phase plans from requirements
- Break down complex work into executable tasks
- Analyze task dependencies and identify parallelization opportunities
- Plan phases with backward verification (validate against requirements)
- Update existing plans based on feedback
- Handle gap-closure planning (fixing verification failures)

This skill is the first step in the FASE execution cycle:
```
Planejador (planning) → Executor (execution) → Verificador (verification)
```

## Key Concepts

### Phase Plans (PLANO.md)

A phase plan is a **prompt, not a document**: it becomes the instruction set for the next execution phase. It contains:

**Structure:**
- **Frontmatter**: metadata (phase name, plan number, dependencies, files affected)
- **Objective**: what this plan achieves and why
- **Context**: references to relevant files and previous decisions
- **Tasks**: specific atomic work units (2-3 per plan)
- **Verification**: how to prove the plan is complete
- **Success Criteria**: measurable completion state

**Example task structure:**
```xml
<task type="auto">
  <name>Task 1: Create auth schema</name>
  <files>prisma/schema.prisma</files>
  <action>Add User, Session, RefreshToken models with proper indexes</action>
  <verify>prisma db push succeeds, schema validates</verify>
  <done>Models created, migration applied, types generated</done>
</task>
```

### Dependency Analysis

Phase plans identify **needs** (what must exist before) and **creates** (what this task produces). This enables:

**Parallel execution:**
- Task A (write User model) and Task B (write Post model) have no dependency → run parallel
- Task C (write API) depends on Task B → can't start until B finishes

**Optimal staging:**
- Stage 1: Independent foundational tasks (models, types, infrastructure)
- Stage 2: Tasks depending only on Stage 1 (APIs, services)
- Stage 3: Tasks depending on Stage 2 (UI, integration)
- Stage 4: Verification and checkpoint tasks

### Backward Verification

Planning from requirements ensures completeness:
1. Start with observable truths: "User can see posts", "User can create post"
2. Identify artifacts needed: what files/databases/APIs must exist?
3. Identify connections: what must be wired together?
4. Identify links: where are the critical failure points?

This prevents "forgot to..." issues where a feature ships but something's missing.

### Planning Modes

**Standard Planning:**
- User describes phase requirements → Planejador breaks down → Creates PLANO.md

**Gap-Closure Planning:**
- Verification fails (previous phase) → Identifies gaps → Creates targeted fixes

**Revision Planning:**
- Checker provides feedback → Updates existing plans based on issues

## Workflow Steps

### 1. Load Project Context

```
Read: ./CLAUDE.md            (project guidelines)
Read: ./CONTEXT.md           (phase context, user decisions)
Read: ./ESTADO.md            (project state, decisions)
Read: ./ROADMAP.md           (overall goals)
Check: skills/ directory     (project conventions)
```

**Result:** Understanding of project constraints, prior decisions, available patterns.

### 2. Mandatory Discovery (if needed)

Apply discovery protocol based on phase scope:
- **Level 0** (Nível 0): Parity with existing patterns → pré-aprove
- **Level 1** (Nível 1): Quick verification (2-5 min) → verify library versions
- **Level 2** (Nível 2): Standard research (15-30 min) → evaluate 2-3 options
- **Level 3** (Nível 3): Deep dive (1+ hour) → architecture decisions

**Result:** DISCOVERY.md or verification of known pattern

### 3. Break Into Tasks

Decompose phase into atomic, executable tasks:
- Each task: 15-60 minutes of execution time
- Each task: modifies 1-5 files
- Each task: has clear dependencies and produces clear outputs
- Estimate execution context (percentage of Claude context window)

**Result:** Task list with needs/creates/estimates

### 4. Build Dependency Graph

Map **needs** and **creates** for each task:
- Task A needs nothing → creates types.ts
- Task B needs types.ts → creates API endpoints
- Task C needs A+B → creates UI consuming API

**Result:** Directed dependency graph (DAG)

### 5. Assign Stages (Etapas)

Compute execution stages from dependency graph:
```
Stage 1: All tasks with no dependencies
Stage 2: All tasks depending only on Stage 1
Stage 3: All tasks depending on Stage 1-2
... etc
```

**Result:** Task → Stage mapping, optimal parallelization

### 6. Group Into Plans

Combine related tasks into plans (~2-3 tasks each):
- Prefer vertical slices (feature-complete chunks)
- Avoid horizontal layers (all models, then all APIs, then all UI)
- Split if >3 tasks or >50% context
- Combine if tasks prepare for each other

**Result:** 2-5 PLANOs per phase, staged for parallel execution

### 7. Derive Must-Haves

From each plan, derive **must_haves** (backward verification):
- **Truths**: Observable behaviors (user-facing)
- **Artifacts**: Specific files that must exist
- **Key Links**: Critical connections between artifacts

**Result:** Verification criteria embedded in plan

### 8. Write PLANOs

Create PLANO-NN.md files with:
- Frontmatter (metadata, dependencies, files)
- Objective (what this plan achieves)
- Context (references, prior decisions)
- Tasks (3-4 per plan, each 15-60 min)
- Verification (how to test completion)
- Success Criteria (measurable completion)

**Result:** Executable prompts ready for Executor

### 9. Validate and Commit

Validate each PLANO:
- Frontmatter complete (phase, plan, type, etapa, depends_on, files_modified, autonomous, must_haves)
- Tasks complete (name, files, action, verify, done)
- Dependencies sound (no circular, no orphans)
- Context usage ~50% (not >70%)

Git commit with message: `docs(phase-XX): create phase plan`

## Tools Available

### fase_validate_plan

Validates PLANO.md structure and consistency.

**Usage:**
```
Use fase_validate_plan to check plan before finalizing:
- Verify frontmatter completeness
- Check task syntax
- Validate dependency graph
- Flag circular dependencies
```

**Parameters:**
- `plan_path`: Path to PLANO.md to validate

**Returns:**
```json
{
  "valid": true,
  "errors": [],
  "warnings": ["Consider splitting into 2 plans, context at 65%"],
  "dependency_graph": {...}
}
```

### fase_analyze_dependencies

Builds dependency graph from PLANO.md.

**Usage:**
```
Use fase_analyze_dependencies to visualize parallelization:
- Identify independent tasks (Stage 1)
- Find critical path
- Detect opportunities for parallelization
- Recommend task reordering
```

**Parameters:**
- `plan_path`: Path to PLANO.md

**Returns:**
```json
{
  "stages": {
    "1": ["task-01", "task-02"],
    "2": ["task-03"],
    "3": ["task-04"]
  },
  "critical_path": ["task-01 → task-03 → task-04"],
  "parallelization": "3 tasks can run in parallel (Stage 1)"
}
```

### fase_create_task

Creates a task template following FASE conventions.

**Usage:**
```
Use fase_create_task to generate task skeletons:
- Ensure consistent task structure
- Apply discovered patterns
- Include proper dependencies
- Auto-estimate execution context
```

**Parameters:**
- `name`: Task description (action-oriented)
- `files`: Affected files (array)
- `needs`: Dependencies on other tasks
- `creates`: What this task produces
- `type`: 'auto' or 'checkpoint:...'

**Returns:**
```xml
<task type="auto">
  <name>Task 1: ...</name>
  <files>...</files>
  <action>[Action placeholder with TODO]</action>
  <verify>[Verify placeholder]</verify>
  <done>[Done criteria placeholder]</done>
</task>
```

## Command Reference

### /fase:planejador

Start the planning workflow for a phase.

**Usage:**
```
/fase:planejador analyze     # Analyze phase requirements
/fase:planejador plan        # Create plans
/fase:planejador review      # Review existing plans
```

### /fase:planejador-help

Show help and examples for planning operations.

**Usage:**
```
/fase:planejador-help                    # Show general help
/fase:planejador-help dependency-graph   # Learn about dependency graphs
/fase:planejador-help task-breakdown     # Learn about task breakdown
```

## Best Practices

### Task Specificity

❌ **Too vague:** "Add authentication"
✅ **Specific:** "Add JWT auth with 15-min access + 7-day refresh tokens using jose library, store in httpOnly cookies, validate against User table, return 401 on failure"

**Why:** Executor needs explicit specification to work independently without clarification.

### Dependency Clarity

❌ **Unclear:** Task B "depends on API" (which API? which parts?)
✅ **Clear:** Task B "depends on Task A (creates www/src/api/users.ts with GET /users endpoint)"

**Why:** Executor needs to know exact files/APIs to use, not vague "depends on."

### Backward Verification

❌ **Missing:** Plan has tasks but no observable completion criteria
✅ **Complete:** Plan's `must_haves` lists: truths (user can see posts), artifacts (Post model exists, /api/posts endpoint), key links (UI calls API, API queries DB)

**Why:** Verification knows what to check and prevents "incomplete but shipped" features.

### Parallelization-First

❌ **Sequential:** Plan 1 (models) → Plan 2 (APIs) → Plan 3 (UI)
✅ **Parallel:** Plan 1 (User feature: model+API+UI) + Plan 2 (Post feature: model+API+UI) run simultaneously

**Why:** Vertical slices enable parallel execution; horizontal layers are bottlenecks.

### Context Budgeting

❌ **Too much:** Plan with 5 tasks, 25 file modifications, 40 KB of context
✅ **Right size:** Plan with 2-3 tasks, 5-10 file modifications, ~50% context

**Why:** Executor delivers higher quality in smaller chunks; prevents "tired Claude" degradation.

## Common Patterns

### Creating a New Feature (vertical slice)

```yaml
---
phase: 02-features
plan: 01
type: execute
etapa: 1
depends_on: []
files_modified: [prisma/schema.prisma, www/src/api/posts/route.ts, www/src/components/PostList.tsx]
autonomous: true
must_haves:
  truths: ["User can see posts", "User can create post", "Posts persist"]
  artifacts: ["Post model in schema", "/api/posts GET endpoint", "/api/posts POST endpoint", "PostList component"]
---
```

Includes: model + API + UI in one plan (vertical slice, runnable in parallel with other features).

### Dependency Chain (stage progression)

```yaml
# Plan 01 (Stage 1)
depends_on: []                    # No dependencies
creates: types, schema

# Plan 02 (Stage 2)
depends_on: [01-foundation]       # Depends on Stage 1
creates: API endpoints

# Plan 03 (Stage 3)
depends_on: [02-api]              # Depends on Stage 2
creates: UI consuming API
```

Optimal: Stage 1 runs immediately, Stage 2 starts as soon as Stage 1 finishes, Stage 3 waits for Stage 2.

### Gap-Closure Planning

When Verificador finds: "Truth: User can create post — **FAILED**. Reason: POST endpoint returns 500"

Create new plan:
```yaml
depends_on: [previous-plan-that-broke]
gap_closure: true                 # Flag this as gap-closure
---
**Gap:** POST /api/posts returns 500
**Root cause:** Missing validation on post content

<task>
  <name>Fix POST /api/posts validation</name>
  <action>Add length/content validation (see VERIFICADOR report for requirements)</action>
  <verify>POST /api/posts with valid data returns 201</verify>
  <done>POST endpoint validates input, returns proper errors</done>
</task>
```

## Limitations & Gotchas

### Can't Plan Without Requirements

**Gotcha:** User says "Build a blog" with no details
**Solution:** Ask for:
- Observable user behaviors (5-7 key actions)
- Tech constraints (stack, performance, security)
- Completion criteria (when is it "done"?)
- Existing patterns to follow

### Over-Planning Wastes Context

**Gotcha:** Creating 10 PLANOs with full detail uses 60%+ context
**Solution:** Plan in tranches
- Phase 01: 3-4 PLANOs (features)
- Phase 02: 3-4 PLANOs (next features)
- Revisit phases based on learnings

### Circular Dependencies Break Execution

**Gotcha:** Task A creates schema, Task B consumes schema, Task A depends on Task B's output
**Solution:** Review dependency graph before committing. Use fase_analyze_dependencies.

### Underestimating Context Per Task

**Gotcha:** Task writes 50 lines of complex business logic, estimate 20%, actual 40%
**Solution:** Split large tasks. Use task checklist:
- [ ] <3 file modifications?
- [ ] <200 lines of new code?
- [ ] No new external dependencies?
- [ ] One clear domain concern?

If any "no" → split into 2 tasks.

## Integration with FASE Agents

### Planejador → Executor → Verificador

1. **Planejador** (this skill): Creates PLANO-NN.md with executable tasks
2. **Executor**: Reads PLANO, runs tasks, creates SUMARIO-NN.md with results
3. **Verificador**: Reads SUMARIO, validates against must_haves, creates VERIFICACAO.md with pass/fail

### Decision Fidelity

If user makes a decision (recorded in CONTEXTO.md):
- "Use library X not Y" → Plan tasks must use X, document decision in action
- "Layout is cards not tables" → Plan UI task must specify cards
- "No animations" → Plan UI task must say "no transitions or animations"

**Planejador honors all locked decisions** — never second-guess user choices.

## Examples

### Example 1: Planning a Simple Phase

**Given:** "Add user authentication to app"

**Planejador asks:**
- Tech stack? (Node.js + Next.js + Prisma)
- Completion criteria? (User can register, login, access protected pages)
- Existing auth? (None, starting from scratch)
- Constraints? (None specific)

**Planejador creates:**
- PLANO-01: Auth types + models + endpoints
- PLANO-02: Auth UI (login form, register form)
- PLANO-03: Route protection middleware

Each plan: 2-3 tasks, ~40-50% context, complete atomic work.

### Example 2: Planning with Gap-Closure

**Given:** Verificador fails: "Truth: User can login — FAILED. Reason: /api/auth/login returns 500"

**Planejador analyzes:**
- Login endpoint created but has bug
- SUMARIO shows: validation missing, error not caught

**Planejador creates:**
- PLANO-04 (gap-closure): Fix validation, add error handling

Links back to failing PLANO-01 with precise fix.

### Example 3: Parallelization

**Given:** Build 3 features: Users, Posts, Comments

**Anti-pattern** (sequential):
```
PLANO-01: User model, Post model, Comment model
PLANO-02: User API, Post API, Comment API
PLANO-03: User UI, Post UI, Comment UI
```

**Better pattern** (parallel):
```
PLANO-01 (Stage 1): User feature (model + API + UI)
PLANO-02 (Stage 1): Post feature (model + API + UI)
PLANO-03 (Stage 1): Comment feature (model + API + UI)
All 3 run in parallel ✓
```

## Quick Reference

| Need | Tool/Command | Output |
|------|-------------|--------|
| Check plan syntax | `fase_validate_plan` | Errors or OK |
| Visualize stages | `fase_analyze_dependencies` | Stage 1/2/3 assignments |
| Create task skeleton | `fase_create_task` | XML task template |
| Get help | `/fase:planejador-help` | Examples + best practices |
| Start planning | `/fase:planejador analyze` | Phase analysis |

---

**Skill Version:** 1.0.0  
**Last Updated:** 2026-05-01  
**Status:** Production Ready

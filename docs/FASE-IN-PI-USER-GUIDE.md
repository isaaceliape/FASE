# FASE Agents in Pi - User Guide

## Quick Start

### Installation

1. **Load the pi provider:**
   ```bash
   pi --install-provider fase
   ```

2. **Available agents automatically loaded:**
   - `/fase:planejador` - Plan phases
   - `/fase:executor` - Execute plans
   - `/fase:verificador` - Verify implementations
   - `/fase:pesquisador-fase` - Research FASE
   - `/fase:pesquisador-projeto` - Research project

### Your First Session

```
> Start pi session
pi

> List available skills
/skills

> Use Planejador to plan
/skill:fase-planejador
I need to add authentication to the API

> Create plan
/fase:planejador analyze

> Execute the plan
/fase:executor

> Verify implementation
/fase:verificador
```

---

## The FASE Cycle in Pi

### Full Workflow

```
1. Planning Phase
   ↓
   /fase:planejador analyze
   → Creates structured PLANO.md
   
2. Execution Phase
   ↓
   /fase:executor run
   → Executes tasks atomically
   → Creates checkpoints
   → Handles deviations
   
3. Verification Phase
   ↓
   /fase:verificador check
   → Validates implementation
   → Reports gaps
   → Suggests fixes
   
4. Loop (if needed)
   → /fase:planejador gap-close
   → Fix specific issues
   → Re-verify
```

---

## Agent Skills

### Planejador (Planning Agent)

**What it does:** Breaks down requirements into executable plans

**Key skills:**
- Analyze requirements into phases
- Identify task dependencies
- Create PLANO.md files
- Handle gap-closure (fixing verification failures)

**Commands:**
```
/fase:planejador analyze <requirement>
  → Analyzes requirement and suggests tasks

/fase:planejador create-plan
  → Creates detailed PLANO.md

/fase:planejador help
  → Shows planning guide
```

**Example:**
```
Requirement: Add user authentication to API

User: /fase:planejador analyze

Planejador:
✓ Phase 1: Database schema
  - Create User table
  - Create Session table
  
✓ Phase 2: Authentication API
  - Implement login endpoint
  - Implement logout endpoint
  
✓ Phase 3: Frontend integration
  - Add login form
  - Add auth interceptor
```

**When to use:**
- Starting new features
- Breaking down complex work
- Fixing verification gaps
- Planning refactoring

---

### Executor (Execution Agent)

**What it does:** Executes plans atomically with automatic deviation handling

**Key skills:**
- Execute tasks from plans
- Create checkpoints for recovery
- Handle deviations automatically
- Track completion
- Generate execution summaries

**Commands:**
```
/fase:executor start <phase>
  → Begins executing a phase

/fase:executor continue
  → Resumes from last checkpoint

/fase:executor checkpoint
  → Creates recovery point

/fase:executor status
  → Shows execution progress
```

**Example:**
```
User: /fase:executor start phase-1

Executor:
[████░░░░░░] 40% Complete
- ✓ Task: Create User table
- ✓ Task: Create Session table  
- → Task: Create indexes (in progress)
- ⏳ Task: Add constraints (waiting)
```

**When to use:**
- Executing planned phases
- Resuming interrupted work
- Handling errors during execution
- Tracking long-running tasks

---

### Verificador (Verification Agent)

**What it does:** Validates implementations against requirements

**Key skills:**
- Check specification adherence
- Validate code quality
- Verify test coverage
- Identify missing pieces
- Report verification results

**Commands:**
```
/fase:verificador check <component>
  → Validates specific component

/fase:verificador full
  → Full verification of implementation

/fase:verificador report
  → Shows verification summary
```

**Example:**
```
User: /fase:verificador check authentication

Verificador:
✓ Specification adherence: 95%
✓ Test coverage: 87%
✓ API contracts: Valid
⚠ Missing: Password reset flow
⚠ Gap: Email verification not implemented
```

**When to use:**
- After execution completes
- Before committing changes
- Checking for regressions
- Validating spec compliance

---

### Pesquisador FASE (Framework Researcher)

**What it does:** Researches FASE framework capabilities and patterns

**Key skills:**
- Search framework documentation
- Find implementation patterns
- Research agent capabilities
- Discover best practices
- Answer FASE questions

**Commands:**
```
/fase:pesquisador-fase search <topic>
  → Search framework documentation

/fase:pesquisador-fase find-pattern <pattern>
  → Find similar implementations

/fase:pesquisador-fase best-practices <topic>
  → Show best practices for topic
```

**Example:**
```
User: /fase:pesquisador-fase search dependency-analysis

Pesquisador FASE:
Framework capability: Dependency analysis
- Used in: Planejador phase planning
- Purpose: Identify task ordering
- Pattern: Extract imports, build graph
- Example: See fase-mapeador-codigo agent
```

**When to use:**
- Learning FASE workflows
- Understanding agent capabilities
- Discovering patterns
- Finding best practices

---

### Pesquisador Projeto (Project Researcher)

**What it does:** Analyzes project structure and architecture

**Key skills:**
- Map project structure
- Analyze dependencies
- Identify architecture patterns
- Discover tech stack
- Research code organization

**Commands:**
```
/fase:pesquisador-projeto analyze-structure
  → Map project layout

/fase:pesquisador-projeto dependencies
  → Build dependency graph

/fase:pesquisador-projeto architecture
  → Identify architecture pattern

/fase:pesquisador-projeto tech-stack
  → Show technology stack
```

**Example:**
```
User: /fase:pesquisador-projeto architecture

Pesquisador Projeto:
Architecture Pattern: Layered with DDD
- Layer 1: API controllers
- Layer 2: Service layer
- Layer 3: Data access (repositories)
- Database: PostgreSQL

Tech Stack:
- Language: TypeScript
- Runtime: Node.js
- Framework: Express
- ORM: Prisma
```

**When to use:**
- Understanding codebase
- Planning architectural changes
- Onboarding to project
- Refactoring planning

---

## Common Workflows

### Workflow 1: Add a New Feature

```
Step 1: Research existing patterns
> /fase:pesquisador-projeto find-pattern authentication

Step 2: Plan the feature
> /fase:planejador analyze
> Describe: "Add two-factor authentication"

Step 3: Review plan
> Review PLANO.md created by Planejador

Step 4: Execute
> /fase:executor start phase-1
> (Monitor progress)

Step 5: Verify
> /fase:verificador check
> (Check for gaps)

Step 6: Fix gaps (if any)
> /fase:planejador gap-close
> /fase:executor
> /fase:verificador
```

### Workflow 2: Fix a Bug

```
Step 1: Understand bug context
> /fase:pesquisador-projeto analyze-structure
> (Find relevant code)

Step 2: Plan fix
> /fase:planejador analyze
> Describe: "Fix race condition in caching"

Step 3: Execute fix
> /fase:executor
> (Run tasks to fix)

Step 4: Verify fix
> /fase:verificador check
> (Verify no regression)
```

### Workflow 3: Refactor Component

```
Step 1: Research current architecture
> /fase:pesquisador-projeto architecture

Step 2: Plan refactoring
> /fase:planejador analyze
> Describe: "Refactor authentication service"

Step 3: Execute in phases
> /fase:executor start phase-1
> (Extract to interface)
> /fase:executor start phase-2
> (Implement new strategy)

Step 4: Verify no regression
> /fase:verificador full
```

---

## Understanding Agent Output

### Planejador Output

```
Created PLANO.md with:
- Phase objective: Clear goal
- Context: What you're building from
- Tasks: Atomic work units
- Dependencies: Task ordering
- Verification: How to prove success
```

### Executor Output

```
Created SUMARIO.md with:
- Tasks completed: What was done
- Deviations handled: What changed
- Checkpoints created: Recovery points
- Commits made: Changes per task
- Status: Success or remaining work
```

### Verificador Output

```
Created verification report with:
- Specification adherence: % complete
- Code quality: Issues found
- Test coverage: % covered
- Gaps identified: Missing pieces
- Recommendations: How to fix
```

---

## Tips & Tricks

### Tip 1: Use Gap-Closure Planning

After verification finds gaps:
```
/fase:planejador gap-close <gap-name>
```

Planejador creates focused plan just for fixing that gap.

### Tip 2: Checkpoint Recovery

If execution fails partway:
```
/fase:executor continue
```

Executor resumes from last checkpoint.

### Tip 3: Review Plans Before Executing

Always review PLANO.md before running executor:
- Check task order makes sense
- Verify dependency analysis
- Confirm verification strategy

### Tip 4: Use Pesquisador for Learning

New to project?
```
/fase:pesquisador-projeto analyze-structure
/fase:pesquisador-projeto tech-stack
/fase:pesquisador-projeto architecture
```

This teaches you the codebase.

### Tip 5: Combine with Model

Use LLM reasoning to guide agents:
```
User: "Let's add real-time updates. First, let's
understand the current architecture"

> /fase:pesquisador-projeto architecture
> (Model sees architecture)

Model: "I see we're using REST. Let's:
1. Plan WebSocket integration
2. Execute incrementally
3. Verify each phase"

> /fase:planejador analyze
> /fase:executor
> /fase:verificador
```

---

## Troubleshooting

### Problem: Plan looks incomplete

**Solution:**
1. Ask Planejador to elaborate
2. Provide more context
3. Use gap-closure for specific areas

### Problem: Executor fails on a task

**Solution:**
1. Executor handles deviations automatically
2. Check SUMARIO.md for details
3. Fix and continue with `/fase:executor continue`

### Problem: Verification finds many gaps

**Solution:**
1. Use gap-closure planning for each gap
2. Execute and verify each fix
3. May take multiple iterations

### Problem: Can't find relevant patterns

**Solution:**
1. Use Pesquisador to research
2. Ask Pesquisador FASE for framework patterns
3. Combine multiple research queries

---

## Best Practices

### Planning
- ✅ Provide clear requirements
- ✅ Reference existing code when relevant
- ✅ Review plans before executing
- ❌ Don't skip verification steps

### Execution
- ✅ Monitor executor progress
- ✅ Create checkpoints before risky ops
- ✅ Let executor handle deviations
- ❌ Don't interrupt mid-execution

### Verification
- ✅ Verify after each phase
- ✅ Address gaps immediately
- ✅ Use gap-closure planning
- ❌ Don't ignore verification warnings

### Research
- ✅ Research before planning
- ✅ Learn architecture upfront
- ✅ Ask about patterns
- ❌ Don't guess at architecture

---

## Getting Help

### Commands
```
/fase:planejador help          → Planning guide
/fase:executor help            → Execution guide
/fase:verificador help         → Verification guide
/fase:pesquisador-fase help    → Framework guide
/fase:pesquisador-projeto help → Project guide
```

### Examples
See `.pi/skills/fase-*/SKILL.md` for detailed documentation.

### Issues
Check SUMARIO.md, PLANO.md, and ESTADO.md for execution state.

---

**Version:** 1.0.0  
**Last Updated:** 2026-05-01  
**Status:** Production Ready

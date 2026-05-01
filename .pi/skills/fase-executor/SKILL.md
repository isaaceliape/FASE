---
name: fase-executor
description: Executes FASE plans atomically with per-task commits, automatic deviation handling, checkpoint protocols, and progress tracking
keywords: [execution, plan execution, atomic execution, task execution, deviation handling]
version: 1.0.0
author: FASE Framework
tags: [core-agent, execution, plan-execution]
---

# FASE Executor Skill

## When to Use This Skill

Use **fase-executor** when you need to:
- Execute PLANO.md files created by Planejador
- Run tasks atomically with one commit per task
- Handle deviations automatically (fix bugs, add critical features, correct issues)
- Manage checkpoints (pause for human verification)
- Track progress and completion status
- Create execution summaries (SUMARIO.md)
- Update project state (ESTADO.md)

This skill is the second step in the FASE execution cycle:
```
Planejador (planning) → Executor (execution) ← Verificador (verification)
```

## Key Concepts

### Atomic Execution

Each task in a plan executes as a **complete, contained unit**:
- One task = 15-60 minutes of work
- One task = one atomic git commit
- One task succeeds completely or fails completely
- No partial state between tasks

**Benefits:**
- Recovery is simple (revert one commit)
- History is clear (one commit = one idea)
- Parallel future work references stable checkpoints
- Executor can be retried safely

### Deviation Handling (Automatic)

During execution, **real work** often requires corrections beyond the plan:

```
Rules 1-3: Auto-fix (no permission needed)
├─ Rule 1: Auto-correct bugs (broken code)
├─ Rule 2: Auto-add critical features (error handling, validation, security)
└─ Rule 3: Auto-fix blockers (broken imports, missing dependencies)

Rule 4: Ask (architectural decisions need approval)
└─ New tables, layer changes, library switches, major refactoring
```

When Executor encounters an issue:
1. **Can fix it automatically (Rules 1-3)?** → Fix it inline, track as deviation, continue
2. **Needs architectural decision (Rule 4)?** → STOP, return checkpoint with proposal

**Result:** Execution completes despite plan incompleteness, with deviation report.

### Checkpoints

Some tasks are `type="checkpoint:*"` — execution pauses for human decision:

**checkpoint:human-verify**
- Executor completes automated work
- Pauses for human to verify (run tests, check UI, verify functionality)
- Returns structured verification request
- New session resumes when human approves

**checkpoint:decision**
- Execution reaches point requiring choice
- Returns options with pros/cons
- Waits for user selection
- Resumes with selected option

**checkpoint:human-action**
- Task requires manual step (rare)
- Example: Click link, enter 2FA code, approve in external system
- Pauses with instructions
- Resumes when signaled complete

### Commit Protocol

Every task produces one atomic git commit with message format:

```
{type}({phase}): {description}

Closed issue: {task_name_from_plan}
```

**Types:** feat, fix, refactor, test, docs, config, chore

**Example:**
```
feat(02-auth): add JWT token validation

Closed issue: Add user login endpoint
```

### Task Tracking

Progress tracked through:
1. `comandos/ESTADO.md` - Overall phase progress
2. `SUMARIO.md` - Execution summary with completions
3. Git commits - Atomic history
4. Checkpoints - Pauses for decisions

## Workflow Steps

### 1. Load Execution Context

```
Read: PLANO-NN.md          (The plan to execute)
Read: CLAUDE.md            (Project guidelines)
Read: ESTADO.md            (Current project state)
Read: CONTEXTO.md          (Phase context and decisions)
Check: Git status          (Clean working tree?)
```

**Result:** Understanding of plan, project state, and execution prerequisites.

### 2. Analyze Plan Structure

- Extract all tasks from PLANO-NN.md
- Classify by type: `auto`, `checkpoint:*`
- Map dependencies and staging
- Check for blocking issues
- Estimate execution time

**Result:** Task list in execution order, risk assessment.

### 3. Execute Tasks (Sequentially or Parallel by Stage)

For each task:
1. **Load task details** (name, files, action, verify, done)
2. **Execute the action** (follow instructions precisely)
3. **Run verification** (automated tests, manual checks)
4. **Confirm done criteria** (observable state reached?)
5. **Commit atomically** (one commit per task)
6. **Track in ESTADO.md**

**Pattern:**
```bash
# Before
git status              # Working tree clean?
cat ESTADO.md           # Task not already done?

# During
# Execute task action...
# Run verification...

# After
git add .
git commit -m "feat(phase): task name"
update_estado.md(task_id, "completed", commit_hash)
```

### 4. Handle Deviations Automatically

**If issue found:**

**Rule 1: Bug in code?**
```
→ Fix inline
→ Add/update tests if applicable
→ Verify fix works
→ Continue task
→ Track: [Rule 1 - Bug Fix] description
```

**Rule 2: Missing critical feature?**
```
→ Add security (validation, auth, error handling)
→ Add correctness (null checks, edge cases)
→ Add performance (indexes, caching)
→ Verify it works
→ Continue task
→ Track: [Rule 2 - Feature Addition] description
```

**Rule 3: Blocker?**
```
→ Fix dependency, import, or env var
→ Verify blockage cleared
→ Continue task
→ Track: [Rule 3 - Blocker Resolution] description
```

**Rule 4: Architectural decision needed?**
```
→ STOP execution
→ Create checkpoint with:
   - What was found
   - Proposed change
   - Why it's needed
   - Alternatives considered
→ Wait for user approval
→ Resume with user's chosen option
→ Track: [Rule 4 - Architectural Decision] description
```

### 5. Handle Checkpoints

**checkpoint:human-verify**
```
1. Complete all automated work
2. Run verification commands
3. Return checkpoint with:
   - What was built
   - How to test it
   - Expected outcomes
4. Wait for user signal: "approved" or issue description
5. New session resumes execution
```

**checkpoint:decision**
```
1. Reach decision point
2. Return checkpoint with:
   - Decision to make
   - Options with pros/cons
   - Context and constraints
3. Wait for user selection
4. New session resumes with selected option
```

### 6. Create Execution Summary (SUMARIO.md)

After all tasks complete:

```markdown
---
phase: XX-name
plan: NN
status: completed|partial|failed
completed_tasks: N/M
execution_time: "Xh Ym"
deviations_count: N
checkpoints_hit: N
commits: N
---

## Completed Tasks
- [x] Task 1: Name
- [x] Task 2: Name
- [x] Task 3: Name

## Deviations
[Rule 1 - Bug Fix] Fixed null pointer in calculateTotal()
[Rule 2 - Feature Addition] Added input validation to POST /users
[Rule 3 - Blocker Resolution] Installed missing @types/express

## Commits
- 1a2b3c4: feat(02-auth): add JWT validation
- 5d6e7f8: test(02-auth): add login tests
- 9g0h1i2: docs(02-auth): update API docs

## Verification
All tasks passed verification: ✓
Success criteria met: ✓
```

### 7. Update ESTADO.md

Add execution record:
```yaml
- phase: XX
  plan: NN
  status: completed
  started: 2026-05-01T10:00:00Z
  completed: 2026-05-01T12:30:00Z
  duration: 2.5h
  tasks_completed: 3/3
  commits: 3
  deviations: [Rule 1, Rule 2]
```

## Tools Available

### fase_execute_task

Execute a single task from the plan.

**Parameters:**
```typescript
{
  task_name: string      // Task name from PLANO
  task_action: string    // The action to execute
  verify_command?: string // Verification command
}
```

**Returns:**
```json
{
  "status": "success|error|blocked",
  "output": "Execution output",
  "verify_result": "Verification passed/failed",
  "deviation_type": "none|rule1|rule2|rule3|rule4",
  "commit_hash": "abc123def456"
}
```

### fase_handle_deviation

Handle deviations according to the rules.

**Parameters:**
```typescript
{
  issue_type: string     // bug|missing_feature|blocker|architecture
  description: string    // What was found
  proposed_fix: string   // How to fix it
}
```

**Returns:**
```json
{
  "action": "auto_fix|checkpoint",
  "rule": 1|2|3|4,
  "result": "fixed|deferred",
  "details": {...}
}
```

### fase_create_checkpoint

Create a checkpoint for human verification or decision.

**Parameters:**
```typescript
{
  checkpoint_type: "human-verify"|"decision"|"human-action"
  title: string
  context: string
  options?: Array<{id, title, pros, cons}>
}
```

**Returns:**
```json
{
  "checkpoint_id": "cp-001",
  "state_saved": true,
  "awaiting_signal": true
}
```

### fase_track_completion

Track task completion and update state.

**Parameters:**
```typescript
{
  task_id: string
  status: "completed"|"failed"|"partial"
  commit_hash?: string
  deviations?: string[]
}
```

**Returns:**
```json
{
  "estado_updated": true,
  "sumario_updated": true,
  "next_task": "task-name" | null
}
```

## Commands Reference

### /fase:executor

Main command to execute plans.

**Usage:**
```
/fase:executor start             # Start executing plan
/fase:executor resume            # Resume from checkpoint
/fase:executor status            # Show execution status
/fase:executor summary           # Show summary
/fase:executor rollback [N]      # Rollback last N commits
```

### /fase:executor-help

Display help and examples.

**Usage:**
```
/fase:executor-help
/fase:executor-help deviation-rules
/fase:executor-help checkpoints
/fase:executor-help atomic-commits
```

## Best Practices

### Plan the Plan Before Executing

- Ensure PLANO.md is validated before execution
- Check all `depends_on` are satisfied
- Verify no circular dependencies
- Estimate total time

### Execute Atomically

- Don't skip tasks
- Don't combine multiple tasks into one commit
- Create one commit per task
- Test between commits

### Track Deviations

- Document every Rule 1-3 fix as it happens
- Include why it was needed
- Update task action if understanding changed

### Handle Checkpoints Properly

- Stop immediately when checkpoint reached
- Return structured checkpoint message
- Don't guess user intent
- Resume only when explicit signal received

### Use Verification

- Always run verification command if provided
- Confirm done criteria before marking complete
- Fail loudly if verification fails (don't skip)

## Common Patterns

### Successful Execution

```
1. Load PLANO-01
2. Execute Task 1 → Pass verification → Commit
3. Execute Task 2 → Pass verification → Commit
4. Execute Task 3 → Pass verification → Commit
5. Create SUMARIO.md
6. Update ESTADO.md
Result: All 3 tasks complete, 0 deviations
```

### Execution with Deviation (Rule 1)

```
1. Load PLANO-02
2. Execute Task 1 → Pass verification → Commit
3. Execute Task 2 → Code has null pointer bug
   - Rule 1: Auto-fix bug
   - Add test for the bug
   - Verify fix
   - Continue Task 2
   - Track: [Rule 1 - Bug Fix] Fixed null pointer in getUserById()
4. Pass verification → Commit
5. Result: Task complete with 1 deviation
```

### Execution with Checkpoint

```
1. Load PLANO-03
2. Execute Task 1 → Pass → Commit
3. Execute Task 2 (has checkpoint:human-verify)
   - Complete automated work
   - Run verification
   - **STOP: Return checkpoint**
   - "Please verify UI in browser. Click through login flow."
4. **New session:**
   - User signals: "approved"
   - Mark checkpoint passed
   - Commit work
5. Continue to Task 3
```

### Execution with Rule 4 (Architectural Decision)

```
1. Execute Task X
2. Discover: "Need to add cache layer"
3. Rule 4: Architectural decision
   **STOP: Return checkpoint**
   - Found: Performance issue requires cache
   - Options: Redis vs in-memory
   - Impact: Adds 2 days, improves response time 10x
4. **New session:**
   - User selects: Redis
5. Implement Redis cache
6. Continue execution
```

## Limitations & Gotchas

### Can't Execute Before Plan Is Valid

**Gotcha:** Start execution with invalid PLANO.md
**Solution:** Always validate with Planejador's `fase_validate_plan` first

### Atomic Commits Can't Be "Partial"

**Gotcha:** Task partially done, want to commit just the part that works
**Solution:** Complete the task fully, or split into smaller tasks

### Deviations Must Follow Rules

**Gotcha:** "Plan says do X, but I want to do Y instead"
**Solution:** If Y is architectural change, use Rule 4 (ask). If Y is bug fix, use Rule 1-2 (auto-fix).

### Working Tree Must Be Clean

**Gotcha:** Execute with uncommitted changes
**Solution:** Commit all changes before starting executor

### Can't Continue From Middle of Task

**Gotcha:** Task fails, want to "continue" without restarting
**Solution:** Fail and retry entire task, or rollback and modify plan

## Integration with FASE Agents

### Planejador → Executor → Verificador

1. **Planejador**: Creates PLANO-NN.md with executable tasks
2. **Executor**: Reads PLANO, executes tasks, creates SUMARIO-NN.md
3. **Verificador**: Reads SUMARIO, validates against must_haves, reports success/gaps

### Deviation Transparency

All deviations tracked in SUMARIO.md with rule applied. Verificador reviews deviations and validates they didn't break requirements.

### State Machine

```
PLANO created
    ↓
Executor starts
    ├─ Task complete → Commit → Update ESTADO
    ├─ Checkpoint reached → Pause
    ├─ Deviation Rule 4 → Pause (architectural)
    └─ All tasks done → Create SUMARIO
    ↓
Verificador validates
    ├─ All truths verified → Phase OK
    └─ Gaps found → Create gap-closure PLANO
```

## Examples

### Example 1: Simple Execution

**Plan:** PLANO-01 with 2 tasks

```
Task 1: Create User model in schema
Task 2: Create GET /users API endpoint
```

**Execution:**
```
1. Execute Task 1
   - Add User model to schema.prisma
   - Run: prisma db push
   - Verify: schema updated ✓
   - Commit: model(01): add User model

2. Execute Task 2
   - Create API endpoint
   - Run: npm test
   - Verify: endpoint working ✓
   - Commit: feat(01): add GET /users endpoint

3. Summary:
   - Status: Complete
   - Tasks: 2/2
   - Deviations: 0
   - Time: 45 min
```

### Example 2: Execution with Rule 1 Fix

**Task:** Create login form

**During execution:** Form submits but password validation breaks

```
Plan says: "Add login form"
Actual: Form added, but password not validated

1. Rule 1 Trigger: Bug found
2. Auto-fix: Add length validation to password field
3. Add test: "Password < 8 chars rejected"
4. Verify: Form validates properly ✓
5. Track: [Rule 1 - Bug Fix] Added password validation
6. Continue and complete task
```

---

## Quick Reference

| Need | Tool | Output |
|------|------|--------|
| Execute task | `fase_execute_task` | Status, output, deviation type |
| Handle issue | `fase_handle_deviation` | Action (auto-fix or checkpoint) |
| Pause for human | `fase_create_checkpoint` | Checkpoint ID, state saved |
| Track progress | `fase_track_completion` | ESTADO/SUMARIO updated |
| Get help | `/fase:executor-help` | Examples + best practices |

---

**Skill Version:** 1.0.0  
**Last Updated:** 2026-05-01  
**Status:** Production Ready

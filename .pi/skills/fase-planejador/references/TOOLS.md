# Planejador Tools Reference

## fase_validate_plan

Validates PLANO.md structure and consistency.

### Parameters

```typescript
{
  plan_path: string    // Path to PLANO.md file
  detailed?: boolean   // Return detailed report (default: false)
}
```

### Returns

```json
{
  "valid": boolean,
  "errors": [string],
  "warnings": [string],
  "stats": {
    "tasks": number,
    "dependencies": number,
    "context_percentage": number
  }
}
```

### Validation Checks

- ✓ Frontmatter complete (phase, plan, type, etapa, depends_on, files_modified, autonomous)
- ✓ Task structure valid (<name>, <files>, <action>, <verify>, <done>)
- ✓ No circular dependencies in graph
- ✓ Context usage not >70%
- ✓ must_haves properly structured

### Example

```
Tool: fase_validate_plan
Input: {"plan_path": "comandos/fases/02-features/02-01-PLANO.md"}
Output:
{
  "valid": true,
  "errors": [],
  "warnings": ["Context at 65%, consider splitting task 2"],
  "stats": {"tasks": 3, "dependencies": 1, "context_percentage": 65}
}
```

---

## fase_analyze_dependencies

Builds dependency graph and identifies parallelization opportunities.

### Parameters

```typescript
{
  plan_path: string  // Path to PLANO.md file
}
```

### Returns

```json
{
  "stages": {
    "1": ["task-id-1", "task-id-2"],
    "2": ["task-id-3"],
    "3": ["task-id-4"]
  },
  "critical_path": ["task-1 → task-3 → task-4"],
  "parallelization_opportunities": number,
  "estimated_duration": string
}
```

### Analysis Details

**Stages** show which tasks can run in parallel:
- Stage 1: No dependencies (run first)
- Stage 2: Depend only on Stage 1 tasks (run when Stage 1 done)
- Stage 3+: Chain continues

**Critical Path** is the longest dependency chain — affects overall completion time.

**Parallelization** shows how many tasks can run simultaneously.

### Example

```
Tool: fase_analyze_dependencies
Input: {"plan_path": "comandos/fases/02-features/02-01-PLANO.md"}
Output:
{
  "stages": {"1": ["task-01", "task-02"], "2": ["task-03"]},
  "critical_path": ["task-01 → task-03"],
  "parallelization_opportunities": 2,
  "estimated_duration": "2 hours"
}
```

---

## fase_create_task

Creates a task template following FASE conventions.

### Parameters

```typescript
{
  name: string,          // Action-oriented task name
  files: string[],       // Affected file paths
  type?: "auto" | "checkpoint:human-verify",  // Task type
  depends_on?: string[]  // Dependencies
}
```

### Returns

```json
{
  "name": string,
  "type": string,
  "files": string[],
  "structure": "<!-- XML task template -->",
  "estimated_context_percentage": number
}
```

### Convention Checks

- ✓ Name is action-oriented ("Add user model" not "User stuff")
- ✓ Files are specific paths (not vague like "components")
- ✓ File count is reasonable (1-5 files per task)
- ✓ Context estimate is realistic

### Example

```
Tool: fase_create_task
Input: {
  "name": "Add user model to schema",
  "files": ["prisma/schema.prisma"],
  "type": "auto",
  "depends_on": []
}
Output:
{
  "name": "Add user model to schema",
  "type": "auto",
  "files": ["prisma/schema.prisma"],
  "structure": "<task type=\"auto\">...",
  "estimated_context_percentage": 20
}
```

---

# Planejador Commands Reference

## /fase:planejador

Main command for Planejador operations.

### Subcommands

```
/fase:planejador analyze     # Analyze phase requirements
/fase:planejador plan        # Create phase plans
/fase:planejador review      # Review existing plans
/fase:planejador validate    # Validate plan files
```

### Examples

```
# Analyze a phase:
/fase:planejador analyze
> Analyzing phase requirements...
> Extracted 5 key truths, 3 artifacts, 2 key links

# Create plans:
/fase:planejador plan
> Creating phase plans...
> Generated PLANO-01 (Stage 1, 2 tasks)
> Generated PLANO-02 (Stage 1, 2 tasks)

# Review plans:
/fase:planejador review
> Reviewing PLANO-01, PLANO-02...
> All plans valid, 0 errors, 1 warning

# Validate plans:
/fase:planejador validate
> Validating PLANO files...
> ✓ PLANO-01: valid, context 45%
> ✓ PLANO-02: valid, context 52%
```

---

## /fase:planejador-help

Display help and examples.

### Subcommands

```
/fase:planejador-help                    # General help
/fase:planejador-help dependency-graph   # Learn about dependencies
/fase:planejador-help task-breakdown     # Learn about task breakdown
/fase:planejador-help patterns           # Learn common patterns
```

### Example

```
/fase:planejador-help
> Planejador Workflow Help
> ========================
>
> fase-planejador creates executable phase plans with:
> - Task breakdown (2-3 per plan)
> - Dependency analysis
> - Backward verification
> - Stage assignments for parallelization
>
> Commands:
>   /fase:planejador analyze   - Analyze phase
>   /fase:planejador plan      - Create plans
>   /fase:planejador review    - Review plans
>   /fase:planejador validate  - Validate plans
>
> Tools:
>   fase_validate_plan         - Check plan syntax
>   fase_analyze_dependencies  - Show parallelization
>   fase_create_task          - Create task templates
```

---

# Event Handlers Reference

## session_start

Fired when extension is loaded.

**Implementation:** Initialize extension state, load previous session if available.

---

## session_shutdown

Fired when session ends.

**Implementation:** Save extension state, clean up resources.

---

## agent_start

Fired when agent begins processing.

**Implementation:** Update status widget, track start time.

---

## agent_end

Fired when agent finishes.

**Implementation:** Update status widget, record duration.

---

## tool_call

Fired before tool execution.

**Implementation:** Validate tool parameters, pre-process input.

---

## tool_result

Fired after tool execution.

**Implementation:** Post-process tool result, update UI, track state.

---

# UI Components Reference

## planejador-status

Main status widget showing planning progress.

**Content:**
```
FASE Planejador Status
─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
Phase: (planning)
Tasks: 3
Stages: 2
Status: Ready
```

**Trigger:** turn_end event

---

## planejador-progress

Task progress indicator.

**Content:**
```
Task Generation Progress
─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─
Tasks: 3/5 (60%)
Context used: 45/100 (45%)
```

**Trigger:** tool_result event (fase_create_task)

---

# Workflow Examples

## Complete Planning Session

```
1. User: /fase:planejador analyze
   Extension: Displays "FASE Planejador Status" widget

2. Agent: Calls fase_analyze_dependencies
   Extension: Shows parallelization opportunities

3. Agent: Calls fase_create_task (multiple times)
   Extension: Updates progress widget

4. Agent: Calls fase_validate_plan
   Extension: Shows validation result

5. Output: PLANO-01.md, PLANO-02.md created
```

## Error Handling

**Scenario:** Plan has circular dependency

```
1. Agent: Calls fase_validate_plan
2. Extension: Returns errors: ["Circular dependency: task-1 → task-3 → task-1"]
3. Agent: Recognizes error, fixes plan
4. Agent: Calls fase_validate_plan again
5. Result: Plan valid
```

---

**Reference Version:** 1.0.0  
**Updated:** 2026-05-01

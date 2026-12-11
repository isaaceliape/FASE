# Example Pi Session with FASE Agents

This document demonstrates a typical workflow using FASE agents as Pi skills. It shows how to plan, execute, verify, and debug a feature using the integrated FASE/Pi ecosystem.

---

## Session Overview

**Project:** Adding user authentication to a web application  
**Duration:** ~30 minutes  
**Skills Used:** Planejador, Executor, Verificador, Depurador

---

## Step 1: Planning with Planejador

### Initial Prompt

```
[User] I need to add user authentication to my web app. Can you help me plan this?

[Pi] I'll help you plan the authentication feature. Let me invoke the FASE Planejador skill.

/fase:planejador

[Pi] ✓ FASE Planejador skill loaded
  
  📋 Planning Session Started
  ─────────────────────────
  Phase: (planning)
  Tasks: 0
  Stages: 1
  Status: Ready

[Pi] To create an effective plan, I need to analyze your project first. 
     Let me research the current structure...

Tool Call: fase_validate_plan
  Parameters:
    plan_path: "PLANO.md"
    detailed: true
```

### Plan Generated

```
[Pi] ✓ Plan validation complete

I've analyzed your project and created a plan for the authentication feature.
Here's the breakdown:

PLANO.md Created:
├── Phase: feature/authentication
├── 6 Tasks Identified:
│   ├── Task 1: Add User model to database schema
│   ├── Task 2: Create authentication API endpoints
│   ├── Task 3: Implement password hashing middleware
│   ├── Task 4: Add JWT token generation
│   ├── Task 5: Create login/logout UI components
│   └── Task 6: Add authentication tests
│
└── Dependencies mapped:
    ├── Stage 1: Tasks 1, 2 (can run in parallel)
    ├── Stage 2: Tasks 3, 4 (depends on Stage 1)
    └── Stage 3: Tasks 5, 6 (depends on Stage 2)

Estimated Duration: 4-6 hours
Context Usage: 35%
```

### Widget Display

```
┌─ FASE Planejador Status ─┐
│ Phase: feature/auth      │
│ Tasks: 6 planned         │
│ Stages: 3                │
│ Status: Ready to execute │
└──────────────────────────┘
```

---

## Step 2: Executing with Executor

### Start Execution

```
[User] Great! Let's execute the plan.

[Pi] Starting execution phase. Loading FASE Executor...

/fase:execute

[Pi] ✓ FASE Executor skill loaded

  🚀 Execution Session Started
  ───────────────────────────
  Current Task: Task 1/6
  Phase: feature/authentication
  Status: Running

[Pi] Beginning Task 1: Add User model to database schema

Tool Call: fase_execute_task
  Parameters:
    task_id: "task-001"
    task_name: "Add User model to database schema"
    files: ["src/models/User.ts", "src/database/schema.sql"]
```

### Execution Progress

```
[Pi] Task 1 execution in progress...

┌─ Task Progress ─────────────┐
│ Task: 1/6 (17%)            │
│ Current: User model        │
│ Status: ████████░░ 80%     │
│ Files: 2 modified          │
└────────────────────────────┘

[Pi] ✓ Task 1 completed successfully
  - Created src/models/User.ts
  - Updated src/database/schema.sql
  - Committed: "feat: add User model with auth fields"

[Pi] Moving to Task 2: Create authentication API endpoints...

Tool Call: fase_execute_task
  Parameters:
    task_id: "task-002"
    task_name: "Create authentication API endpoints"
    files: ["src/routes/auth.ts", "src/app.ts"]
```

### Checkpoint Created

```
[Pi] ✓ Checkpoint saved after Task 2

Checkpoint: checkpoint-002
├── Tasks completed: 2/6
├── Files modified: 4
├── Git commits: 2
└── Time elapsed: 45 minutes

[Pi] You can rollback to this checkpoint anytime with /fase:rollback checkpoint-002
```

---

## Step 3: Verification with Verificador

### Run Quality Checks

```
[User] Can we verify the code quality before continuing?

[Pi] Running verification checks...

/fase:verify

[Pi] ✓ FASE Verificador skill loaded

Tool Call: fase_verify_quality
  Parameters:
    files: ["src/models/User.ts", "src/routes/auth.ts"]
```

### Verification Results

```
[Pi] ✓ Verification complete

┌─ Quality Report ───────────┐
│ Overall Score: 8.5/10      │
│                            │
│ Code Quality: 9/10         │
│ - Clean architecture       │
│ - Proper error handling    │
│ - Good naming conventions  │
│                            │
│ Test Coverage: 7/10        │
│ - Unit tests: 85%          │
│ - Integration tests: 60%   │
│ ⚠️ Needs more edge cases   │
│                            │
│ Documentation: 8/10        │
│ - JSDoc comments present   │
│ - API docs need update     │
└────────────────────────────┘

[Pi] Issues found:
  ⚠️ Low test coverage in auth.ts (60%)
  ⚠️ Missing input validation on login endpoint
  ✓ No security vulnerabilities detected

[Pi] Recommendation: Add tests for edge cases before proceeding.
```

### Fix Issues

```
[User] Let's add those tests.

[Pi] Adding test coverage for authentication endpoints...

Tool Call: fase_execute_task
  Parameters:
    task_id: "task-002-test"
    task_name: "Add authentication endpoint tests"
    files: ["src/routes/auth.test.ts"]

[Pi] ✓ Tests added
  - Created src/routes/auth.test.ts
  - Coverage improved to 88%
  - Committed: "test: add auth endpoint tests"

[Pi] Re-running verification...

[Pi] ✓ All quality checks passed! Score: 9.2/10
```

---

## Step 4: Debugging with Depurador

### Encounter Error

```
[User] I'm getting an error when testing the login endpoint.

[Pi] Let me help you debug this. Loading FASE Depurador...

/fase:debug

[Pi] ✓ FASE Depurador skill loaded

[Pi] Please describe the error or share the error message.

[User] Getting "Cannot read property 'password' of undefined" when calling /api/login

[Pi] Analyzing the error...

Tool Call: fase_debug_error
  Parameters:
    error_message: "Cannot read property 'password' of undefined"
    file_path: "src/routes/auth.ts"
    endpoint: "/api/login"
```

### Root Cause Analysis

```
[Pi] ✓ Root cause identified

Issue: Missing null check for user lookup
Location: src/routes/auth.ts:45

Problem Code:
  const user = await User.findByEmail(email);
  const valid = await comparePassword(password, user.password);  // ← user can be null

Fix:
  const user = await User.findByEmail(email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const valid = await comparePassword(password, user.password);
```

### Apply Fix

```
[Pi] Applying fix...

Tool Call: fase_apply_fix
  Parameters:
    file_path: "src/routes/auth.ts"
    line_number: 45
    fix_type: "null_check"

[Pi] ✓ Fix applied
  - Added null check in src/routes/auth.ts
  - Test added for null user case
  - Committed: "fix: add null check for user lookup"

[Pi] Verification running...

[Pi] ✓ Fix verified - login endpoint now handles missing users correctly
```

---

## Step 5: Complete Remaining Tasks

### Continue Execution

```
[User] Continue with the remaining tasks.

[Pi] Resuming execution...

[Pi] Task 3: Implement password hashing middleware
[Pi] Task 4: Add JWT token generation
[Pi] Task 5: Create login/logout UI components
[Pi] Task 6: Add authentication tests

[Pi] ✓ All tasks completed!

┌─ Execution Summary ─────────┐
│ Tasks Completed: 6/6 (100%)│
│ Time Elapsed: 4.5 hours    │
│ Files Modified: 12         │
│ Commits: 8                 │
│ Checkpoints: 3             │
│ Tests Added: 15            │
│ Quality Score: 9.2/10      │
└────────────────────────────┘
```

---

## Step 6: Final Verification

### Complete Verification

```
[Pi] Running final verification...

/fase:verify --full

[Pi] ✓ Final verification complete

┌─ Final Report ─────────────┐
│ Status: ✅ READY FOR DEPLOY│
│                            │
│ All Tasks: Complete        │
│ Code Quality: 9.2/10       │
│ Test Coverage: 92%         │
│ Documentation: Complete      │
│ Security: Passed           │
│                            │
│ Artifacts:                 │
│ - PLANO.md                 │
│ - SUMARIO.md               │
│ - 8 Git commits            │
└────────────────────────────┘
```

---

## Summary

### Session Timeline

```
00:00 - Planning (Planejador)
        └── Generated 6-task plan
        
00:15 - Execution Started (Executor)
        ├── Task 1: User model ✓
        ├── Task 2: API endpoints ✓
        └── Checkpoint created
        
00:45 - Verification (Verificador)
        ├── Quality checks
        ├── Issues identified
        └── Tests added
        
01:30 - Debugging (Depurador)
        ├── Error analyzed
        ├── Root cause found
        └── Fix applied & verified
        
02:00 - Execution Continued
        ├── Task 3: Password hashing ✓
        ├── Task 4: JWT tokens ✓
        ├── Task 5: UI components ✓
        └── Task 6: Tests ✓
        
04:30 - Final Verification
        └── Ready for deployment
```

### Key Commands Used

| Command | Skill | Purpose |
|---------|-------|---------|
| `/fase:planejador` | Planejador | Create execution plan |
| `/fase:execute` | Executor | Execute plan tasks |
| `/fase:verify` | Verificador | Check code quality |
| `/fase:debug` | Depurador | Fix errors |
| `/fase:rollback` | Executor | Revert to checkpoint |

### Tools Invoked

- `fase_validate_plan` - Validate plan structure
- `fase_analyze_dependencies` - Check task dependencies
- `fase_execute_task` - Execute individual tasks
- `fase_verify_quality` - Check code quality
- `fase_debug_error` - Analyze errors
- `fase_apply_fix` - Apply fixes

---

## Next Steps

After this session, you can:

1. **Review artifacts:**
   - Check `PLANO.md` for the complete plan
   - Review `SUMARIO.md` for execution summary
   - View git history for all commits

2. **Deploy:**
   - Run deployment pipeline
   - Monitor for issues
   - Collect feedback

3. **Iterate:**
   - Plan additional features
   - Use `/fase:roadmap` for long-term planning

---

**Session Complete!** 🎉

This example demonstrated the complete FASE workflow within Pi:
- Planning with structured task breakdown
- Execution with checkpoint tracking
- Quality verification with feedback loops
- Debugging with systematic error analysis

All while maintaining atomic commits and clear documentation.

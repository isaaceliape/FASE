# Pi Provider Manual Test Scenarios

This document provides comprehensive manual testing procedures for FASE Pi skills. These scenarios should be executed before release to ensure quality.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Skill Loading Tests](#skill-loading-tests)
3. [Individual Skill Tests](#individual-skill-tests)
   - [fase-planejador](#fase-planejador)
   - [fase-executor](#fase-executor)
   - [fase-verificador](#fase-verificador)
   - [fase-depurador](#fase-depurador)
   - [fase-pesquisador-fase](#fase-pesquisador-fase)
   - [fase-pesquisador-projeto](#fase-pesquisador-projeto)
4. [Cross-Skill Integration Tests](#cross-skill-integration-tests)
5. [Error Handling Tests](#error-handling-tests)
6. [UI Component Tests](#ui-component-tests)
7. [Performance Tests](#performance-tests)
8. [Regression Tests](#regression-tests)

---

## Prerequisites

### Environment Setup

```bash
# 1. Verify Node.js version
node --version  # Should be 18+

# 2. Verify FASE installation
npm list fase-ai

# 3. Verify Pi installation
pi --version

# 4. Navigate to test project
cd /Users/isaaceliape/repos/FASE

# 5. Start pi
pi
```

### Pre-Test Checklist

- [ ] Node.js 18+ installed
- [ ] FASE 5.0+ installed
- [ ] Pi installed and accessible
- [ ] Test project has valid FASE structure
- [ ] All 5 core FASE agent files present in `agentes/`
- [ ] Skills directory exists at `.pi/skills/`

---

## Skill Loading Tests

### Test 1.1: All Skills Load Without Errors

**Objective:** Verify all 13 FASE skills load successfully in Pi.

**Steps:**
1. Start pi in FASE project directory
2. For each skill, invoke the command:
   ```
   /fase:planejador
   /fase:executor
   /fase:verificador
   /fase:debug
   /fase:research-fase
   /fase:research-project
   /fase:architect
   /fase:audit
   /fase:map-code
   /fase:roadmap
   /fase:synthesize
   /fase:validate-plan
   /fase:verify-integration
   ```

**Expected Results:**
- [ ] Each skill loads with confirmation message
- [ ] No TypeScript compilation errors
- [ ] No extension registration errors
- [ ] UI widgets appear (if applicable)

**Pass Criteria:**
- All 13 skills load successfully
- No error messages in console

---

### Test 1.2: Skill Discovery

**Objective:** Verify skills are discoverable by Pi.

**Steps:**
1. Start fresh pi session
2. Type `/fase:` and press Tab for completion
3. Check if all fase commands appear

**Expected Results:**
- [ ] Tab completion shows all fase commands
- [ ] Commands are properly namespaced

---

## Individual Skill Tests

### fase-planejador

#### Test 2.1.1: Plan Creation Flow

**Objective:** Test complete planning workflow.

**Steps:**
1. Invoke `/fase:planejador`
2. Request: "Plan a feature to add user authentication"
3. Verify tool calls:
   - `fase_validate_plan` should be called
   - `fase_analyze_dependencies` should be called
4. Verify output:
   - Plan structure should be generated
   - Dependencies should be mapped
   - Widget should display status

**Expected Results:**
```
✓ FASE Planejador skill loaded
✓ Plan validation complete
✓ Dependency analysis complete

PLANO.md created with:
- Phase name
- Task list
- Dependencies
- Estimates
```

**Pass Criteria:**
- [ ] Plan file created successfully
- [ ] All tools execute without errors
- [ ] Widget displays correct status

---

#### Test 2.1.2: Plan Validation

**Objective:** Test plan validation functionality.

**Steps:**
1. Create a test PLANO.md with intentional errors:
   - Missing required frontmatter fields
   - Circular dependencies
   - Invalid task structure
2. Invoke validation: `/fase:planejador validate`
3. Check error reporting

**Expected Results:**
- [ ] Validation errors detected
- [ ] Clear error messages provided
- [ ] Suggestions for fixes given

---

### fase-executor

#### Test 2.2.1: Task Execution

**Objective:** Test task execution with checkpoint tracking.

**Prerequisites:**
- Valid PLANO.md exists
- Git repository initialized

**Steps:**
1. Invoke `/fase:executor`
2. Select task to execute
3. Verify execution flow:
   - Pre-execution checks
   - Task execution
   - Checkpoint creation
   - Post-execution verification

**Expected Results:**
```
✓ Task execution started
✓ Pre-checks passed
✓ Changes applied
✓ Git commit created: "feat: ..."
✓ Checkpoint saved: checkpoint-001
✓ Task completed
```

**Pass Criteria:**
- [ ] Task executes successfully
- [ ] Git commit created
- [ ] Checkpoint saved
- [ ] Progress widget updates

---

#### Test 2.2.2: Rollback Functionality

**Objective:** Test checkpoint rollback.

**Steps:**
1. Execute a task
2. Create checkpoint
3. Execute another task
4. Invoke rollback: `/fase:rollback checkpoint-001`
5. Verify state restoration

**Expected Results:**
- [ ] Git reset to checkpoint commit
- [ ] Files restored to previous state
- [ ] Rollback confirmation displayed

---

#### Test 2.2.3: Deviation Handling

**Objective:** Test automatic deviation handling.

**Steps:**
1. Start executing a plan
2. Manually modify a file that the plan will change
3. Continue execution
4. Verify deviation detection and handling

**Expected Results:**
- [ ] Deviation detected
- [ ] User notified of conflict
- [ ] Options provided: abort, merge, or overwrite

---

### fase-verificador

#### Test 2.3.1: Quality Verification

**Objective:** Test code quality verification.

**Prerequisites:**
- Project with code files
- Some files with known issues

**Steps:**
1. Invoke `/fase:verificador`
2. Request quality check: "Verify code quality for src/ directory"
3. Verify tool calls:
   - `fase_verify_quality` should be called
   - `fase_check_coverage` should be called

**Expected Results:**
```
✓ Quality verification complete

Quality Report:
├── Code Quality: 8.5/10
├── Test Coverage: 75%
├── Documentation: Complete
└── Issues Found: 3
    ⚠️ Low test coverage in auth.ts
    ⚠️ Missing JSDoc in utils.ts
    ✓ No security issues
```

**Pass Criteria:**
- [ ] Quality metrics calculated
- [ ] Issues identified correctly
- [ ] Report displayed in UI widget

---

#### Test 2.3.2: Spec Validation

**Objective:** Test specification adherence validation.

**Steps:**
1. Create implementation that deviates from spec
2. Invoke: `/fase:verificador specs`
3. Verify spec violations detected

**Expected Results:**
- [ ] Spec violations identified
- [ ] Specific deviations documented
- [ ] Recommendations provided

---

### fase-depurador

#### Test 2.4.1: Error Analysis

**Objective:** Test systematic error debugging.

**Prerequisites:**
- Code with intentional error

**Steps:**
1. Create file with error:
   ```javascript
   // src/test-error.js
   function divide(a, b) {
     return a / b;  // Will fail if b is 0
   }
   divide(10, 0);  // Division by zero
   ```
2. Invoke `/fase:debug`
3. Provide error: "Division by zero error"
4. Verify analysis

**Expected Results:**
```
✓ Error analysis complete

Issue: Division by zero
Location: src/test-error.js:4
Root Cause: Missing parameter validation

Suggested Fix:
function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}
```

**Pass Criteria:**
- [ ] Root cause identified
- [ ] Location pinpointed
- [ ] Fix suggested

---

#### Test 2.4.2: Fix Application

**Objective:** Test automatic fix application.

**Steps:**
1. Analyze error as in Test 2.4.1
2. Request fix application
3. Verify fix applied correctly

**Expected Results:**
- [ ] Fix applied to file
- [ ] Tests pass after fix
- [ ] Commit created with fix

---

### fase-pesquisador-fase

#### Test 2.5.1: Framework Research

**Objective:** Test FASE framework knowledge queries.

**Steps:**
1. Invoke `/fase:research-fase`
2. Ask: "How do I create a new FASE agent?"
3. Verify response includes:
   - Agent file structure
   - Required frontmatter
   - Best practices

**Expected Results:**
- [ ] Accurate FASE information provided
- [ ] Links to relevant documentation
- [ ] Code examples included

---

### fase-pesquisador-projeto

#### Test 2.6.1: Project Structure Analysis

**Objective:** Test project structure research.

**Steps:**
1. Invoke `/fase:research-project`
2. Request: "Analyze this project's architecture"
3. Verify analysis includes:
   - Directory structure
   - Key files
   - Dependencies
   - Architecture patterns

**Expected Results:**
```
✓ Project analysis complete

Project Structure:
├── src/
│   ├── models/       (3 files)
│   ├── routes/       (5 files)
│   └── utils/        (2 files)
├── tests/
│   └── unit/         (8 files)
└── docs/             (4 files)

Architecture: MVC pattern
Framework: Express.js
Database: PostgreSQL
Key Dependencies:
- express 4.x
- pg 8.x
- jest 29.x
```

**Pass Criteria:**
- [ ] Structure accurately mapped
- [ ] Dependencies identified
- [ ] Patterns recognized

---

## Cross-Skill Integration Tests

### Test 3.1: Plan → Execute → Verify Workflow

**Objective:** Test end-to-end workflow using multiple skills.

**Steps:**
1. `/fase:planejador` - Create plan
2. `/fase:executor` - Execute first 2 tasks
3. `/fase:verificador` - Verify quality
4. Check artifacts:
   - PLANO.md exists
   - SUMARIO.md updated
   - Git commits created

**Expected Results:**
- [ ] All skills work together
- [ ] State maintained between skills
- [ ] Artifacts created correctly

---

### Test 3.2: Research → Plan → Execute

**Objective:** Test research-driven planning.

**Steps:**
1. `/fase:research-project` - Analyze codebase
2. `/fase:planejador` - Create plan based on findings
3. `/fase:executor` - Execute plan

**Expected Results:**
- [ ] Research informs planning
- [ ] Plan reflects project structure
- [ ] Execution follows plan

---

## Error Handling Tests

### Test 4.1: Invalid Plan File

**Objective:** Test handling of malformed plan.

**Steps:**
1. Create invalid PLANO.md:
   ```yaml
   ---
   # Missing required fields
   invalid: yaml: content
   ---
   ```
2. Try to execute: `/fase:executor`

**Expected Results:**
- [ ] Error detected gracefully
- [ ] Clear error message shown
- [ ] Recovery options provided

---

### Test 4.2: Missing Dependencies

**Objective:** Test handling of missing files.

**Steps:**
1. Delete CLAUDE.md
2. Invoke any FASE skill

**Expected Results:**
- [ ] Warning about missing context
- [ ] Skill continues with defaults
- [ ] Suggestion to create missing file

---

### Test 4.3: Git Not Initialized

**Objective:** Test behavior without git.

**Steps:**
1. Create temp directory without git
2. Run: `/fase:executor`

**Expected Results:**
- [ ] Error about missing git
- [ ] Instruction to initialize git
- [ ] Graceful exit

---

## UI Component Tests

### Test 5.1: Widget Rendering

**Objective:** Test UI widget display.

**Steps:**
1. Invoke skill with widgets:
   ```
   /fase:planejador
   /fase:executor
   /fase:verificador
   ```
2. Verify widgets appear:
   - Status widget
   - Progress widget
   - Results widget

**Expected Results:**
- [ ] Widgets render correctly
- [ ] Content updates dynamically
- [ ] No rendering errors

---

### Test 5.2: Status Indicators

**Objective:** Test status indicator updates.

**Steps:**
1. Start long-running task
2. Observe status indicator
3. Verify status changes:
   - "Processing..."
   - "Complete"
   - Or "Error" if applicable

**Expected Results:**
- [ ] Status updates in real-time
- [ ] Final status accurate

---

## Performance Tests

### Test 6.1: Skill Load Time

**Objective:** Measure skill loading performance.

**Steps:**
1. Start fresh pi session
2. Time the load: `/fase:planejador`

**Expected Results:**
- [ ] Load time < 3 seconds
- [ ] No timeout errors

---

### Test 6.2: Large Plan Handling

**Objective:** Test with large plan file.

**Steps:**
1. Create PLANO.md with 50+ tasks
2. Validate: `/fase:planejador validate`
3. Execute: `/fase:executor`

**Expected Results:**
- [ ] Validation completes in < 10 seconds
- [ ] No memory errors
- [ ] Progress indicators work

---

## Regression Tests

### Test 7.1: Existing Providers Unchanged

**Objective:** Verify pi changes don't affect other providers.

**Steps:**
1. Test with Claude provider
2. Test with OpenCode provider
3. Verify normal operation

**Expected Results:**
- [ ] Claude provider works normally
- [ ] OpenCode provider works normally
- [ ] No pi-specific code in other providers

---

### Test 7.2: Backward Compatibility

**Objective:** Verify old FASE projects still work.

**Steps:**
1. Create project with old FASE structure
2. Run standard FASE commands
3. Verify no errors

**Expected Results:**
- [ ] Old projects work normally
- [ ] No breaking changes

---

## Test Execution Checklist

### Pre-Release Testing

- [ ] All Skill Loading Tests (1.1, 1.2)
- [ ] All Individual Skill Tests (2.x)
- [ ] All Cross-Skill Integration Tests (3.x)
- [ ] All Error Handling Tests (4.x)
- [ ] All UI Component Tests (5.x)
- [ ] All Performance Tests (6.x)
- [ ] All Regression Tests (7.x)

### Sign-Off Criteria

**Ready for Release:**
- All tests pass OR
- Known issues documented in release notes
- No critical/blocker bugs
- Performance acceptable
- Documentation complete

---

## Issue Tracking

### Bug Report Template

When filing bugs found during testing:

```markdown
**Test ID:** (e.g., 2.1.1)
**Severity:** (Critical/High/Medium/Low)
**Environment:** (OS, Node version, Pi version)

**Steps to Reproduce:**
1. ...
2. ...

**Expected Result:**
...

**Actual Result:**
...

**Error Message:**
```
...
```

**Screenshots:** (if applicable)

**Additional Context:**
...
```

---

## Appendix

### Quick Command Reference

```bash
# Start pi with FASE skills
pi --skill .pi/skills/fase-planejador

# Run specific tests
npm test -- test/providers/pi/skills-integration.test.cjs

# Check skill loading
pi --list-skills

# Debug mode
pi --verbose
```

### Test Data

Sample files for testing available in:
- `test/fixtures/pi/`

---

**Last Updated:** 2026-05-01  
**Version:** 1.0  
**Status:** Ready for Testing

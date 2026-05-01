---
name: fase-verificador
description: Validates implementation completeness against specifications, quality standards, and success criteria
keywords: [verification, quality assurance, validation, code quality, testing]
version: 1.0.0
author: FASE Framework
tags: [core-agent, verification, qa]
---

# FASE Verificador Skill

## When to Use This Skill

Use **fase-verificador** when you need to:
- Validate that implementations meet specifications
- Check code quality metrics and standards
- Verify test coverage and test results
- Check documentation completeness
- Validate against must_haves from plans
- Generate verification reports (VERIFICACAO.md)
- Identify gaps for gap-closure planning

This skill is the third step in the FASE execution cycle:
```
Planejador (planning) → Executor (execution) → Verificador (verification)
```

## Key Concepts

### Specification Validation

Each PLANO.md contains **must_haves** - observable truths that must be verifiable:

```yaml
must_haves:
  truths:
    - "User can see posts"
    - "User can create post"
    - "Posts persist after refresh"
  artifacts:
    - path: "www/src/components/PostList.tsx"
      provides: "Renders list of posts"
    - path: "prisma/schema.prisma"
      provides: "Post model definition"
  key_links:
    - from: "PostList.tsx"
      to: "/api/posts"
      pattern: "fetch.*api/posts"
```

Verificador validates each truth is **observable and testable**.

### Gap Detection

When a truth fails verification, it's a **gap** requiring correction:

```json
{
  "truth": "User can create post",
  "status": "FAILED",
  "reason": "POST /api/posts returns 500",
  "severity": "blocker",
  "artifacts_affected": ["www/src/api/posts/route.ts"],
  "requires_gap_closure": true
}
```

Gaps become input to **gap-closure planning** (new PLANO for fixes).

### Quality Dimensions

Verification checks across multiple dimensions:

**Functionality** - Does it work as specified?
- Execute test cases
- Verify observable behaviors
- Check error handling

**Quality** - Does it meet standards?
- Code style and conventions
- Test coverage (target >80%)
- Type safety (no `any` types)
- Documentation

**Security** - Is it safe?
- Authentication/authorization
- Input validation
- No secrets in code
- OWASP compliance

**Performance** - Is it fast enough?
- Response times acceptable?
- Database queries optimized?
- No N+1 queries?

## Workflow Steps

### 1. Load Verification Context

```
Read: SUMARIO-NN.md             (Execution summary)
Read: PLANO-NN.md               (Plan with must_haves)
Read: ESTADO.md                 (Project state)
Read: Test results              (npm test, pytest, etc.)
Analyze: Code in files_modified (From SUMARIO)
```

**Result:** Understanding of what was executed and what to verify.

### 2. Extract Verification Points

From PLANO.md's must_haves, extract testable criteria:

**Truths to verify:**
- "User can see posts" → Run app, navigate, check UI displays posts

**Artifacts to check:**
- "Post model exists" → grep "model Post" prisma/schema.prisma

**Links to test:**
- "UI calls API" → Check fetch in component, API path correct

**Result:** Checklist of verifiable items.

### 3. Execute Verification

For each verification point:

```
1. Determine verification method:
   - Automated test? (npm test)
   - Code inspection? (grep, static analysis)
   - Manual behavior? (app runtime check)
   - API contract? (curl request)

2. Execute verification:
   - Run test command
   - Collect output/results
   - Record pass/fail

3. Evaluate result:
   - Pass → mark verified
   - Fail → identify root cause → create gap
```

### 4. Collect Quality Metrics

Beyond must_haves, measure quality:

```
Test Coverage: npm test -- --coverage
  Target: >80%
  Actual: 75%
  Status: Below target

Code Quality: npm run lint
  Errors: 2 (error severity)
  Warnings: 5 (warn severity)
  Status: Has blocking issues

Type Safety: npm run typecheck
  Any types: 0
  Type errors: 0
  Status: Fully typed

Documentation: Check README, JSDoc
  API docs: Present
  Examples: Present
  Status: Complete
```

### 5. Create Gap Reports

For failures, create structured gap information:

```yaml
gap:
  truth: "User can create post"
  status: "FAILED"
  reason: "POST endpoint returns 500"
  root_cause: "Missing validation causes unhandled error"
  severity: "blocker"
  artifacts_affected: [www/src/api/posts/route.ts]
  requires_gap_closure: true
  recommended_fix: "Add input validation and error handling"
```

### 6. Generate Verification Report (VERIFICACAO.md)

```markdown
---
phase: XX
plan: NN
status: passed|partial|failed
verified_truths: N/M
verified_artifacts: N/M
verified_links: N/M
gaps_found: N
---

## Summary
N/M must_haves verified
Gaps: [list]
Quality: [metrics]

## Verified Truths
✓ User can see posts
✓ User can create post (with gap)
✗ Posts persist after refresh

## Quality Report
Code Coverage: 75% (target 80%) ⚠️
Type Safety: Fully typed ✓
Performance: Response time 145ms (target 200ms) ✓

## Gaps Requiring Closure
Gap 1: POST endpoint returns 500 [blocker]
Gap 2: Cache missing on repeat requests [medium]

## Next Steps
Gap-closure PLANO recommended for 2 gaps
```

### 7. Determine Next Phase

Based on verification results:

**All passed (status: passed):**
```
Phase complete → Move to next phase
Verificador exits → New phase begins
```

**Some gaps found (status: partial):**
```
Create PLANO for gap-closure
Executor runs gap-closure plan
Verificador re-validates
```

**Many gaps or blockers (status: failed):**
```
Plan needs revision
Recommend re-planning phase
Consider rollback
```

## Tools Available

### fase_verify_quality

Check code quality metrics.

**Parameters:**
```typescript
{
  files?: string[]        // Files to check (default: all modified)
  dimensions?: string[]   // Quality dimensions: coverage, type-safety, security
}
```

**Returns:**
```json
{
  "coverage": {"actual": 75, "target": 80},
  "type_safety": {"any_count": 0, "errors": 0},
  "security": {"issues": []},
  "summary": "Coverage below target"
}
```

### fase_check_test_coverage

Validate test coverage.

**Parameters:**
```typescript
{
  command: string         // Test command to run
  target_percentage: number
}
```

**Returns:**
```json
{
  "coverage_percentage": 78,
  "target": 80,
  "status": "below_target",
  "report": "..."
}
```

### fase_validate_specification

Validate against must_haves.

**Parameters:**
```typescript
{
  plan_path: string
  results_summary: object
}
```

**Returns:**
```json
{
  "truths_verified": 5,
  "truths_total": 7,
  "artifacts_verified": 4,
  "gaps": [...]
}
```

### fase_generate_report

Generate verification report.

**Parameters:**
```typescript
{
  verification_data: object
  include_recommendations: boolean
}
```

**Returns:**
```json
{
  "report_path": "VERIFICACAO-NN.md",
  "status": "passed|partial|failed",
  "gaps_requiring_closure": 2
}
```

## Commands Reference

### /fase:verificador

Main verification command.

**Usage:**
```
/fase:verificador start      # Start verification
/fase:verificador gaps       # Show gaps
/fase:verificador metrics    # Show quality metrics
/fase:verificador report     # Generate report
```

### /fase:verificador-help

Display help.

## Best Practices

### Verify All Dimensions

Don't just check functionality - also verify quality, security, performance.

### Be Specific About Gaps

"POST endpoint broken" → "POST /api/posts returns 500 with error 'TypeError: Cannot read property x'"

### Create Testable Artifacts

If must_have isn't testable, gap-closure can't fix it. Make must_haves observable.

### Track Severity

Gap severity matters:
- **blocker**: Breaks functionality, prevents use
- **critical**: Violates security or core requirement
- **major**: Significant issue, affects user
- **minor**: Nice to have, polish

---

**Skill Version:** 1.0.0  
**Last Updated:** 2026-05-01  
**Status:** Production Ready

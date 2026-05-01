---
name: fase-auditor-nyquist
description: Performs code quality auditing based on Nyquist stability criteria
keywords: [auditing, code-quality, stability, metrics]
version: 1.0.0
author: FASE Framework
tags: [auditing, quality-assurance, read-only]
---

# FASE Auditor Nyquist Skill

## When to Use This Skill

Use **fase-auditor-nyquist** when you need to:
- Audit code quality
- Assess system stability
- Identify quality issues
- Generate audit reports
- Measure code metrics
- Find performance bottlenecks

## Workflow Steps

### 1. Code Analysis
- Scan codebase
- Calculate metrics
- Identify patterns
- Detect issues

### 2. Stability Assessment
- Apply Nyquist criteria
- Check for oscillations
- Validate convergence
- Measure damping

### 3. Report Generation
- Document findings
- List issues by severity
- Provide recommendations
- Score overall quality

## Tools Available

### fase_audit_code
Audit code quality.

**Parameters:**
```typescript
{
  project_root: string
  focus_area?: string
}
```

### fase_calculate_metrics
Calculate code metrics.

**Parameters:**
```typescript
{
  target_files?: string[]
}
```

### fase_identify_bottlenecks
Find performance bottlenecks.

**Parameters:**
```typescript
{
  analysis_type: string
}
```

### fase_generate_audit_report
Generate audit report.

**Parameters:**
```typescript
{
  issues: string[]
  recommendations: string[]
}
```

## Command Reference

### /fase:auditor-nyquist
Run code audit.

---

**Skill Version:** 1.0.0  
**Status:** Production Ready (Read-Only)

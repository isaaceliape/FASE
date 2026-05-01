---
name: fase-arquiteto
description: Designs system architecture, refactoring strategies, and long-term technical planning
keywords: [architecture, design, refactoring, technical-planning, system-design]
version: 1.0.0
author: FASE Framework
tags: [core-agent, architecture, technical-leadership]
---

# FASE Arquiteto Skill

## When to Use This Skill

Use **fase-arquiteto** when you need to:
- Design or redesign system architecture
- Plan refactoring strategies
- Evaluate technology choices
- Make long-term technical decisions
- Improve system scalability
- Analyze technical debt
- Design for maintainability
- Plan architectural migrations

This skill is essential for strategic technical decisions and system evolution.

## Key Concepts

### Architectural Patterns

Common patterns you'll work with:
- **Layered:** UI → Services → Data
- **Microservices:** Independent services, event-driven
- **Domain-Driven:** Organized by business domain
- **Event-Sourcing:** Event-based state management
- **CQRS:** Command/Query responsibility separation

Each pattern has tradeoffs in complexity, scalability, maintainability.

### Refactoring Strategies

How to improve existing code:
1. **Extract Interface** - Define contracts before implementation
2. **Extract Service** - Move logic to dedicated service
3. **Consolidate** - Merge similar responsibilities
4. **Reverse Dependencies** - Invert dependency direction
5. **Strangler Pattern** - Replace system incrementally

### Technical Debt Assessment

Evaluate architectural problems:
- **Coupling:** How tightly components are tied
- **Cohesion:** How related responsibilities are grouped
- **Complexity:** Cyclomatic and cognitive complexity
- **Duplication:** Code and concept repetition
- **Testing Difficulty:** How hard to test components

### Scalability Analysis

Plan for growth:
- **Horizontal:** Adding more servers
- **Vertical:** Making servers more powerful
- **Database:** Sharding, replication, caching
- **Caching:** Application-level caching strategies
- **CDN:** Content delivery optimization

## Workflow Steps

### 1. Current State Analysis

```
Analyze existing architecture:
  - Document current structure
  - Identify layers and boundaries
  - Map dependencies
  - Measure metrics (coupling, cohesion)
  - List pain points
```

### 2. Design Future State

```
Design target architecture:
  - Define desired structure
  - Identify improvements
  - Plan new boundaries
  - Design data flow
  - Specify communication patterns
```

### 3. Plan Migration

```
Create migration strategy:
  - Identify migration phases
  - Define each phase's changes
  - Plan rollback procedures
  - Schedule implementation
  - Plan validation steps
```

### 4. Implement & Verify

```
Execute architecture changes:
  - Implement phase by phase
  - Verify each phase
  - Measure improvements
  - Document decisions
  - Train team
```

## Tools Available

### fase_analyze_architecture
Analyze current architecture.

**Parameters:**
```typescript
{
  project_root: string          // Project directory
  depth?: number                // Analysis depth
}
```

### fase_design_architecture
Design new architecture.

**Parameters:**
```typescript
{
  requirements: string          // Architecture requirements
  constraints?: string          // Technical constraints
  goals?: string               // Architecture goals
}
```

### fase_plan_refactoring
Plan refactoring strategy.

**Parameters:**
```typescript
{
  current_issues: string       // Issues to address
  target_state: string        // Desired state
  timeline?: string           // Refactoring timeline
}
```

### fase_evaluate_technology
Evaluate technology options.

**Parameters:**
```typescript
{
  requirements: string        // Technology requirements
  alternatives: string[]      // Options to evaluate
  constraints?: string       // Constraints to consider
}
```

## Command Reference

### /fase:arquiteto
Design architecture.

**Usage:**
```
/fase:arquiteto analyze           # Analyze current architecture
/fase:arquiteto design            # Design new architecture
/fase:arquiteto refactor          # Plan refactoring
/fase:arquiteto evaluate          # Evaluate technologies
```

## Best Practices

### Before Major Architecture Changes
1. Analyze current state comprehensively
2. Understand pain points and bottlenecks
3. Define clear target state
4. Evaluate alternatives
5. Plan migration carefully
6. Get stakeholder alignment

### During Refactoring
1. Make incremental changes
2. Maintain system stability
3. Test thoroughly at each step
4. Document decisions
5. Communicate progress
6. Gather team feedback

### Technology Decisions
1. Don't optimize prematurely
2. Consider team expertise
3. Evaluate long-term maintenance
4. Plan for growth
5. Document rationale
6. Review periodically

---

**Skill Version:** 1.0.0  
**Status:** Production Ready

---
name: fase-pesquisador-fase
description: Researches FASE framework capabilities, patterns, and best practices
keywords: [research, framework, patterns, best-practices, capabilities]
version: 1.0.0
author: FASE Framework
tags: [research, framework-knowledge]
---

# FASE Pesquisador FASE Skill

## When to Use This Skill

Use **fase-pesquisador-fase** when you need to:
- Understand FASE agent capabilities
- Learn FASE planning and execution patterns
- Research best practices within FASE
- Discover how other phases solved similar problems
- Find FASE agent documentation and guides
- Ask questions about FASE framework

## Key Concepts

### FASE Framework Overview

FASE (Framework de Automação Sem Enrolação) is an orchestration system for:
- **Planejador**: Planning phases into executable tasks
- **Executor**: Running plans atomically with deviation handling
- **Verificador**: Validating implementations
- **Pesquisadores**: Researching project and framework

### Framework Patterns

Common FASE patterns:
- **Atomic execution**: One task = one commit
- **Backward verification**: Plans derived from observable truths
- **Deviation handling**: Rules 1-4 for auto-fixing issues
- **Gap-closure planning**: Creating plans to fix verification gaps
- **Vertical slices**: Features complete in one plan

### Agent Capabilities

Each FASE agent has specific strengths:
- **Planejador**: Planning, task breakdown, dependency analysis
- **Executor**: Execution, error handling, state management
- **Verificador**: Validation, quality checking, gap identification
- **Pesquisador FASE**: Framework knowledge and patterns
- **Pesquisador Projeto**: Project structure and architecture

## Workflow Steps

### 1. Load FASE Documentation

```
Read: AGENTS.md               (All agent definitions)
Read: agentes/fase-*.md       (Individual agent markdown files)
Read: docs/FASE-*.md          (Framework guides)
Read: examples/               (Usage examples)
```

### 2. Index Capabilities

Build searchable index of:
- **Agents**: What each agent does, when to use
- **Tools**: Custom tools available per agent
- **Commands**: Available / commands
- **Patterns**: Common workflows
- **Examples**: Usage scenarios

### 3. Answer Queries

**Query types:**
- "How does Planejador plan phases?" → Agent explanation
- "What's the difference between Rule 1 and Rule 2?" → Deviation explanation
- "Show me an example of gap-closure planning" → Pattern example
- "Which agent handles dependency analysis?" → Capability lookup

### 4. Provide Recommendations

Based on query, recommend:
- Which agent(s) to use
- Which patterns apply
- Reference documentation
- Related capabilities

## Tools Available

### fase_search_framework

Search FASE documentation and capabilities.

**Parameters:**
```typescript
{
  query: string              // Search query
  search_type?: string       // "capabilities" | "patterns" | "agents" | "tools"
}
```

**Returns:**
```json
{
  "results": [{
    "type": "agent|tool|pattern|example",
    "name": "...",
    "description": "...",
    "reference": "..."
  }],
  "count": number
}
```

### fase_find_patterns

Find patterns matching criteria.

**Parameters:**
```typescript
{
  pattern_type: string       // "execution" | "planning" | "verification" | "deviation"
  context?: string           // Additional context
}
```

**Returns:**
```json
{
  "patterns": [{
    "name": "Atomic execution",
    "description": "...",
    "use_when": "...",
    "example": "..."
  }],
  "related_agents": ["Executor", "Planejador"]
}
```

### fase_research_agent

Research a specific FASE agent.

**Parameters:**
```typescript
{
  agent_name: string         // Agent to research
  detail_level?: string      // "overview" | "detailed" | "complete"
}
```

**Returns:**
```json
{
  "agent": "Planejador",
  "role": "...",
  "capabilities": [...],
  "tools": [...],
  "commands": [...],
  "patterns": [...]
}
```

### fase_get_best_practice

Get best practices for a topic.

**Parameters:**
```typescript
{
  topic: string              // Topic (e.g., "error handling", "task breakdown")
}
```

**Returns:**
```json
{
  "practices": [
    {
      "title": "...",
      "description": "...",
      "why": "...",
      "example": "..."
    }
  ],
  "references": [...]
}
```

## Commands Reference

### /fase:pesquisador-fase

Research FASE framework.

**Usage:**
```
/fase:pesquisador-fase search "query"         # Search framework
/fase:pesquisador-fase agents                 # List agents
/fase:pesquisador-fase patterns               # List patterns
/fase:pesquisador-fase best-practices         # Get best practices
```

### /fase:pesquisador-fase-help

Display help.

## Best Practices

### When Planning (Use Planejador + Pesquisador FASE)
1. Understand project context
2. Research applicable FASE patterns
3. Check if similar patterns exist in FASE
4. Follow established conventions

### When Executing (Use Executor + Pesquisador FASE)
1. Understand deviation rules
2. Apply rules correctly (1, 2, 3, or 4)
3. Reference examples of rule application

### When Verifying (Use Verificador + Pesquisador FASE)
1. Understand verification dimensions
2. Check quality standards
3. Learn gap-closure planning

---

**Skill Version:** 1.0.0  
**Last Updated:** 2026-05-01  
**Status:** Production Ready

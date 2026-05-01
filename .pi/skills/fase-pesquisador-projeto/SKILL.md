---
name: fase-pesquisador-projeto
description: Analyzes and researches project structure, dependencies, architecture, and technical stack
keywords: [research, project-analysis, architecture, dependencies, tech-stack]
version: 1.0.0
author: FASE Framework
tags: [research, project-knowledge]
---

# FASE Pesquisador Projeto Skill

## When to Use This Skill

Use **fase-pesquisador-projeto** when you need to:
- Understand project structure and organization
- Map dependencies and module relationships
- Learn project architecture and design patterns
- Discover tech stack and framework usage
- Analyze how code is organized
- Find existing patterns and conventions
- Research similar implementations in the project

## Key Concepts

### Project Structure

Understanding how project is organized:

```
project/
├── src/
│   ├── components/     (React/UI components)
│   ├── api/            (API endpoints)
│   ├── lib/            (Utilities and helpers)
│   ├── models/         (Data models)
│   └── types/          (TypeScript types)
├── tests/              (Test files)
├── docs/               (Documentation)
└── config/             (Configuration)
```

Each part serves a function in the architecture.

### Dependency Analysis

Understanding how modules relate:

```
components/Login.tsx
  ├─ imports: utils/auth
  ├─ imports: types/User
  └─ calls: /api/auth/login

types/User.ts
  └─ (standalone - no imports)

utils/auth.ts
  ├─ imports: types/User
  └─ imports: lib/crypto
```

Creating dependency graphs helps understand data flow and identify tight coupling.

### Architecture Patterns

Common patterns found in projects:
- **Layered**: UI → Services → Data
- **Domain-driven**: Features organized by domain
- **Component-based**: Reusable component libraries
- **Monolithic**: Everything in one codebase
- **Microservices**: Separate services per function

### Tech Stack

Technologies used in the project:
- **Language**: TypeScript, Python, Go, etc.
- **Framework**: React, Vue, Next.js, etc.
- **Database**: PostgreSQL, MongoDB, etc.
- **Build**: Webpack, Vite, Next.js, etc.
- **Testing**: Jest, Pytest, etc.

## Workflow Steps

### 1. Scan Project Structure

```
Read: package.json / pyproject.toml   (Dependencies)
Read: tsconfig.json / setup.cfg       (Configuration)
Read: Directory structure             (Organization)
Grep: import statements               (Dependencies)
```

### 2. Build Dependency Graph

```
For each source file:
  1. Extract imports/requires
  2. Map module → module relationships
  3. Identify circular dependencies
  4. Calculate depth/complexity
  
Result: Directed graph of module dependencies
```

### 3. Analyze Architecture

```
Patterns detected:
  - Layered architecture (3 layers found)
  - Domain-driven organization (5 domains)
  - Monolithic codebase (all in one repo)
  
Metrics:
  - Code complexity: 45% of modules >20 LOC
  - Coupling: 12 modules with >5 dependencies
  - Cohesion: 3 tightly-coupled modules
```

### 4. Document Findings

```
- Tech stack used
- Architecture pattern
- Key dependencies
- Problematic areas
- Improvement opportunities
```

## Tools Available

### fase_analyze_structure

Analyze project structure.

**Parameters:**
```typescript
{
  root_path: string          // Project root
  depth?: number             // How deep to analyze
}
```

**Returns:**
```json
{
  "structure": {...},
  "file_count": number,
  "directories": [...],
  "patterns": [...]
}
```

### fase_map_dependencies

Build dependency graph.

**Parameters:**
```typescript
{
  source_path?: string       // Start directory
  include_external?: boolean // Include npm/pip packages?
}
```

**Returns:**
```json
{
  "graph": {...},
  "circular_dependencies": [...],
  "complexity_score": number,
  "metrics": {...}
}
```

### fase_research_architecture

Analyze architecture pattern.

**Parameters:**
```typescript
{
  project_root: string
}
```

**Returns:**
```json
{
  "pattern": "layered|domain-driven|monolithic|...",
  "layers": [...],
  "description": "...",
  "metrics": {...}
}
```

### fase_research_tech_stack

Discover tech stack.

**Parameters:**
```typescript
{
  project_root: string
  include_versions?: boolean
}
```

**Returns:**
```json
{
  "language": "TypeScript",
  "frameworks": ["React", "Next.js"],
  "database": "PostgreSQL",
  "build_tool": "Webpack",
  "test_framework": "Jest",
  "packages": {...}
}
```

## Commands Reference

### /fase:pesquisador-projeto

Research project.

**Usage:**
```
/fase:pesquisador-projeto analyze           # Analyze structure
/fase:pesquisador-projeto dependencies      # Map dependencies
/fase:pesquisador-projeto architecture      # Analyze architecture
/fase:pesquisador-projeto tech-stack        # Show tech stack
```

## Best Practices

### When Planning New Features
1. Research project structure
2. Find similar features in codebase
3. Understand architecture pattern
4. Follow existing conventions

### When Analyzing Dependencies
1. Map the graph
2. Identify circular dependencies
3. Find tightly-coupled modules
4. Plan refactoring if needed

### When Learning Codebase
1. Understand tech stack
2. Learn architecture pattern
3. Study key modules
4. Review existing patterns

---

**Skill Version:** 1.0.0  
**Last Updated:** 2026-05-01  
**Status:** Production Ready

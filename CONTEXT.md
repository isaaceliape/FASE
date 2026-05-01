# FASE Domain Model

## Project Overview

FASE (Framework de Automação Sem Enrolação) is a meta-prompting and context engineering system for AI coding assistants. It provides spec-driven development workflows, specialized AI agents, and state tracking for Claude Code, OpenCode, Gemini CLI, Codex, GitHub Copilot, and Qwen Code.

## Core Concepts

### Provider

An AI coding assistant runtime that FASE installs to. Each provider has its own configuration format, directory structure, and tool naming conventions.

**Supported Providers:**
- **Claude Code** — Source format, `.claude/` directory
- **OpenCode** — `.opencode/` directory, hex colors, flattened commands
- **Gemini CLI** — `.gemini/` directory, TOML commands, snake_case tools
- **Codex** — `.codex/` directory, skills with `SKILL.md`, per-agent `.toml`
- **GitHub Copilot** — `.copilot/` directory, boolean tool flags
- **Qwen Code** — `.qwen/` directory, description-only frontmatter

### Provider Converter

A module that transforms FASE content (agents, commands) from Claude format to a target provider format. Each converter implements:
- Agent conversion (`.md` files with frontmatter)
- Command conversion (may flatten hierarchy)
- Tool name mapping (e.g., `Read` → `read_file`)
- Path replacement (`~/.claude/` → provider path)

### Agent

A specialized AI assistant defined in a `.md` file with YAML frontmatter. Agents have:
- `name` — Agent identifier
- `description` — Purpose and behavior
- `allowed-tools` — Tools the agent can use
- `color` — Terminal display color (provider-specific)

### Command

A workflow operation defined in a `.md` file. Commands may be nested in directories (Claude, Gemini) or flattened (OpenCode, Copilot, Qwen).

### Skill (Codex-specific)

A Codex-specific concept: each command becomes a directory containing `SKILL.md` with a special header block.

### Conversion Context

Runtime information needed for conversion:
- `cwd` — Current working directory
- `pathPrefix` — Target directory path for path replacements

### Attribution

Git commit attribution handling applied during conversion. Replaces placeholders with provider-specific attribution strings.

## Architecture Decisions

### Provider Converter Seam

The installer uses a **ProviderConverter** interface to abstract provider differences:

```typescript
interface ProviderConverter {
  readonly name: ProviderRuntime;
  readonly dirName: string;
  
  convertAgent(content: string, context: ConversionContext): ConvertedFile;
  convertCommand(content: string, filename: string, context: ConversionContext): ConvertedFile;
  getToolMapping(): Record<string, string>;
  getPathReplacements(context: ConversionContext): { from: string; to: string }[];
}
```

**Design choices:**
- Converters are plain object literals (no classes)
- Shared utilities live in `conversion-utils.ts`
- Codex's extra `.toml` file is a special case in the installer, not in the interface
- Attribution is a separate utility, optional for converters
- ClaudeConverter exists for symmetry and testing

### File Organization

```
src/lib/
├── provider-converter.ts      # Interface + types
├── conversion-utils.ts        # Shared utilities
└── converters/
    ├── index.ts              # Exports + getConverter()
    ├── claude.ts
    ├── opencode.ts
    ├── gemini.ts
    ├── codex.ts
    ├── copilot.ts
    └── qwen.ts
```

## Workflow Concepts

### Phase (Etapa)

A development phase with a plan, dependencies, and verification criteria. Stored in `.fase-ai/etapas/`.

### Milestone

A project milestone tracking phase completion and requirements. Stored in `.fase-ai/roadmap.md`.

### State

Project state tracked in `STATE.md` — current phase, decisions, blockers, progress.

### Verification

Validation suite checking plan structure, phase completeness, references, commits, and artifacts.
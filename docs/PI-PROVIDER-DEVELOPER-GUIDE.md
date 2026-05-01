# Pi Provider Developer Guide

## Overview

The FASE Pi Provider enables FASE agents to run as interactive pi skills and extensions. This guide helps developers understand, extend, and integrate the system.

---

## Architecture

### Three-Layer Design

```
Layer 1: FASE Agents (Original)
├─ fase-planejador.md
├─ fase-executor.md
├─ fase-verificador.md
├─ fase-pesquisador-fase.md
└─ fase-pesquisador-projeto.md

    ↓ (Conversion)

Layer 2: Pi Skills (Markdown)
├─ .pi/skills/fase-planejador/SKILL.md
├─ .pi/skills/fase-executor/SKILL.md
└─ ...

    ↓ (Extension Registration)

Layer 3: Pi Extensions (TypeScript)
├─ .pi/skills/fase-planejador/extension.ts
├─ .pi/skills/fase-executor/extension.ts
└─ ...

    ↓ (Integration)

Pi Session (Runtime)
```

### Component Responsibilities

**FASE Agents** (Original)
- Define agent role and capabilities
- Specify execution flow and tools
- Document best practices and patterns

**Pi Skills** (Markdown)
- Guide LLM behavior and understanding
- Progressive disclosure of capabilities
- Best practices and examples
- User-facing documentation

**Pi Extensions** (TypeScript)
- Implement custom tools
- Register commands
- Handle events
- Manage UI components

---

## Conversion Pipeline

### 1. Parser Phase (FaseAgentParser)

**Input:** FASE agent markdown file

**Process:**
```
Extract YAML Frontmatter
  ├─ name, description
  ├─ tools, color
  └─ skills, keywords

Extract XML-Tagged Sections
  ├─ <role>
  ├─ <capabilities>
  ├─ <execution_flow>
  └─ ...

Parse Execution Steps
  ├─ Extract step names and priorities
  ├─ Analyze dependencies
  └─ Build execution graph
```

**Output:** Structured agent data

### 2. Generator Phase (SkillMarkdownGenerator)

**Input:** Parsed agent data

**Process:**
```
Generate Skill Markdown
  ├─ ## When to Use This Skill
  ├─ ## Key Concepts
  ├─ ## Workflow Steps
  ├─ ## Tools Available
  ├─ ## Commands Reference
  ├─ ## Best Practices
  └─ ## Examples
```

**Output:** Valid pi skill markdown

### 3. Extension Phase (ExtensionGenerator)

**Input:** Parsed agent data + skill markdown

**Process:**
```
Generate Extension TypeScript
  ├─ Tool Registration (registerTool)
  ├─ Command Registration (registerCommand)
  ├─ Event Handlers (pi.on)
  └─ UI Components (ctx.ui)
```

**Output:** Valid TypeScript extension

---

## Tool Development

### Tool Structure

```typescript
pi.registerTool({
  name: "fase_tool_name",           // Required: debe_* naming
  label: "Human Readable Name",      // Required
  description: "What it does",       // Required
  promptSnippet: "Short hint",       // For LLM
  promptGuidelines: ["...", "..."],  // LLM guidance
  parameters: Type.Object({          // Typebox schema
    param1: Type.String(),
    param2: Type.Optional(Type.Number()),
  }),
  async execute(toolCallId, params, signal, onUpdate, ctx) {
    try {
      // TODO: Implement actual logic
      return {
        content: [{ type: "text", text: "Result" }],
        details: { /* optional metadata */ },
      };
    } catch (error) {
      ctx.ui.notify(`Error: ${error.message}`, "error");
      return { content: [...], isError: true };
    }
  },
});
```

### Tool Best Practices

1. **Naming Convention:** `fase_[verb]_[noun]`
   - ✅ `fase_execute_task`
   - ✅ `fase_validate_plan`
   - ❌ `executeTask` (should be lowercase with underscore)

2. **Error Handling:** Always wrap in try/catch
   ```typescript
   try {
     // implementation
   } catch (error) {
     ctx.ui.notify(`Error: ${error.message}`, "error");
     return { content: [...], isError: true };
   }
   ```

3. **Parameter Validation:** Use Typebox for type safety
   ```typescript
   parameters: Type.Object({
     command: Type.String({ description: "What to execute" }),
     timeout: Type.Optional(Type.Number({ minimum: 100 })),
   })
   ```

4. **User Feedback:** Use ctx.ui.notify for progress
   ```typescript
   onUpdate?.({ content: [{ type: "text", text: "Processing..." }] });
   ```

---

## Command Development

### Command Structure

```typescript
pi.registerCommand("fase:agent-name", {
  description: "Short description",
  getArgumentCompletions: (prefix: string) => {
    // Optional: provide argument suggestions
    return [
      { value: "option1", label: "First option" },
      { value: "option2", label: "Second option" },
    ];
  },
  handler: async (args, ctx) => {
    try {
      ctx.ui.notify(`Executing...`, "info");
      // TODO: Implement command logic
      ctx.ui.notify(`Complete`, "success");
    } catch (error) {
      ctx.ui.notify(`Error: ${error.message}`, "error");
    }
  },
});
```

### Command Best Practices

1. **Naming:** `/fase:agent-name`
   - Consistent across all agents
   - Lowercase with hyphens

2. **Help Commands:** Include `-help` variant
   - `/fase:planejador` - Main command
   - `/fase:planejador-help` - Help command

3. **Error Handling:** Always wrap in try/catch
4. **User Feedback:** Notify user of progress

---

## Event Handlers

### Session Lifecycle Events

```typescript
// Session starts
pi.on("session_start", async (event, ctx) => {
  try {
    ctx.ui.notify("FASE Agent loaded", "info");
  } catch (error) {
    // Graceful error handling
  }
});

// Agent starts execution
pi.on("agent_start", async (event, ctx) => {
  try {
    ctx.ui.setStatus("agent-name", "Running...");
  } catch (error) {}
});

// Tool is called
pi.on("tool_call", async (event, ctx) => {
  // Validate before execution
});

// Tool completes
pi.on("tool_result", async (event, ctx) => {
  // Post-process results
});

// Agent completes
pi.on("agent_end", async (event, ctx) => {
  try {
    ctx.ui.setStatus("agent-name", "Idle");
  } catch (error) {}
});

// Session shuts down
pi.on("session_shutdown", async (event, ctx) => {
  // Cleanup resources
});
```

### Available Events

- `session_start` - Session initialized
- `session_shutdown` - Session ending
- `agent_start` - Agent executing
- `agent_end` - Agent complete
- `tool_call` - Tool invoked
- `tool_result` - Tool completed
- `turn_start` - Turn begins
- `turn_end` - Turn completes
- `model_select` - Model selected
- ... (50+ total events)

---

## UI Components

### Notifications

```typescript
// Informational
ctx.ui.notify("Processing plan...", "info");

// Success
ctx.ui.notify("Plan created successfully!", "success");

// Error
ctx.ui.notify("Failed to create plan", "error");

// Warning
ctx.ui.notify("Plan has 5 blocking dependencies", "warning");
```

### Status Updates

```typescript
// Set status for agent/component
ctx.ui.setStatus("fase-executor", "Executing phase 1 of 3");

// Clear status
ctx.ui.setStatus("fase-executor", null);
```

### Progress Indicators (Future)

```typescript
// Progress bar (extension point)
ctx.ui.setProgress("fase-executor", {
  current: 1,
  total: 3,
  label: "Phase 1 of 3",
});
```

---

## Extension Template

```typescript
/**
 * FASE [Agent Name] Extension
 * [Description]
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function [AgentName]Extension(pi: ExtensionAPI) {
  // Register tools
  pi.registerTool({
    name: "fase_[tool]",
    label: "[Label]",
    description: "[Description]",
    parameters: Type.Object({ /* ... */ }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // TODO: Implement
        return { content: [{ type: "text", text: "Success" }] };
      } catch (error) {
        ctx.ui.notify(`Error: ${error.message}`, "error");
        return { content: [...], isError: true };
      }
    },
  });

  // Register commands
  pi.registerCommand("fase:[name]", {
    description: "[Description]",
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Executing...", "info");
        // TODO: Implement
        ctx.ui.notify("Complete", "success");
      } catch (error) {
        ctx.ui.notify(`Error: ${error.message}`, "error");
      }
    },
  });

  // Register event handlers
  pi.on("session_start", async (event, ctx) => {
    try {
      ctx.ui.notify("[Agent] loaded", "info");
    } catch (error) {}
  });

  pi.on("agent_start", async (event, ctx) => {
    try {
      ctx.ui.setStatus("fase-[agent]", "Executing...");
    } catch (error) {}
  });
}

export function create[AgentName]Extension() {
  return [AgentName]Extension;
}
```

---

## Testing Extensions

### Unit Tests

```typescript
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');

test('Extension should register tools', () => {
  const content = fs.readFileSync('extension.ts', 'utf8');
  assert.ok(content.includes('registerTool'));
  assert.ok(content.includes('fase_'));
});

test('All tools should have error handling', () => {
  const content = fs.readFileSync('extension.ts', 'utf8');
  assert.ok(content.includes('try'));
  assert.ok(content.includes('catch'));
  assert.ok(content.includes('ctx.ui.notify'));
});
```

### Integration Tests

Run the extension in a pi session:
```
pi --skill ./extension.ts --test
```

---

## Performance Optimization

### Code Size
- Keep tools under 10 KB each
- Keep extensions under 20 KB total
- Minimize dependencies

### Execution Speed
- Use async/await properly
- Avoid blocking operations
- Cache expensive computations

### Memory Usage
- Clean up resources in handlers
- Use try/catch for error isolation
- Avoid memory leaks in loops

---

## Troubleshooting

### Tool Not Appearing
- [ ] Registered with `pi.registerTool()`?
- [ ] Name starts with `fase_`?
- [ ] Extension exported correctly?

### Command Not Responding
- [ ] Registered with `pi.registerCommand()`?
- [ ] Handler is async?
- [ ] Using correct command name format?

### Tool Errors Not Showing
- [ ] Using `ctx.ui.notify()` for errors?
- [ ] Tool wrapped in try/catch?
- [ ] Error message includes helpful detail?

### Extension Not Loading
- [ ] Valid TypeScript syntax?
- [ ] All imports present?
- [ ] Export default function?
- [ ] Run `npm test` to validate?

---

## Resources

### Documentation
- Pi Skills: `/opt/homebrew/lib/node_modules/@mariozechner/pi-coding-agent/docs/skills.md`
- Pi Extensions: `/opt/homebrew/lib/node_modules/@mariozechner/pi-coding-agent/docs/extensions.md`
- Typebox: `https://github.com/sinclairzx81/typebox`

### Examples
- `.pi/skills/fase-planejador/extension.ts`
- `.pi/skills/fase-executor/extension.ts`
- `test/providers/pi/phase4-*.test.cjs`

### Tools
- Type Checker: `npx tsc --noEmit`
- Test Runner: `npm test`
- Linter: `npx eslint . --fix`

---

**Version:** 1.0.0  
**Last Updated:** 2026-05-01  
**Status:** Production Ready

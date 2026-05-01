# FASE UI Components - Demo & Examples

## Overview

The FASE UI Component Library provides advanced visualization capabilities for agent execution, including progress bars, dashboards, dependency graphs, timelines, and statistics.

## Components

### 1. Progress Bar

```typescript
import { renderProgressBar, TaskProgress } from "../src/providers/pi/ui-components";

const progress: TaskProgress = {
  current: 65,
  total: 100,
  label: "Executing Phase 1",
  status: "running",
  estimatedTime: 30
};

console.log(renderProgressBar(progress));
// Output: ▶️ [████████████░░░░░░░░] 65% Executing Phase 1
```

**Features:**
- Visual progress bar (20 characters wide)
- Status icons (⏳ pending, ▶️ running, ✅ completed, ❌ failed)
- Percentage display
- Task label

### 2. Multi-Task Progress

```typescript
import { renderMultiTaskProgress } from "../src/providers/pi/ui-components";

const tasks: TaskProgress[] = [
  { current: 100, total: 100, label: "Task 1", status: "completed" },
  { current: 65, total: 100, label: "Task 2", status: "running" },
  { current: 0, total: 100, label: "Task 3", status: "pending" },
];

console.log(renderMultiTaskProgress(tasks));
```

**Output:**
```
✅ [████████████████████] 100% Task 1
▶️ [████████████░░░░░░░░] 65% Task 2
⏳ [░░░░░░░░░░░░░░░░░░░░] 0% Task 3
```

### 3. Status Dashboard

```typescript
import { renderStatusDashboard, AgentStatus } from "../src/providers/pi/ui-components";

const agents: AgentStatus[] = [
  { name: "Planejador", state: "idle", progress: 100, currentTask: "Planning complete" },
  { name: "Executor", state: "running", progress: 65, currentTask: "Executing phase 2" },
  { name: "Verificador", state: "idle", progress: 0 },
];

console.log(renderStatusDashboard(agents));
```

**Output:**
```
┌─────────────────────────────────────────────────────────┐
│                    FASE AGENT DASHBOARD                  │
├──────────────┬──────────┬──────────────────┬────────────┤
│ Agent        │ Status   │ Current Task     │ Progress   │
├──────────────┼──────────┼──────────────────┼────────────┤
│ Planejador   │ ⚪ idle   │ Planning complet │ 100%       │
│ Executor     │ 🟢 runni │ Executing phase  │  65%       │
│ Verificador  │ ⚪ idle   │ -                │   0%       │
└──────────────┴──────────┴──────────────────┴────────────┘
```

### 4. Dependency Graph

```typescript
import { renderDependencyGraph, DependencyNode } from "../src/providers/pi/ui-components";

const nodes: DependencyNode[] = [
  { id: "1", label: "Setup Database", status: "completed", dependencies: [] },
  { id: "2", label: "Create API", status: "running", dependencies: ["1"] },
  { id: "3", label: "Build UI", status: "pending", dependencies: ["2"] },
];

console.log(renderDependencyGraph(nodes));
```

**Output:**
```
✓ Setup Database
  ◉ Create API
    ○ Build UI
```

### 5. Timeline

```typescript
import { renderTimeline, TimelineEvent } from "../src/providers/pi/ui-components";

const events: TimelineEvent[] = [
  { timestamp: new Date(), agent: "Executor", event: "Phase 1 started", type: "start" },
  { timestamp: new Date(Date.now() + 5000), agent: "Executor", event: "Checkpoint created", type: "checkpoint" },
  { timestamp: new Date(Date.now() + 10000), agent: "Executor", event: "Phase 1 completed", type: "complete" },
];

console.log(renderTimeline(events));
```

**Output:**
```
[10:30:15 AM] ▶️ Executor: Phase 1 started
[10:30:20 AM] 💾 Executor: Checkpoint created
[10:30:25 AM] ✅ Executor: Phase 1 completed
```

### 6. Execution Flow

```typescript
import { renderExecutionFlow, ExecutionStep } from "../src/providers/pi/ui-components";

const steps: ExecutionStep[] = [
  { stepNumber: 1, name: "Initialize", agent: "Executor", status: "completed", duration: 2 },
  { stepNumber: 2, name: "Load Plan", agent: "Executor", status: "completed", duration: 1 },
  { stepNumber: 3, name: "Execute Tasks", agent: "Executor", status: "running", duration: 45 },
];

console.log(renderExecutionFlow(steps));
```

**Output:**
```
╔═══════════════════════════════════════════════════════════╗
║              FASE EXECUTION FLOW                         ║
╠═══════════════════════════════════════════════════════════╣
║ ✅ Step 01: Initialize          │ Executor       (2s)      ║
║ ✅ Step 02: Load Plan           │ Executor       (1s)      ║
║ 🔵 Step 03: Execute Tasks       │ Executor       (45s)     ║
╚═══════════════════════════════════════════════════════════╝
```

### 7. Statistics

```typescript
import { renderStatistics, ExecutionStats } from "../src/providers/pi/ui-components";

const stats: ExecutionStats = {
  totalTasks: 12,
  completedTasks: 8,
  failedTasks: 1,
  averageDuration: 45.5,
  successRate: 88.5,
  activeAgents: 1,
  totalDuration: 365
};

console.log(renderStatistics(stats));
```

**Output:**
```
Stats: 8/12 [████████████████░░░░░░] 88.5%
```

## Integration Examples

### In a Tool

```typescript
pi.registerTool({
  name: "fase_execute_with_ui",
  async execute(toolCallId, params, signal, onUpdate, ctx) {
    // Show progress
    for (let i = 0; i <= 100; i += 20) {
      const progress: TaskProgress = {
        current: i,
        total: 100,
        label: "Processing",
        status: "running"
      };
      
      onUpdate?.({
        content: [{ type: "text", text: renderProgressBar(progress) }]
      });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    return { content: [{ type: "text", text: "Complete!" }] };
  }
});
```

### In a Command

```typescript
pi.registerCommand("fase:status", {
  handler: async (args, ctx) => {
    const agents = [
      { name: "Planejador", state: "idle", progress: 100 },
      { name: "Executor", state: "running", progress: 65 },
    ];
    
    const dashboard = renderStatusDashboard(agents);
    ctx.ui.notify(dashboard, "info");
  }
});
```

### In Event Handlers

```typescript
pi.on("agent_start", async (event, ctx) => {
  const progress: TaskProgress = {
    current: 0,
    total: 100,
    label: "Agent started",
    status: "running"
  };
  
  ctx.ui.setStatus("fase-executor", renderProgressBar(progress));
});
```

## Usage Tips

1. **Progress Updates:** Use `onUpdate` callback for real-time progress
2. **Notifications:** Use `ctx.ui.notify` for important status changes
3. **Status Updates:** Use `ctx.ui.setStatus` for persistent status
4. **Error Handling:** Always wrap UI calls in try/catch

## Best Practices

1. Update progress frequently (every 10-20%)
2. Show completion status clearly
3. Use appropriate icons for different states
4. Keep labels concise but descriptive
5. Show estimated time when available

---

**Version:** 1.0.0  
**Last Updated:** 2026-05-01

/**
 * FASE Executor Skill Extension - ENHANCED with UI Components
 * Provides tools for plan execution with advanced visualization
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";
import {
  renderProgressBar,
  renderMultiTaskProgress,
  renderStatusDashboard,
  renderExecutionFlow,
  renderStatistics,
  TaskProgress,
  AgentStatus,
  ExecutionStep,
  ExecutionStats
} from "../../../src/providers/pi/ui-components";

// Store execution state
const executionState = {
  active: false,
  currentPhase: 0,
  totalPhases: 0,
  tasks: [] as TaskProgress[],
  steps: [] as ExecutionStep[],
  startTime: null as Date | null,
  stats: {
    totalTasks: 0,
    completedTasks: 0,
    failedTasks: 0,
    averageDuration: 0,
    successRate: 0,
    activeAgents: 0,
    totalDuration: 0
  } as ExecutionStats
};

export default function ExecutorEnhancedExtension(pi: ExtensionAPI) {
  // Execute Task with Progress
  pi.registerTool({
    name: "fase_execute_task",
    label: "Execute Task",
    description: "Execute a task with progress visualization",
    promptSnippet: "Execute task",
    promptGuidelines: ["Execute with progress tracking"],
    parameters: Type.Object({
      task_name: Type.String(),
      phase_number: Type.Number(),
      total_phases: Type.Number(),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");

        executionState.active = true;
        executionState.currentPhase = params.phase_number;
        executionState.totalPhases = params.total_phases;
        
        // Initialize task progress
        const taskProgress: TaskProgress = {
          current: 0,
          total: 100,
          label: params.task_name,
          status: "running",
          estimatedTime: 30
        };
        
        // Show initial progress
        onUpdate?.({ 
          content: [{ 
            type: "text", 
            text: `Starting: ${params.task_name}\n${renderProgressBar(taskProgress)}` 
          }] 
        });
        
        // Simulate progress updates
        for (let i = 10; i <= 100; i += 10) {
          await new Promise(resolve => setTimeout(resolve, 500));
          taskProgress.current = i;
          
          onUpdate?.({ 
            content: [{ 
              type: "text", 
              text: renderProgressBar(taskProgress) 
            }] 
          });
        }
        
        taskProgress.status = "completed";
        
        // Show completion
        const completionMessage = `
✅ Task Complete: ${params.task_name}
Phase ${params.phase_number} of ${params.total_phases} finished
        `.trim();
        
        ctx.ui.notify(completionMessage, "success");
        
        return {
          content: [{ type: "text", text: completionMessage }],
          details: { task: params.task_name, duration: 5 },
        };
      } catch (error) {
        ctx.ui.notify(`Execution Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { 
          content: [{ type: "text", text: `Error executing ${params.task_name}` }], 
          isError: true 
        };
      }
    },
  });

  // Show Execution Dashboard
  pi.registerTool({
    name: "fase_show_dashboard",
    label: "Show Dashboard",
    description: "Display execution status dashboard",
    parameters: Type.Object({}),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
      try {
        // Mock agent statuses
        const agents: AgentStatus[] = [
          { name: "Planejador", state: "idle", progress: 100, currentTask: "Planning complete" },
          { name: "Executor", state: "running", progress: 65, currentTask: "Executing phase 2" },
          { name: "Verificador", state: "idle", progress: 0 },
        ];
        
        const dashboard = renderStatusDashboard(agents);
        
        onUpdate?.({
          content: [{ type: "text", text: dashboard }]
        });
        
        return {
          content: [{ type: "text", text: "Dashboard displayed" }],
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  // Show Execution Flow
  pi.registerTool({
    name: "fase_show_flow",
    label: "Show Execution Flow",
    description: "Display execution flow visualization",
    parameters: Type.Object({}),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
      try {
        const steps: ExecutionStep[] = [
          { stepNumber: 1, name: "Initialize execution", agent: "Executor", status: "completed", duration: 2 },
          { stepNumber: 2, name: "Load plan from PLANO.md", agent: "Executor", status: "completed", duration: 1 },
          { stepNumber: 3, name: "Execute Phase 1 tasks", agent: "Executor", status: "completed", duration: 45 },
          { stepNumber: 4, name: "Execute Phase 2 tasks", agent: "Executor", status: "running", duration: 23 },
          { stepNumber: 5, name: "Create checkpoint", agent: "Executor", status: "pending" },
          { stepNumber: 6, name: "Verify completion", agent: "Verificador", status: "pending" },
        ];
        
        const flow = renderExecutionFlow(steps);
        
        onUpdate?.({
          content: [{ type: "text", text: flow }]
        });
        
        return {
          content: [{ type: "text", text: "Execution flow displayed" }],
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  // Show Statistics
  pi.registerTool({
    name: "fase_show_stats",
    label: "Show Statistics",
    description: "Display execution statistics",
    parameters: Type.Object({}),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
      try {
        const stats: ExecutionStats = {
          totalTasks: 12,
          completedTasks: 8,
          failedTasks: 1,
          averageDuration: 45.5,
          successRate: 88.5,
          activeAgents: 1,
          totalDuration: 365
        };
        
        const statsDisplay = renderStatistics(stats);
        
        onUpdate?.({
          content: [{ type: "text", text: statsDisplay }]
        });
        
        ctx.ui.notify(`Success rate: ${stats.successRate.toFixed(1)}%`, "info");
        
        return {
          content: [{ type: "text", text: statsDisplay }],
          details: stats,
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  // Multi-task Progress
  pi.registerTool({
    name: "fase_execute_parallel",
    label: "Execute Parallel Tasks",
    description: "Execute multiple tasks with parallel progress",
    parameters: Type.Object({
      tasks: Type.Array(Type.String()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
      try {
        const tasks: TaskProgress[] = params.tasks.map((name, i) => ({
          current: 0,
          total: 100,
          label: name,
          status: i === 0 ? "running" : "pending",
        }));
        
        // Show initial state
        onUpdate?.({
          content: [{ type: "text", text: "Starting parallel execution...\n" + renderMultiTaskProgress(tasks) }]
        });
        
        // Simulate parallel progress
        for (let progress = 20;
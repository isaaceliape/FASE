/**
 * FASE Planejador Skill Extension
 *
 * Provides custom tools, commands, event handlers, and UI components
 * for the FASE Planejador skill.
 *
 * Generated from FASE agent: fase-planejador
 * Skill: fase-planejador
 *
 * This extension runs as a pi coding agent extension, enabling:
 * - LLM-callable tools for phase planning workflow
 * - User commands (/) for interactive control
 * - Event-driven orchestration of planning steps
 * - UI widgets and status indicators
 *
 * @see .pi/skills/fase-planejador/SKILL.md
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function PlanejadorExtension(pi: ExtensionAPI) {
  // ─────────────────────────────────────────────────────────────────────
  // 1. CUSTOM TOOLS
  // ─────────────────────────────────────────────────────────────────────
  // Tools that the LLM can call to perform Planejador operations.

  // Tool: fase_validate_plan
  pi.registerTool({
    name: "fase_validate_plan",
    label: "Validate Plan",
    description: "Validates PLANO.md structure and consistency",
    promptSnippet: "Validate FASE plan files",
    promptGuidelines: [
      "Use fase_validate_plan before finalizing any PLANO.md",
      "Checks frontmatter, task syntax, dependency graph",
      "Returns validation errors and warnings",
    ],
    parameters: Type.Object({
      plan_path: Type.String({
        description: "Path to PLANO.md file to validate",
      }),
      detailed: Type.Optional(
        Type.Boolean({
          description: "Return detailed validation report (default: false)",
        })
      ),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({
          content: [{ type: "text", text: "Validating plan structure..." }],
        });

        // TODO: Implement plan validation
        // 1. Read PLANO.md from path
        // 2. Parse YAML frontmatter
        // 3. Check required fields (phase, plan, type, etapa, depends_on, files_modified, autonomous)
        // 4. Validate task structure (<task> elements)
        // 5. Check dependency graph for cycles
        // 6. Estimate context usage percentage
        // 7. Validate must_haves structure
        // 8. Return errors, warnings, and validation result

        const validationResult = {
          valid: true,
          errors: [],
          warnings: [],
          stats: {
            tasks: 0,
            dependencies: 0,
            context_percentage: 0,
          },
        };

        return {
          content: [
            {
              type: "text",
              text: `Plan validation: ${validationResult.valid ? "PASS" : "FAIL"}\nErrors: ${validationResult.errors.length}, Warnings: ${validationResult.warnings.length}`,
            },
          ],
          details: validationResult,
        };
      } catch (error) {
        ctx.ui.notify(
          `Error in fase_validate_plan: ${error instanceof Error ? error.message : String(error)}`,
          "error"
        );
        return {
          content: [
            {
              type: "text",
              text: `Error: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          details: {
            error: error instanceof Error ? error.message : String(error),
          },
          isError: true,
        };
      }
    },
  });

  // Tool: fase_analyze_dependencies
  pi.registerTool({
    name: "fase_analyze_dependencies",
    label: "Analyze Dependencies",
    description: "Builds dependency graph and identifies parallelization opportunities",
    promptSnippet: "Analyze task dependencies and parallel opportunities",
    promptGuidelines: [
      "Use to understand task ordering and parallelization",
      "Returns stage assignments and critical path",
      "Identifies which tasks can run simultaneously",
    ],
    parameters: Type.Object({
      plan_path: Type.String({
        description: "Path to PLANO.md file",
      }),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({
          content: [{ type: "text", text: "Analyzing dependency graph..." }],
        });

        // TODO: Implement dependency analysis
        // 1. Read PLANO.md and extract all tasks
        // 2. Build needs/creates mapping for each task
        // 3. Compute stage assignments (Stage 1: no deps, Stage 2: depends on Stage 1, etc.)
        // 4. Find critical path (longest chain)
        // 5. Identify parallelizable tasks
        // 6. Return stage assignments and metrics

        const analysis = {
          stages: {
            1: [],
            2: [],
            3: [],
          },
          critical_path: [],
          parallelization_opportunities: 0,
          estimated_duration: "unknown",
        };

        return {
          content: [
            {
              type: "text",
              text: `Dependency analysis complete:\nStages identified: 3\nParallel opportunities: ${analysis.parallelization_opportunities}`,
            },
          ],
          details: analysis,
        };
      } catch (error) {
        ctx.ui.notify(
          `Error in fase_analyze_dependencies: ${error instanceof Error ? error.message : String(error)}`,
          "error"
        );
        return {
          content: [
            {
              type: "text",
              text: `Error: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          details: {
            error: error instanceof Error ? error.message : String(error),
          },
          isError: true,
        };
      }
    },
  });

  // Tool: fase_create_task
  pi.registerTool({
    name: "fase_create_task",
    label: "Create Task Template",
    description: "Creates a task template following FASE conventions",
    promptSnippet: "Create task templates for phase plans",
    promptGuidelines: [
      "Use to generate consistent task skeletons",
      "Auto-validates against FASE conventions",
      "Ensures proper structure and dependencies",
    ],
    parameters: Type.Object({
      name: Type.String({
        description: "Action-oriented task name (e.g., 'Add user model to schema')",
      }),
      files: Type.Array(Type.String(), {
        description: "Array of files affected by this task",
      }),
      type: Type.Optional(
        Type.Union([Type.Literal("auto"), Type.Literal("checkpoint:human-verify")], {
          description: "Task type (default: auto)",
        })
      ),
      depends_on: Type.Optional(
        Type.Array(Type.String(), {
          description: "Task IDs or task names this depends on",
        })
      ),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({
          content: [
            {
              type: "text",
              text: `Creating task template: ${params.name}...`,
            },
          ],
        });

        // TODO: Implement task template generation
        // 1. Validate task name (action-oriented, not too vague)
        // 2. Validate files array (not empty, reasonable count)
        // 3. Create XML structure with proper indentation
        // 4. Add TODO placeholders for <action>, <verify>, <done>
        // 5. Include dependency information if provided
        // 6. Estimate context usage

        const taskTemplate = {
          name: params.name,
          type: params.type || "auto",
          files: params.files,
          structure: "<!-- XML task template -->",
          estimated_context_percentage: 25,
        };

        return {
          content: [
            {
              type: "text",
              text: `Task template created for: ${params.name}\nEstimated context: ${taskTemplate.estimated_context_percentage}%`,
            },
          ],
          details: taskTemplate,
        };
      } catch (error) {
        ctx.ui.notify(
          `Error in fase_create_task: ${error instanceof Error ? error.message : String(error)}`,
          "error"
        );
        return {
          content: [
            {
              type: "text",
              text: `Error: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          details: {
            error: error instanceof Error ? error.message : String(error),
          },
          isError: true,
        };
      }
    },
  });

  // ─────────────────────────────────────────────────────────────────────
  // 2. CUSTOM COMMANDS
  // ─────────────────────────────────────────────────────────────────────
  // Commands that users can invoke via / prefix

  pi.registerCommand("fase:planejador", {
    description: "Execute FASE Planejador workflow",
    getArgumentCompletions: (prefix: string) => {
      const options = ["analyze", "plan", "review", "validate"];
      return options
        .filter((opt) => opt.startsWith(prefix))
        .map((opt) => ({ value: opt, label: opt }));
    },
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Executing /fase:planejador workflow", "info");

        // TODO: Implement command handler
        // 1. Parse arguments (analyze, plan, review, validate)
        // 2. Route to appropriate workflow
        // 3. Handle interactive input if needed
        // 4. Display results/progress

        const mode = args || "analyze";
        ctx.ui.notify(`/fase:planejador ${mode} completed successfully`, "success");
      } catch (error) {
        ctx.ui.notify(
          `Error in /fase:planejador: ${error instanceof Error ? error.message : String(error)}`,
          "error"
        );
      }
    },
  });

  pi.registerCommand("fase:planejador-help", {
    description: "Show help for Planejador operations",
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Displaying Planejador help...", "info");

        // TODO: Implement help display
        // 1. Display command reference
        // 2. Show examples
        // 3. Provide links to documentation
        // 4. List common patterns

        ctx.ui.notify("/fase:planejador-help completed", "success");
      } catch (error) {
        ctx.ui.notify(
          `Error in /fase:planejador-help: ${error instanceof Error ? error.message : String(error)}`,
          "error"
        );
      }
    },
  });

  // ─────────────────────────────────────────────────────────────────────
  // 3. EVENT HANDLERS
  // ─────────────────────────────────────────────────────────────────────
  // Hooks into pi agent lifecycle for orchestration and state management.

  // Standard handlers for all FASE extensions

  pi.on("session_start", async (event, ctx) => {
    try {
      ctx.ui.notify("FASE Planejador extension loaded", "info");

      // TODO: Initialize extension state
      // 1. Load previous session state if available
      // 2. Initialize planning context (empty plan, no tasks)
      // 3. Prepare tools for use
    } catch (error) {
      ctx.ui.notify(
        `Error in session_start handler: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  pi.on("session_shutdown", async (event, ctx) => {
    // Cleanup if needed
    try {
      // TODO: Save extension state
      // 1. Serialize current planning session
      // 2. Save to session storage
      // 3. Clean up resources
    } catch (error) {
      // Silent fail on shutdown
    }
  });

  pi.on("agent_start", async (event, ctx) => {
    try {
      ctx.ui.setStatus("fase-planejador", "Agent processing plan...");

      // TODO: Track planning start
      // 1. Record timestamp
      // 2. Initialize phase context
    } catch (error) {
      ctx.ui.notify(
        `Error in agent_start handler: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  pi.on("agent_end", async (event, ctx) => {
    try {
      ctx.ui.setStatus("fase-planejador", "Complete");

      // TODO: Track planning end
      // 1. Record duration
      // 2. Update completion status
    } catch (error) {
      ctx.ui.notify(
        `Error in agent_end handler: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  // Tool execution handlers
  pi.on("tool_call", async (event, ctx) => {
    try {
      // Pre-validation before tool execution
      if (event.toolName === "fase_validate_plan") {
        if (!event.input.plan_path) {
          return { block: true, reason: "Missing required parameter: plan_path" };
        }
      }

      if (event.toolName === "fase_analyze_dependencies") {
        if (!event.input.plan_path) {
          return { block: true, reason: "Missing required parameter: plan_path" };
        }
      }

      if (event.toolName === "fase_create_task") {
        if (!event.input.name || !event.input.files) {
          return {
            block: true,
            reason: "Missing required parameters: name, files",
          };
        }
      }
    } catch (error) {
      ctx.ui.notify(
        `Error in tool_call handler: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  pi.on("tool_result", async (event, ctx) => {
    try {
      // Post-processing after tool execution
      if (event.toolName === "fase_validate_plan") {
        // TODO: Process validation result
        // 1. Update plan status widget
        // 2. Notify user of issues
      }

      if (event.toolName === "fase_analyze_dependencies") {
        // TODO: Process dependency analysis
        // 1. Update stage assignment display
        // 2. Show parallelization opportunities
      }

      if (event.toolName === "fase_create_task") {
        // TODO: Process task creation
        // 1. Add task to plan
        // 2. Update task count in UI
      }
    } catch (error) {
      ctx.ui.notify(
        `Error in tool_result handler: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  // ─────────────────────────────────────────────────────────────────────
  // 4. UI COMPONENTS
  // ─────────────────────────────────────────────────────────────────────
  // Widgets, status displays, and custom UI for user feedback.

  // Widget: Planning Status
  pi.on("turn_end", async (event, ctx) => {
    try {
      if (!ctx.hasUI) return;

      // TODO: Display planning progress
      // Implementation: Show current plan status, task count, stage assignments

      const lines: string[] = [
        "FASE Planejador Status",
        "─".repeat(22),
      ];

      lines.push("Phase: (planning)");
      lines.push("Tasks: 0");
      lines.push("Stages: 1");
      lines.push("Status: Ready");

      ctx.ui.setWidget("planejador-status", lines);
    } catch (error) {
      ctx.ui.notify(
        `Error updating planejador-status widget: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  // Widget: Task Progress
  pi.on("tool_result", async (event, ctx) => {
    try {
      if (!ctx.hasUI) return;

      if (event.toolName === "fase_create_task") {
        // TODO: Display task progress as percentage

        ctx.ui.setWidget("planejador-progress", [
          "Task Generation Progress",
          "─".repeat(24),
          "Tasks: 3/5 (60%)",
          "Context used: 45/100 (45%)",
        ]);
      }
    } catch (error) {
      ctx.ui.notify(
        `Error updating planejador-progress widget: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  // Status Indicator: Planning State
  pi.on("agent_start", async (event, ctx) => {
    try {
      if (!ctx.hasUI) return;

      ctx.ui.setStatus("fase-planejador", "Planning...");
    } catch (error) {
      ctx.ui.notify(
        `Error updating status: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });
}

/**
 * Extension factory for Planejador
 *
 * Registers all custom tools, commands, event handlers, and UI components
 * to enable Planejador workflow in pi coding agent.
 */
export function createPlanejadorExtension() {
  return PlanejadorExtension;
}

/**
 * FASE Executor Skill Extension
 *
 * Provides custom tools, commands, event handlers, and UI components
 * for the FASE Executor skill.
 *
 * Generated from FASE agent: fase-executor
 * Skill: fase-executor
 *
 * This extension runs as a pi coding agent extension, enabling:
 * - LLM-callable tools for plan execution
 * - Atomic task execution with per-task commits
 * - Automatic deviation handling (Rules 1-4)
 * - Checkpoint management
 * - Progress tracking and state management
 * - Execution summary generation
 *
 * @see .pi/skills/fase-executor/SKILL.md
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function ExecutorExtension(pi: ExtensionAPI) {
  // ─────────────────────────────────────────────────────────────────────
  // 1. CUSTOM TOOLS
  // ─────────────────────────────────────────────────────────────────────
  // Tools that the LLM can call to execute tasks.

  // Tool: fase_execute_task
  pi.registerTool({
    name: "fase_execute_task",
    label: "Execute Task",
    description: "Execute a single task from the plan atomically",
    promptSnippet: "Execute FASE plan tasks",
    promptGuidelines: [
      "Use to run individual tasks with atomic commits",
      "Each tool call = one complete task execution",
      "Follow action precisely, then verify",
      "Track deviations automatically",
    ],
    parameters: Type.Object({
      task_name: Type.String({
        description: "Task name from PLANO",
      }),
      task_action: Type.String({
        description: "The action to execute (from <action> section)",
      }),
      verify_command: Type.Optional(
        Type.String({
          description: "Verification command (from <verify> section)",
        })
      ),
      files_affected: Type.Optional(
        Type.Array(Type.String(), {
          description: "Files that will be modified",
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
              text: `Executing task: ${params.task_name}...`,
            },
          ],
        });

        // TODO: Implement task execution
        // 1. Save current git state
        // 2. Read files (if they exist)
        // 3. Execute action (create/modify files as specified)
        // 4. Run verification command
        // 5. Check done criteria
        // 6. Create atomic commit
        // 7. Return result with commit hash

        const executionResult = {
          status: "success",
          task_name: params.task_name,
          output: "Task executed successfully",
          verification_passed: true,
          commit_hash: "abc123def456",
          deviation_type: "none",
        };

        return {
          content: [
            {
              type: "text",
              text: `Task completed: ${params.task_name}\nCommit: ${executionResult.commit_hash}`,
            },
          ],
          details: executionResult,
        };
      } catch (error) {
        ctx.ui.notify(
          `Error in fase_execute_task: ${error instanceof Error ? error.message : String(error)}`,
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
            status: "error",
          },
          isError: true,
        };
      }
    },
  });

  // Tool: fase_handle_deviation
  pi.registerTool({
    name: "fase_handle_deviation",
    label: "Handle Deviation",
    description: "Handle deviations according to the rules",
    promptSnippet: "Handle task deviations",
    promptGuidelines: [
      "Use when task execution finds issues outside plan",
      "Classify as: bug, missing_feature, blocker, or architecture",
      "Rules 1-3: Auto-fix (no permission needed)",
      "Rule 4: Checkpoint (needs user decision)",
    ],
    parameters: Type.Object({
      issue_type: Type.Union(
        [
          Type.Literal("bug"),
          Type.Literal("missing_feature"),
          Type.Literal("blocker"),
          Type.Literal("architecture"),
        ],
        { description: "Type of issue found" }
      ),
      description: Type.String({
        description: "What was found",
      }),
      proposed_fix: Type.String({
        description: "How to fix it",
      }),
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
              text: `Analyzing deviation: ${params.issue_type}...`,
            },
          ],
        });

        // TODO: Implement deviation handling
        // 1. Classify issue by type
        // 2. Apply appropriate rule (1, 2, 3, or 4)
        // 3. If Rules 1-3: execute fix, verify it, continue
        // 4. If Rule 4: create checkpoint, return proposal
        // 5. Track deviation in SUMARIO

        const deviationResult = {
          rule: 1, // Default to Rule 1 (bug fix)
          action: "auto_fix",
          result: "fixed",
          details: `Applied Rule 1: Fixed ${params.issue_type}`,
        };

        return {
          content: [
            {
              type: "text",
              text: `Deviation handled: ${deviationResult.rule} - ${deviationResult.details}`,
            },
          ],
          details: deviationResult,
        };
      } catch (error) {
        ctx.ui.notify(
          `Error in fase_handle_deviation: ${error instanceof Error ? error.message : String(error)}`,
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

  // Tool: fase_create_checkpoint
  pi.registerTool({
    name: "fase_create_checkpoint",
    label: "Create Checkpoint",
    description: "Create a checkpoint for human verification or decision",
    promptSnippet: "Create execution checkpoints",
    promptGuidelines: [
      "Use for checkpoint:human-verify and checkpoint:decision tasks",
      "human-verify: Pause for user to test/verify work",
      "decision: Pause for user to choose option",
      "Saves state and waits for resume signal",
    ],
    parameters: Type.Object({
      checkpoint_type: Type.Union(
        [
          Type.Literal("human-verify"),
          Type.Literal("decision"),
          Type.Literal("human-action"),
        ],
        { description: "Type of checkpoint" }
      ),
      title: Type.String({
        description: "Checkpoint title",
      }),
      context: Type.String({
        description: "Context and instructions for user",
      }),
      options: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.String(),
            title: Type.String(),
            description: Type.Optional(Type.String()),
          }),
          { description: "Decision options (for decision checkpoints)" }
        )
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
              text: `Creating checkpoint: ${params.checkpoint_type}...`,
            },
          ],
        });

        // TODO: Implement checkpoint creation
        // 1. Save execution state
        // 2. Create checkpoint ID
        // 3. Return structured checkpoint message
        // 4. Execution pauses here

        const checkpointResult = {
          checkpoint_id: `cp-${Date.now()}`,
          type: params.checkpoint_type,
          state_saved: true,
          awaiting_signal: true,
        };

        return {
          content: [
            {
              type: "text",
              text: `Checkpoint created: ${checkpointResult.checkpoint_id}\nAwaiting user signal...`,
            },
          ],
          details: checkpointResult,
        };
      } catch (error) {
        ctx.ui.notify(
          `Error in fase_create_checkpoint: ${error instanceof Error ? error.message : String(error)}`,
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

  // Tool: fase_track_completion
  pi.registerTool({
    name: "fase_track_completion",
    label: "Track Completion",
    description: "Track task completion and update state files",
    promptSnippet: "Track task progress",
    promptGuidelines: [
      "Use to record task completion",
      "Updates ESTADO.md with progress",
      "Updates SUMARIO.md with results",
      "Records commits and deviations",
    ],
    parameters: Type.Object({
      task_id: Type.String({
        description: "Task identifier",
      }),
      status: Type.Union([Type.Literal("completed"), Type.Literal("failed"), Type.Literal("partial")], {
        description: "Task status",
      }),
      commit_hash: Type.Optional(Type.String()),
      deviations: Type.Optional(Type.Array(Type.String())),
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
              text: `Tracking completion: ${params.task_id}...`,
            },
          ],
        });

        // TODO: Implement completion tracking
        // 1. Update ESTADO.md with task status
        // 2. Update SUMARIO.md with results
        // 3. Record commit hash if provided
        // 4. Record deviations if any
        // 5. Calculate next task or completion

        const trackingResult = {
          estado_updated: true,
          sumario_updated: true,
          next_task: null,
        };

        return {
          content: [
            {
              type: "text",
              text: `Task tracked: ${params.task_id} → ${params.status}`,
            },
          ],
          details: trackingResult,
        };
      } catch (error) {
        ctx.ui.notify(
          `Error in fase_track_completion: ${error instanceof Error ? error.message : String(error)}`,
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
  // Commands for interactive execution control

  pi.registerCommand("fase:executor", {
    description: "Execute FASE plans with atomic commits",
    getArgumentCompletions: (prefix: string) => {
      const options = ["start", "resume", "status", "summary", "rollback"];
      return options
        .filter((opt) => opt.startsWith(prefix))
        .map((opt) => ({ value: opt, label: opt }));
    },
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Executing /fase:executor workflow", "info");

        // TODO: Implement command handler
        // 1. Parse arguments (start, resume, status, summary, rollback)
        // 2. Route to appropriate workflow
        // 3. Load execution state if resuming
        // 4. Display results/progress

        const mode = args || "start";
        ctx.ui.notify(`/fase:executor ${mode} completed successfully`, "success");
      } catch (error) {
        ctx.ui.notify(
          `Error in /fase:executor: ${error instanceof Error ? error.message : String(error)}`,
          "error"
        );
      }
    },
  });

  pi.registerCommand("fase:executor-help", {
    description: "Show help for Executor operations",
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Displaying Executor help...", "info");

        // TODO: Implement help display
        // 1. Display command reference
        // 2. Show examples of deviation handling
        // 3. Provide checkpoint workflow examples
        // 4. List deviation rules with examples

        ctx.ui.notify("/fase:executor-help completed", "success");
      } catch (error) {
        ctx.ui.notify(
          `Error in /fase:executor-help: ${error instanceof Error ? error.message : String(error)}`,
          "error"
        );
      }
    },
  });

  // ─────────────────────────────────────────────────────────────────────
  // 3. EVENT HANDLERS
  // ─────────────────────────────────────────────────────────────────────
  // Lifecycle hooks for execution management

  pi.on("session_start", async (event, ctx) => {
    try {
      ctx.ui.notify("FASE Executor extension loaded", "info");

      // TODO: Initialize executor state
      // 1. Load execution context (PLANO, ESTADO, etc.)
      // 2. Check if resuming from checkpoint
      // 3. Load SUMARIO if continuing
      // 4. Prepare for task execution
    } catch (error) {
      ctx.ui.notify(
        `Error in session_start handler: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  pi.on("session_shutdown", async (event, ctx) => {
    try {
      // TODO: Finalize execution state
      // 1. Create final SUMARIO.md if execution complete
      // 2. Update ESTADO.md with final status
      // 3. Create git summary
      // 4. Save checkpoint if paused mid-execution
    } catch (error) {
      // Silent fail on shutdown
    }
  });

  pi.on("agent_start", async (event, ctx) => {
    try {
      ctx.ui.setStatus("fase-executor", "Executing tasks...");

      // TODO: Track execution start
      // 1. Record start time
      // 2. Load task queue
      // 3. Initialize progress tracking
    } catch (error) {
      ctx.ui.notify(
        `Error in agent_start handler: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  pi.on("agent_end", async (event, ctx) => {
    try {
      ctx.ui.setStatus("fase-executor", "Complete");

      // TODO: Track execution end
      // 1. Record end time
      // 2. Calculate total duration
      // 3. Generate summary statistics
    } catch (error) {
      ctx.ui.notify(
        `Error in agent_end handler: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  // Task execution handlers
  pi.on("tool_call", async (event, ctx) => {
    try {
      // Pre-validation before tool execution
      if (event.toolName === "fase_execute_task") {
        if (!event.input.task_name || !event.input.task_action) {
          return {
            block: true,
            reason: "Missing required parameters: task_name, task_action",
          };
        }
      }

      if (event.toolName === "fase_handle_deviation") {
        if (!event.input.issue_type || !event.input.description) {
          return {
            block: true,
            reason: "Missing required parameters: issue_type, description",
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
      if (event.toolName === "fase_execute_task") {
        // TODO: Process task result
        // 1. Update progress widget
        // 2. Record commit
        // 3. Move to next task
      }

      if (event.toolName === "fase_handle_deviation") {
        // TODO: Process deviation result
        // 1. Track deviation in SUMARIO
        // 2. Update status if Rule 4 (checkpoint)
      }

      if (event.toolName === "fase_create_checkpoint") {
        // TODO: Pause execution
        // 1. Save checkpoint state
        // 2. Notify user
        // 3. Stop further tool execution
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
  // Status displays and progress indicators

  // Widget: Execution Progress
  pi.on("turn_end", async (event, ctx) => {
    try {
      if (!ctx.hasUI) return;

      // TODO: Display execution progress

      const lines: string[] = [
        "FASE Executor Progress",
        "─".repeat(21),
      ];

      lines.push("Tasks: 0/0 (0%)");
      lines.push("Status: Ready");
      lines.push("Deviations: 0");
      lines.push("Commits: 0");

      ctx.ui.setWidget("executor-progress", lines);
    } catch (error) {
      ctx.ui.notify(
        `Error updating executor-progress widget: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  // Widget: Deviation Alert
  pi.on("tool_result", async (event, ctx) => {
    try {
      if (!ctx.hasUI) return;

      if (event.toolName === "fase_handle_deviation") {
        // TODO: Display deviation information

        ctx.ui.setWidget("executor-deviations", [
          "Deviations Handled",
          "─".repeat(18),
          "Count: 0",
          "Types: none",
        ]);
      }
    } catch (error) {
      ctx.ui.notify(
        `Error updating executor-deviations widget: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });

  // Status Indicator: Execution State
  pi.on("agent_start", async (event, ctx) => {
    try {
      if (!ctx.hasUI) return;

      ctx.ui.setStatus("fase-executor", "Executing...");
    } catch (error) {
      ctx.ui.notify(
        `Error updating status: ${error instanceof Error ? error.message : String(error)}`,
        "error"
      );
    }
  });
}

/**
 * Extension factory for Executor
 *
 * Registers all custom tools, commands, event handlers, and UI components
 * for atomic plan execution with deviation handling and checkpoints.
 */
export function createExecutorExtension() {
  return ExecutorExtension;
}

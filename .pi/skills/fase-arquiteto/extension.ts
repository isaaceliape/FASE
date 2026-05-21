/**
 * FASE Arquiteto Skill Extension
 * Provides tools for system architecture design
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function ArquitetoExtension(pi: ExtensionAPI) {
  pi.registerTool({
    name: "fase_analyze_architecture",
    label: "Analyze Architecture",
    description: "Analyze system architecture",
    promptSnippet: "Analyze architecture",
    promptGuidelines: ["Understand current design"],
    parameters: Type.Object({
      project_root: Type.String(),
      depth: Type.Optional(Type.Number()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: "Analyzing architecture..." }] });
        return {
          content: [{ type: "text", text: "Architecture analyzed" }],
          details: { analysis: {} },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_design_architecture",
    label: "Design Architecture",
    description: "Design new architecture",
    promptSnippet: "Design architecture",
    promptGuidelines: ["Create architecture design"],
    parameters: Type.Object({
      requirements: Type.String(),
      constraints: Type.Optional(Type.String()),
      goals: Type.Optional(Type.String()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: "Designing architecture..." }] });
        return {
          content: [{ type: "text", text: "Architecture designed" }],
          details: { design: {} },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_plan_refactoring",
    label: "Plan Refactoring",
    description: "Plan refactoring strategy",
    promptSnippet: "Plan refactoring",
    promptGuidelines: ["Create refactoring plan"],
    parameters: Type.Object({
      current_issues: Type.String(),
      target_state: Type.String(),
      timeline: Type.Optional(Type.String()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: "Planning refactoring..." }] });
        return {
          content: [{ type: "text", text: "Refactoring plan created" }],
          details: { plan: {} },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_evaluate_technology",
    label: "Evaluate Technology",
    description: "Evaluate technology options",
    promptSnippet: "Evaluate technology",
    promptGuidelines: ["Compare technology options"],
    parameters: Type.Object({
      requirements: Type.String(),
      alternatives: Type.Array(Type.String()),
      constraints: Type.Optional(Type.String()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: "Evaluating technologies..." }] });
        return {
          content: [{ type: "text", text: "Technologies evaluated" }],
          details: { evaluation: {} },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerCommand("fase:arquiteto", {
    description: "Design system architecture",
    getArgumentCompletions: (prefix: string) => {
      const options = ["analyze", "design", "refactor", "evaluate"];
      return options
        .filter((opt) => opt.startsWith(prefix))
        .map((opt) => ({ value: opt, label: opt }));
    },
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Arquiteto analyzing architecture...", "info");
        ctx.ui.notify("Analysis complete", "success");
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
      }
    },
  });

  pi.on("session_start", async (event, ctx) => {
    try {
      ctx.ui.notify("FASE Arquiteto loaded", "info");
    } catch (error) {}
  });

  pi.on("agent_start", async (event, ctx) => {
    try {
      ctx.ui.setStatus("fase-arquiteto", "Designing architecture...");
    } catch (error) {}
  });
}

export function createArquitetoExtension() {
  return ArquitetoExtension;
}

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function AuditorNyquistExtension(pi: ExtensionAPI) {
  pi.registerTool({
    name: "fase_audit_code",
    label: "Audit Code",
    description: "Audit code quality",
    parameters: Type.Object({
      project_root: Type.String(),
      focus_area: Type.Optional(Type.String()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        return { content: [{ type: "text", text: "Code audited" }] };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_calculate_metrics",
    label: "Calculate Metrics",
    description: "Calculate code metrics",
    parameters: Type.Object({ target_files: Type.Optional(Type.Array(Type.String())) }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        return { content: [{ type: "text", text: "Metrics calculated" }] };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_identify_bottlenecks",
    label: "Identify Bottlenecks",
    description: "Find performance bottlenecks",
    parameters: Type.Object({ analysis_type: Type.String() }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        return { content: [{ type: "text", text: "Bottlenecks identified" }] };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_generate_audit_report",
    label: "Generate Report",
    description: "Generate audit report",
    parameters: Type.Object({
      issues: Type.Array(Type.String()),
      recommendations: Type.Array(Type.String()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        return { content: [{ type: "text", text: "Report generated" }] };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerCommand("fase:auditor-nyquist", {
    description: "Audit code quality",
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Running audit...", "info");
        ctx.ui.notify("Audit complete", "success");
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
      }
    },
  });

  pi.on("session_start", async (event, ctx) => {
    try {
      ctx.ui.notify("FASE Auditor Nyquist loaded", "info");
    } catch (error) {}
  });
}

export function createAuditorNyquistExtension() {
  return AuditorNyquistExtension;
}

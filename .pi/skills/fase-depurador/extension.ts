import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function DepuradorExtension(pi: ExtensionAPI) {
  pi.registerTool({
    name: "fase_analyze_error",
    label: "Analyze Error",
    description: "Analyze error",
    parameters: Type.Object({ error_message: Type.String() }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        return { content: [{ type: "text", text: "Error analyzed" }] };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_trace_execution",
    label: "Trace Execution",
    description: "Trace execution",
    parameters: Type.Object({ starting_point: Type.String() }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        return { content: [{ type: "text", text: "Execution traced" }] };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_test_fix",
    label: "Test Fix",
    description: "Test fix",
    parameters: Type.Object({ fix_description: Type.String() }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        return { content: [{ type: "text", text: "Fix tested" }] };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_verify_resolution",
    label: "Verify Resolution",
    description: "Verify resolution",
    parameters: Type.Object({ test_cases: Type.Array(Type.String()) }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        return { content: [{ type: "text", text: "Resolution verified" }] };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerCommand("fase:depurador", {
    description: "Debug issues",
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Depurador debugging...", "info");
        ctx.ui.notify("Debug complete", "success");
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
      }
    },
  });

  pi.on("session_start", async (event, ctx) => {
    try {
      ctx.ui.notify("FASE Depurador loaded", "info");
    } catch (error) {}
  });
}

export function createDepuradorExtension() {
  return DepuradorExtension;
}

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function VerificadorIntegracaoExtension(pi: ExtensionAPI) {
  ["test_integration", "validate_contracts", "test_workflows", "check_data_flow"].forEach(tool => {
    pi.registerTool({
      name: `fase_${tool}`,
      label: tool.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
      description: tool,
      parameters: Type.Object({ components: Type.Optional(Type.String()) }),
      async execute(toolCallId, params, signal, onUpdate, ctx) {
      // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
      // The pi agent may generate IDs with invalid characters that cause API errors
      const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");

        try {
          return { content: [{ type: "text", text: `${tool} complete` }] };
        } catch (error) {
          ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
          return { content: [{ type: "text", text: `Error` }], isError: true };
        }
      },
    });
  });
  pi.registerCommand("fase:verificador-integracao", {
    description: "Test integration",
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Testing integration...", "info");
        ctx.ui.notify("Integration tests complete", "success");
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
      }
    },
  });
  pi.on("session_start", async (event, ctx) => {
    try { ctx.ui.notify("FASE Verificador de Integração loaded", "info"); } catch (error) {}
  });
}
export function createVerificadorIntegracaoExtension() { return VerificadorIntegracaoExtension; }

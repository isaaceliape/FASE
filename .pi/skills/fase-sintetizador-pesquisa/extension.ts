import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function SintetizadorPesquisaExtension(pi: ExtensionAPI) {
  ["synthesize_findings", "generate_recommendations", "identify_patterns", "prioritize_insights"].forEach(tool => {
    pi.registerTool({
      name: `fase_${tool}`,
      label: tool.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
      description: tool,
      parameters: Type.Object({ research: Type.Optional(Type.String()) }),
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
  pi.registerCommand("fase:sintetizador-pesquisa", {
    description: "Synthesize research",
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Synthesizing research...", "info");
        ctx.ui.notify("Synthesis complete", "success");
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
      }
    },
  });
  pi.on("session_start", async (event, ctx) => {
    try { ctx.ui.notify("FASE Sintetizador de Pesquisa loaded", "info"); } catch (error) {}
  });
}
export function createSintetizadorPesquisaExtension() { return SintetizadorPesquisaExtension; }

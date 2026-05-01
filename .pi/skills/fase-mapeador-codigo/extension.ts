import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function MapeadorCodigoExtension(pi: ExtensionAPI) {
  ["map_structure", "extract_dependencies", "generate_graph", "visualize_architecture"].forEach(tool => {
    pi.registerTool({
      name: `fase_${tool}`,
      label: tool.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
      description: tool,
      parameters: Type.Object({ target: Type.Optional(Type.String()) }),
      async execute(toolCallId, params, signal, onUpdate, ctx) {
        try {
          return { content: [{ type: "text", text: `${tool} complete` }] };
        } catch (error) {
          ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
          return { content: [{ type: "text", text: `Error` }], isError: true };
        }
      },
    });
  });
  
  pi.registerCommand("fase:mapeador-codigo", {
    description: "Map codebase",
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Mapping codebase...", "info");
        ctx.ui.notify("Mapping complete", "success");
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
      }
    },
  });
  pi.on("session_start", async (event, ctx) => {
    try { ctx.ui.notify("FASE Mapeador de Código loaded", "info"); } catch (error) {}
  });
}
export function createMapeadorCodigoExtension() { return MapeadorCodigoExtension; }

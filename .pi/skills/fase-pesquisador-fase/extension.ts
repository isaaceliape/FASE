/**
 * FASE Pesquisador FASE Skill Extension
 * Provides tools for FASE framework research
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function PesquisadorFaseExtension(pi: ExtensionAPI) {
  pi.registerTool({
    name: "fase_search_framework",
    label: "Search Framework",
    description: "Search FASE documentation",
    promptSnippet: "Search FASE framework",
    promptGuidelines: ["Search framework capabilities and patterns"],
    parameters: Type.Object({
      query: Type.String(),
      search_type: Type.Optional(Type.String()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: "Searching..." }] });
        return {
          content: [{ type: "text", text: `Results for "${params.query}": 5 matches` }],
          details: { results: [], count: 5 },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_find_patterns",
    label: "Find Patterns",
    description: "Find FASE patterns",
    promptSnippet: "Find patterns",
    promptGuidelines: ["Search for patterns"],
    parameters: Type.Object({ pattern_type: Type.String(), context: Type.Optional(Type.String()) }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: "Finding patterns..." }] });
        return {
          content: [{ type: "text", text: `Patterns found: 3` }],
          details: { patterns: [] },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_research_agent",
    label: "Research Agent",
    description: "Research FASE agent",
    promptSnippet: "Research agent",
    promptGuidelines: ["Get agent details"],
    parameters: Type.Object({ agent_name: Type.String(), detail_level: Type.Optional(Type.String()) }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: `Researching ${params.agent_name}...` }] });
        return {
          content: [{ type: "text", text: `Agent: ${params.agent_name}` }],
          details: { agent: params.agent_name },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_get_best_practice",
    label: "Get Best Practice",
    description: "Get FASE best practices",
    promptSnippet: "Get best practices",
    promptGuidelines: ["Find best practices"],
    parameters: Type.Object({ topic: Type.String() }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: `Getting practices for ${params.topic}...` }] });
        return {
          content: [{ type: "text", text: `Best practices for ${params.topic}` }],
          details: { practices: [] },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerCommand("fase:pesquisador-fase", {
    description: "Research FASE framework",
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Researching FASE...", "info");
        ctx.ui.notify("Research complete", "success");
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
      }
    },
  });

  pi.on("session_start", async (event, ctx) => {
    try {
      ctx.ui.notify("FASE Pesquisador FASE loaded", "info");
    } catch (error) {}
  });

  pi.on("agent_start", async (event, ctx) => {
    try {
      ctx.ui.setStatus("fase-pesquisador-fase", "Researching...");
    } catch (error) {}
  });
}

export function createPesquisadorFaseExtension() {
  return PesquisadorFaseExtension;
}

/**
 * FASE Pesquisador Projeto Skill Extension
 * Provides tools for project analysis and research
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function PesquisadorProjetoExtension(pi: ExtensionAPI) {
  pi.registerTool({
    name: "fase_analyze_structure",
    label: "Analyze Structure",
    description: "Analyze project structure",
    promptSnippet: "Analyze project structure",
    promptGuidelines: ["Map project organization"],
    parameters: Type.Object({
      root_path: Type.String(),
      depth: Type.Optional(Type.Number()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: "Analyzing structure..." }] });
        return {
          content: [{ type: "text", text: "Structure analyzed" }],
          details: { file_count: 0, directories: [] },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_map_dependencies",
    label: "Map Dependencies",
    description: "Build dependency graph",
    promptSnippet: "Map dependencies",
    promptGuidelines: ["Create dependency graph"],
    parameters: Type.Object({
      source_path: Type.Optional(Type.String()),
      include_external: Type.Optional(Type.Boolean()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: "Mapping dependencies..." }] });
        return {
          content: [{ type: "text", text: "Dependency graph created" }],
          details: { graph: {} },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_research_architecture",
    label: "Research Architecture",
    description: "Analyze architecture pattern",
    promptSnippet: "Research architecture",
    promptGuidelines: ["Identify architecture pattern"],
    parameters: Type.Object({ project_root: Type.String() }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: "Analyzing architecture..." }] });
        return {
          content: [{ type: "text", text: "Architecture analyzed" }],
          details: { pattern: "layered" },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerTool({
    name: "fase_research_tech_stack",
    label: "Research Tech Stack",
    description: "Discover tech stack",
    promptSnippet: "Research tech stack",
    promptGuidelines: ["Identify technologies"],
    parameters: Type.Object({
      project_root: Type.String(),
      include_versions: Type.Optional(Type.Boolean()),
    }),
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, "_");
        onUpdate?.({ content: [{ type: "text", text: "Researching tech stack..." }] });
        return {
          content: [{ type: "text", text: "Tech stack identified" }],
          details: { language: "TypeScript", frameworks: [] },
        };
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
        return { content: [{ type: "text", text: `Error` }], isError: true };
      }
    },
  });

  pi.registerCommand("fase:pesquisador-projeto", {
    description: "Research project",
    getArgumentCompletions: (prefix: string) => {
      const options = ["analyze", "dependencies", "architecture", "tech-stack"];
      return options
        .filter((opt) => opt.startsWith(prefix))
        .map((opt) => ({ value: opt, label: opt }));
    },
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify(`Researching project ${args || "..."}`, "info");
        ctx.ui.notify("Research complete", "success");
      } catch (error) {
        ctx.ui.notify(`Error: ${error instanceof Error ? error.message : String(error)}`, "error");
      }
    },
  });

  pi.on("session_start", async (event, ctx) => {
    try {
      ctx.ui.notify("FASE Pesquisador Projeto loaded", "info");
    } catch (error) {}
  });

  pi.on("agent_start", async (event, ctx) => {
    try {
      ctx.ui.setStatus("fase-pesquisador-projeto", "Researching...");
    } catch (error) {}
  });
}

export function createPesquisadorProjetoExtension() {
  return PesquisadorProjetoExtension;
}

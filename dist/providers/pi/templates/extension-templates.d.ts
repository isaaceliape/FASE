/**
 * Extension Template Library for Pi Extensions
 *
 * Provides reusable templates for common extension patterns:
 * - Tool registration patterns
 * - Command registration patterns
 * - Event handler patterns
 * - UI component patterns
 *
 * Used by extension-generator.ts to ensure consistency across all generated extensions.
 *
 * @module providers/pi/templates/extension-templates
 */
/**
 * Basic tool template with error handling and type safety
 */
export declare const TOOL_TEMPLATE = "\n  pi.registerTool({\n    name: \"{{TOOL_NAME}}\",\n    label: \"{{TOOL_LABEL}}\",\n    description: \"{{TOOL_DESCRIPTION}}\",\n    promptSnippet: \"{{PROMPT_SNIPPET}}\",\n    promptGuidelines: [\n      \"{{GUIDELINE_1}}\",\n      {{#if GUIDELINE_2}}\"{{GUIDELINE_2}}\",{{/if}}\n    ],\n    parameters: {{PARAMETERS_SCHEMA}},\n    async execute(toolCallId, params, signal, onUpdate, ctx) {\n      try {\n        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$\n        // The pi agent may generate IDs with invalid characters that cause API errors\n        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, '_');\n\n        // {{IMPLEMENTATION_NOTES}}\n\n        // Stream progress\n        onUpdate?.({\n          content: [{ type: \"text\", text: \"Processing...\" }],\n        });\n\n        // TODO: Implement tool logic here\n\n        return {\n          content: [\n            { type: \"text\", text: \"Tool {{TOOL_NAME}} completed\" },\n          ],\n          details: { result: \"success\", toolCallId: sanitizedToolCallId },\n        };\n      } catch (error) {\n        ctx.ui.notify(\n          `Error in {{TOOL_NAME}}: ${error instanceof Error ? error.message : String(error)}`,\n          \"error\"\n        );\n        return {\n          content: [\n            { type: \"text\", text: `Error: ${error instanceof Error ? error.message : String(error)}` },\n          ],\n          details: { error: error instanceof Error ? error.message : String(error) },\n          isError: true,\n        };\n      }\n    },\n  });\n";
/**
 * Command template with argument completion
 */
export declare const COMMAND_TEMPLATE = "\n  pi.registerCommand(\"{{COMMAND_NAME}}\", {\n    description: \"{{COMMAND_DESCRIPTION}}\",\n    {{#if HAS_COMPLETION}}\n    getArgumentCompletions: (prefix: string) => {\n      const options = {{COMPLETION_OPTIONS}};\n      return options\n        .filter((opt) => opt.startsWith(prefix))\n        .map((opt) => ({ value: opt, label: opt }));\n    },\n    {{/if}}\n    handler: async (args, ctx) => {\n      try {\n        ctx.ui.notify(\"Executing /{{COMMAND_NAME}}\", \"info\");\n\n        // {{IMPLEMENTATION_NOTES}}\n\n        // TODO: Implement command handler here\n\n        ctx.ui.notify(\"/{{COMMAND_NAME}} completed successfully\", \"success\");\n      } catch (error) {\n        ctx.ui.notify(\n          `Error in /{{COMMAND_NAME}}: ${error instanceof Error ? error.message : String(error)}`,\n          \"error\"\n        );\n      }\n    },\n  });\n";
/**
 * Session lifecycle handler template
 */
export declare const SESSION_HANDLER_TEMPLATE = "\n  pi.on(\"{{EVENT_NAME}}\", async (event, ctx) => {\n    try {\n      // {{EVENT_DESCRIPTION}}\n\n      {{#switch EVENT_NAME}}\n        {{#case \"session_start\"}}\n        ctx.ui.notify(\"Extension initialized for {{EXTENSION_NAME}}\", \"info\");\n        {{/case}}\n        {{#case \"session_shutdown\"}}\n        // Clean up resources\n        {{/case}}\n        {{#default}}\n        // TODO: Implement {{EVENT_NAME}} handler\n        {{/default}}\n      {{/switch}}\n    } catch (error) {\n      ctx.ui.notify(\n        `Error in {{EVENT_NAME}} handler: ${error instanceof Error ? error.message : String(error)}`,\n        \"error\"\n      );\n    }\n  });\n";
/**
 * Tool execution handler template (pre/post processing)
 */
export declare const TOOL_HANDLER_TEMPLATE = "\n  pi.on(\"{{HANDLER_TYPE}}\", async (event, ctx) => {\n    try {\n      {{#if IS_PRE_CALL}}\n      // Pre-validation before tool execution\n      if (event.toolName === \"{{TARGET_TOOL}}\") {\n        // Validate parameters\n        if (!event.input.{{REQUIRED_PARAM}}) {\n          return { block: true, reason: \"Missing required parameter: {{REQUIRED_PARAM}}\" };\n        }\n        {{#if PARAM_TRANSFORMATION}}\n        // Transform parameters if needed\n        event.input.{{PARAM_NAME}} = transform(event.input.{{PARAM_NAME}});\n        {{/if}}\n      }\n      {{else if IS_POST_RESULT}}\n      // Post-processing after tool execution\n      if (event.toolName === \"{{TARGET_TOOL}}\") {\n        // Process result\n        return {\n          content: event.content,\n          details: { ...event.details, processed: true },\n        };\n      }\n      {{/if}}\n    } catch (error) {\n      ctx.ui.notify(\n        `Error in {{HANDLER_TYPE}} handler: ${error instanceof Error ? error.message : String(error)}`,\n        \"error\"\n      );\n    }\n  });\n";
/**
 * Widget UI component template
 */
export declare const WIDGET_TEMPLATE = "\n  pi.on(\"{{TRIGGER_EVENT}}\", async (event, ctx) => {\n    try {\n      if (!ctx.hasUI) return;\n\n      // {{WIDGET_DESCRIPTION}}\n\n      const lines: string[] = [\n        \"{{WIDGET_TITLE}}\",\n        \"\u2500\".repeat({{WIDGET_TITLE_LENGTH}}),\n      ];\n\n      {{#if INCLUDE_STATUS}}\n      lines.push(`Status: {{STATUS_VALUE}}`);\n      {{/if}}\n\n      {{#if INCLUDE_PROGRESS}}\n      lines.push(`Progress: {{PROGRESS_VALUE}}%`);\n      {{/if}}\n\n      {{#if INCLUDE_DETAILS}}\n      lines.push(\"Details:\");\n      {{#each DETAILS}}\n      lines.push(`  \u2022 {{this}}`);\n      {{/each}}\n      {{/if}}\n\n      ctx.ui.setWidget(\"{{WIDGET_NAME}}\", lines);\n    } catch (error) {\n      ctx.ui.notify(\n        `Error updating {{WIDGET_NAME}}: ${error instanceof Error ? error.message : String(error)}`,\n        \"error\"\n      );\n    }\n  });\n";
/**
 * Status indicator template
 */
export declare const STATUS_TEMPLATE = "\n  pi.on(\"{{TRIGGER_EVENT}}\", async (event, ctx) => {\n    try {\n      if (!ctx.hasUI) return;\n\n      ctx.ui.setStatus(\"{{STATUS_ID}}\", \"{{STATUS_TEXT}}\");\n    } catch (error) {\n      ctx.ui.notify(\n        `Error updating status: ${error instanceof Error ? error.message : String(error)}`,\n        \"error\"\n      );\n    }\n  });\n";
/**
 * Notification template
 */
export declare const NOTIFICATION_TEMPLATE = "\n  pi.on(\"{{TRIGGER_EVENT}}\", async (event, ctx) => {\n    try {\n      if (!ctx.hasUI) return;\n\n      ctx.ui.notify(\"{{NOTIFICATION_MESSAGE}}\", \"{{NOTIFICATION_TYPE}}\");\n    } catch (error) {\n      // Silently fail notifications\n    }\n  });\n";
/**
 * Custom TUI component template
 */
export declare const CUSTOM_UI_TEMPLATE = "\n  pi.on(\"{{TRIGGER_EVENT}}\", async (event, ctx) => {\n    try {\n      if (!ctx.hasUI) return;\n\n      ctx.ui.custom((tui, theme, context) => {\n        return {\n          render(width: number): string[] {\n            // {{COMPONENT_DESCRIPTION}}\n\n            const lines: string[] = [];\n\n            // TODO: Implement custom rendering logic\n\n            lines.push(\"Custom component rendering\");\n\n            return lines;\n          },\n\n          handleInput?(key: string) {\n            // Handle keyboard input\n            // TODO: Implement input handling (arrow keys, enter, etc.)\n          },\n\n          invalidate() {\n            // Force re-render\n            // Called when state changes\n          },\n        };\n      });\n    } catch (error) {\n      ctx.ui.notify(\n        `Error rendering custom component: ${error instanceof Error ? error.message : String(error)}`,\n        \"error\"\n      );\n    }\n  });\n";
/**
 * Extension factory template
 */
export declare const EXTENSION_FACTORY_TEMPLATE = "/**\n * {{EXTENSION_TITLE}} Extension\n *\n * Provides tools, commands, event handlers, and UI for {{EXTENSION_NAME}}.\n * Generated from FASE agent: {{AGENT_NAME}}\n *\n * @see .pi/skills/{{SKILL_NAME}}/SKILL.md\n */\n\nimport type { ExtensionAPI } from \"@mariozechner/pi-coding-agent\";\nimport { Type } from \"typebox\";\n\nexport default function {{FACTORY_NAME}}(pi: ExtensionAPI) {\n  // \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n  // 1. CUSTOM TOOLS\n  // \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n  {{TOOLS_SECTION}}\n\n  // \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n  // 2. CUSTOM COMMANDS\n  // \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n  {{COMMANDS_SECTION}}\n\n  // \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n  // 3. EVENT HANDLERS\n  // \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n  {{HANDLERS_SECTION}}\n\n  // \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n  // 4. UI COMPONENTS\n  // \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n\n  {{UI_SECTION}}\n}\n";
/**
 * Error handling wrapper template
 */
export declare const ERROR_HANDLER_TEMPLATE = "\n  try {\n    {{PROTECTED_CODE}}\n  } catch (error) {\n    const message = error instanceof Error ? error.message : String(error);\n    ctx.ui.notify(`Error: ${message}`, \"error\");\n    {{#if RETHROW}}throw error;{{/if}}\n  }\n";
/**
 * State management helper template
 */
export declare const STATE_MANAGER_TEMPLATE = "\n  let extensionState = {\n    initialized: false,\n    currentPhase: null,\n    completedTasks: [],\n    errors: [],\n  };\n\n  pi.on(\"session_start\", async (event, ctx) => {\n    // Restore state from session if available\n    const entries = ctx.sessionManager.getEntries();\n    for (const entry of entries) {\n      if (entry.type === \"custom\" && entry.customType === \"{{EXTENSION_STATE_TYPE}}\") {\n        extensionState = { ...extensionState, ...entry.data };\n        break;\n      }\n    }\n  });\n\n  pi.on(\"session_shutdown\", async (event, ctx) => {\n    // Save state for next session\n    pi.appendEntry(\"{{EXTENSION_STATE_TYPE}}\", extensionState);\n  });\n";
/**
 * Parameter validation template
 */
export declare const PARAM_VALIDATION_TEMPLATE = "\n  // Validate required parameters\n  {{#each REQUIRED_PARAMS}}\n  if (!params.{{this.name}}) {\n    return {\n      content: [{ type: \"text\", text: \"Error: Missing required parameter '{{this.name}}'\" }],\n      isError: true,\n    };\n  }\n  {{/each}}\n\n  // Validate parameter types and ranges\n  {{#each VALIDATED_PARAMS}}\n  if (typeof params.{{this.name}} !== \"{{this.type}}\") {\n    return {\n      content: [{ type: \"text\", text: \"Error: Parameter '{{this.name}}' must be {{this.type}}\" }],\n      isError: true,\n    };\n  }\n  {{/each}}\n";
/**
 * Template renderer
 *
 * Simple variable replacement in templates.
 * Supports {{VAR}} syntax for single variables.
 */
export declare function renderTemplate(template: string, variables: Record<string, unknown>): string;
/**
 * Get template for extension component type
 *
 * @param componentType - Type of component (tool, command, widget, etc.)
 * @returns Template string with placeholders
 */
export declare function getTemplate(componentType: 'tool' | 'command' | 'session_handler' | 'tool_handler' | 'widget' | 'status' | 'notification' | 'custom_ui' | 'factory' | 'error_handler' | 'state_manager' | 'param_validation'): string;
/**
 * Template library helper class
 */
export declare class ExtensionTemplateLibrary {
    /**
     * Render a tool template
     *
     * @param toolConfig - Tool configuration
     * @returns Rendered tool code
     */
    static renderTool(toolConfig: {
        name: string;
        label: string;
        description: string;
        promptSnippet: string;
        guidelines: string[];
        implementation: string;
    }): string;
    /**
     * Render a command template
     *
     * @param commandConfig - Command configuration
     * @returns Rendered command code
     */
    static renderCommand(commandConfig: {
        name: string;
        description: string;
        implementation: string;
        completionOptions?: string[];
    }): string;
    /**
     * Render a widget template
     *
     * @param widgetConfig - Widget configuration
     * @returns Rendered widget code
     */
    static renderWidget(widgetConfig: {
        name: string;
        title: string;
        description: string;
        triggerEvent: string;
        includeStatus?: boolean;
        includeProgress?: boolean;
    }): string;
}

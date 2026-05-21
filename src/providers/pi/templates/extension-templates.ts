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
export const TOOL_TEMPLATE = `
  pi.registerTool({
    name: "{{TOOL_NAME}}",
    label: "{{TOOL_LABEL}}",
    description: "{{TOOL_DESCRIPTION}}",
    promptSnippet: "{{PROMPT_SNIPPET}}",
    promptGuidelines: [
      "{{GUIDELINE_1}}",
      {{#if GUIDELINE_2}}"{{GUIDELINE_2}}",{{/if}}
    ],
    parameters: {{PARAMETERS_SCHEMA}},
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, '_');

        // {{IMPLEMENTATION_NOTES}}

        // Stream progress
        onUpdate?.({
          content: [{ type: "text", text: "Processing..." }],
        });

        // TODO: Implement tool logic here

        return {
          content: [
            { type: "text", text: "Tool {{TOOL_NAME}} completed" },
          ],
          details: { result: "success", toolCallId: sanitizedToolCallId },
        };
      } catch (error) {
        ctx.ui.notify(
          \`Error in {{TOOL_NAME}}: \${error instanceof Error ? error.message : String(error)}\`,
          "error"
        );
        return {
          content: [
            { type: "text", text: \`Error: \${error instanceof Error ? error.message : String(error)}\` },
          ],
          details: { error: error instanceof Error ? error.message : String(error) },
          isError: true,
        };
      }
    },
  });
`;

/**
 * Command template with argument completion
 */
export const COMMAND_TEMPLATE = `
  pi.registerCommand("{{COMMAND_NAME}}", {
    description: "{{COMMAND_DESCRIPTION}}",
    {{#if HAS_COMPLETION}}
    getArgumentCompletions: (prefix: string) => {
      const options = {{COMPLETION_OPTIONS}};
      return options
        .filter((opt) => opt.startsWith(prefix))
        .map((opt) => ({ value: opt, label: opt }));
    },
    {{/if}}
    handler: async (args, ctx) => {
      try {
        ctx.ui.notify("Executing /{{COMMAND_NAME}}", "info");

        // {{IMPLEMENTATION_NOTES}}

        // TODO: Implement command handler here

        ctx.ui.notify("/{{COMMAND_NAME}} completed successfully", "success");
      } catch (error) {
        ctx.ui.notify(
          \`Error in /{{COMMAND_NAME}}: \${error instanceof Error ? error.message : String(error)}\`,
          "error"
        );
      }
    },
  });
`;

/**
 * Session lifecycle handler template
 */
export const SESSION_HANDLER_TEMPLATE = `
  pi.on("{{EVENT_NAME}}", async (event, ctx) => {
    try {
      // {{EVENT_DESCRIPTION}}

      {{#switch EVENT_NAME}}
        {{#case "session_start"}}
        ctx.ui.notify("Extension initialized for {{EXTENSION_NAME}}", "info");
        {{/case}}
        {{#case "session_shutdown"}}
        // Clean up resources
        {{/case}}
        {{#default}}
        // TODO: Implement {{EVENT_NAME}} handler
        {{/default}}
      {{/switch}}
    } catch (error) {
      ctx.ui.notify(
        \`Error in {{EVENT_NAME}} handler: \${error instanceof Error ? error.message : String(error)}\`,
        "error"
      );
    }
  });
`;

/**
 * Tool execution handler template (pre/post processing)
 */
export const TOOL_HANDLER_TEMPLATE = `
  pi.on("{{HANDLER_TYPE}}", async (event, ctx) => {
    try {
      {{#if IS_PRE_CALL}}
      // Pre-validation before tool execution
      if (event.toolName === "{{TARGET_TOOL}}") {
        // Validate parameters
        if (!event.input.{{REQUIRED_PARAM}}) {
          return { block: true, reason: "Missing required parameter: {{REQUIRED_PARAM}}" };
        }
        {{#if PARAM_TRANSFORMATION}}
        // Transform parameters if needed
        event.input.{{PARAM_NAME}} = transform(event.input.{{PARAM_NAME}});
        {{/if}}
      }
      {{else if IS_POST_RESULT}}
      // Post-processing after tool execution
      if (event.toolName === "{{TARGET_TOOL}}") {
        // Process result
        return {
          content: event.content,
          details: { ...event.details, processed: true },
        };
      }
      {{/if}}
    } catch (error) {
      ctx.ui.notify(
        \`Error in {{HANDLER_TYPE}} handler: \${error instanceof Error ? error.message : String(error)}\`,
        "error"
      );
    }
  });
`;

/**
 * Widget UI component template
 */
export const WIDGET_TEMPLATE = `
  pi.on("{{TRIGGER_EVENT}}", async (event, ctx) => {
    try {
      if (!ctx.hasUI) return;

      // {{WIDGET_DESCRIPTION}}

      const lines: string[] = [
        "{{WIDGET_TITLE}}",
        "─".repeat({{WIDGET_TITLE_LENGTH}}),
      ];

      {{#if INCLUDE_STATUS}}
      lines.push(\`Status: {{STATUS_VALUE}}\`);
      {{/if}}

      {{#if INCLUDE_PROGRESS}}
      lines.push(\`Progress: {{PROGRESS_VALUE}}%\`);
      {{/if}}

      {{#if INCLUDE_DETAILS}}
      lines.push("Details:");
      {{#each DETAILS}}
      lines.push(\`  • {{this}}\`);
      {{/each}}
      {{/if}}

      ctx.ui.setWidget("{{WIDGET_NAME}}", lines);
    } catch (error) {
      ctx.ui.notify(
        \`Error updating {{WIDGET_NAME}}: \${error instanceof Error ? error.message : String(error)}\`,
        "error"
      );
    }
  });
`;

/**
 * Status indicator template
 */
export const STATUS_TEMPLATE = `
  pi.on("{{TRIGGER_EVENT}}", async (event, ctx) => {
    try {
      if (!ctx.hasUI) return;

      ctx.ui.setStatus("{{STATUS_ID}}", "{{STATUS_TEXT}}");
    } catch (error) {
      ctx.ui.notify(
        \`Error updating status: \${error instanceof Error ? error.message : String(error)}\`,
        "error"
      );
    }
  });
`;

/**
 * Notification template
 */
export const NOTIFICATION_TEMPLATE = `
  pi.on("{{TRIGGER_EVENT}}", async (event, ctx) => {
    try {
      if (!ctx.hasUI) return;

      ctx.ui.notify("{{NOTIFICATION_MESSAGE}}", "{{NOTIFICATION_TYPE}}");
    } catch (error) {
      // Silently fail notifications
    }
  });
`;

/**
 * Custom TUI component template
 */
export const CUSTOM_UI_TEMPLATE = `
  pi.on("{{TRIGGER_EVENT}}", async (event, ctx) => {
    try {
      if (!ctx.hasUI) return;

      ctx.ui.custom((tui, theme, context) => {
        return {
          render(width: number): string[] {
            // {{COMPONENT_DESCRIPTION}}

            const lines: string[] = [];

            // TODO: Implement custom rendering logic

            lines.push("Custom component rendering");

            return lines;
          },

          handleInput?(key: string) {
            // Handle keyboard input
            // TODO: Implement input handling (arrow keys, enter, etc.)
          },

          invalidate() {
            // Force re-render
            // Called when state changes
          },
        };
      });
    } catch (error) {
      ctx.ui.notify(
        \`Error rendering custom component: \${error instanceof Error ? error.message : String(error)}\`,
        "error"
      );
    }
  });
`;

/**
 * Extension factory template
 */
export const EXTENSION_FACTORY_TEMPLATE = `/**
 * {{EXTENSION_TITLE}} Extension
 *
 * Provides tools, commands, event handlers, and UI for {{EXTENSION_NAME}}.
 * Generated from FASE agent: {{AGENT_NAME}}
 *
 * @see .pi/skills/{{SKILL_NAME}}/SKILL.md
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function {{FACTORY_NAME}}(pi: ExtensionAPI) {
  // ─────────────────────────────────────────────────────────────────────
  // 1. CUSTOM TOOLS
  // ─────────────────────────────────────────────────────────────────────

  {{TOOLS_SECTION}}

  // ─────────────────────────────────────────────────────────────────────
  // 2. CUSTOM COMMANDS
  // ─────────────────────────────────────────────────────────────────────

  {{COMMANDS_SECTION}}

  // ─────────────────────────────────────────────────────────────────────
  // 3. EVENT HANDLERS
  // ─────────────────────────────────────────────────────────────────────

  {{HANDLERS_SECTION}}

  // ─────────────────────────────────────────────────────────────────────
  // 4. UI COMPONENTS
  // ─────────────────────────────────────────────────────────────────────

  {{UI_SECTION}}
}
`;

/**
 * Error handling wrapper template
 */
export const ERROR_HANDLER_TEMPLATE = `
  try {
    {{PROTECTED_CODE}}
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    ctx.ui.notify(\`Error: \${message}\`, "error");
    {{#if RETHROW}}throw error;{{/if}}
  }
`;

/**
 * State management helper template
 */
export const STATE_MANAGER_TEMPLATE = `
  let extensionState = {
    initialized: false,
    currentPhase: null,
    completedTasks: [],
    errors: [],
  };

  pi.on("session_start", async (event, ctx) => {
    // Restore state from session if available
    const entries = ctx.sessionManager.getEntries();
    for (const entry of entries) {
      if (entry.type === "custom" && entry.customType === "{{EXTENSION_STATE_TYPE}}") {
        extensionState = { ...extensionState, ...entry.data };
        break;
      }
    }
  });

  pi.on("session_shutdown", async (event, ctx) => {
    // Save state for next session
    pi.appendEntry("{{EXTENSION_STATE_TYPE}}", extensionState);
  });
`;

/**
 * Parameter validation template
 */
export const PARAM_VALIDATION_TEMPLATE = `
  // Validate required parameters
  {{#each REQUIRED_PARAMS}}
  if (!params.{{this.name}}) {
    return {
      content: [{ type: "text", text: "Error: Missing required parameter '{{this.name}}'" }],
      isError: true,
    };
  }
  {{/each}}

  // Validate parameter types and ranges
  {{#each VALIDATED_PARAMS}}
  if (typeof params.{{this.name}} !== "{{this.type}}") {
    return {
      content: [{ type: "text", text: "Error: Parameter '{{this.name}}' must be {{this.type}}" }],
      isError: true,
    };
  }
  {{/each}}
`;

/**
 * Template renderer
 *
 * Simple variable replacement in templates.
 * Supports {{VAR}} syntax for single variables.
 */
export function renderTemplate(template: string, variables: Record<string, unknown>): string {
  let result = template;

  for (const [key, value] of Object.entries(variables)) {
    const placeholder = new RegExp(`{{${key}}}`, 'g');
    result = result.replace(placeholder, String(value));
  }

  return result;
}

/**
 * Get template for extension component type
 *
 * @param componentType - Type of component (tool, command, widget, etc.)
 * @returns Template string with placeholders
 */
export function getTemplate(
  componentType:
    | 'tool'
    | 'command'
    | 'session_handler'
    | 'tool_handler'
    | 'widget'
    | 'status'
    | 'notification'
    | 'custom_ui'
    | 'factory'
    | 'error_handler'
    | 'state_manager'
    | 'param_validation'
): string {
  switch (componentType) {
    case 'tool':
      return TOOL_TEMPLATE;
    case 'command':
      return COMMAND_TEMPLATE;
    case 'session_handler':
      return SESSION_HANDLER_TEMPLATE;
    case 'tool_handler':
      return TOOL_HANDLER_TEMPLATE;
    case 'widget':
      return WIDGET_TEMPLATE;
    case 'status':
      return STATUS_TEMPLATE;
    case 'notification':
      return NOTIFICATION_TEMPLATE;
    case 'custom_ui':
      return CUSTOM_UI_TEMPLATE;
    case 'factory':
      return EXTENSION_FACTORY_TEMPLATE;
    case 'error_handler':
      return ERROR_HANDLER_TEMPLATE;
    case 'state_manager':
      return STATE_MANAGER_TEMPLATE;
    case 'param_validation':
      return PARAM_VALIDATION_TEMPLATE;
    default:
      return '';
  }
}

/**
 * Template library helper class
 */
export class ExtensionTemplateLibrary {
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
  }): string {
    return renderTemplate(TOOL_TEMPLATE, {
      TOOL_NAME: toolConfig.name,
      TOOL_LABEL: toolConfig.label,
      TOOL_DESCRIPTION: toolConfig.description,
      PROMPT_SNIPPET: toolConfig.promptSnippet,
      GUIDELINE_1: toolConfig.guidelines[0] || '',
      GUIDELINE_2: toolConfig.guidelines[1] || '',
      IMPLEMENTATION_NOTES: toolConfig.implementation,
    });
  }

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
  }): string {
    return renderTemplate(COMMAND_TEMPLATE, {
      COMMAND_NAME: commandConfig.name,
      COMMAND_DESCRIPTION: commandConfig.description,
      IMPLEMENTATION_NOTES: commandConfig.implementation,
      HAS_COMPLETION: commandConfig.completionOptions ? 'true' : '',
      COMPLETION_OPTIONS: JSON.stringify(commandConfig.completionOptions || []),
    });
  }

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
  }): string {
    return renderTemplate(WIDGET_TEMPLATE, {
      WIDGET_NAME: widgetConfig.name,
      WIDGET_TITLE: widgetConfig.title,
      WIDGET_TITLE_LENGTH: widgetConfig.title.length,
      WIDGET_DESCRIPTION: widgetConfig.description,
      TRIGGER_EVENT: widgetConfig.triggerEvent,
      INCLUDE_STATUS: widgetConfig.includeStatus ? 'true' : '',
      INCLUDE_PROGRESS: widgetConfig.includeProgress ? 'true' : '',
    });
  }
}

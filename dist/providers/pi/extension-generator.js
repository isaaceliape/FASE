/**
 * Extension Generator for FASE → Pi Extensions
 *
 * Generates TypeScript extensions that provide:
 * - Custom tools (fase_validate_plan, fase_execute_task, etc.)
 * - Custom commands (/fase:plan, /fase:execute, etc.)
 * - Event handlers (session_start, tool_call, tool_result, etc.)
 * - UI components (status widgets, progress indicators, etc.)
 *
 * Works with skill-converter.ts output to create complete skill + extension pairs.
 *
 * @module providers/pi/extension-generator
 */
/**
 * Tool Code Generator
 *
 * Generates TypeScript tool registration code from tool definitions.
 */
class ToolCodeGenerator {
    /**
     * Generate pi tool registration code
     *
     * @param tool - Tool definition
     * @returns TypeScript code for tool registration
     */
    static generateToolCode(tool) {
        const paramSchema = JSON.stringify(tool.parametersSchema, null, 2);
        return `
  // Tool: ${tool.name}
  pi.registerTool({
    name: "${tool.name}",
    label: "${tool.label}",
    description: "${tool.description}",
    promptSnippet: "${tool.promptSnippet}",
    promptGuidelines: [
      ${tool.promptGuidelines.map((g) => `"${g}"`).join(',\n      ')}
    ],
    parameters: ${paramSchema},
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      try {
        // Sanitize toolCallId to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
        // The pi agent may generate IDs with invalid characters that cause API errors
        const sanitizedToolCallId = toolCallId.replace(/[^a-zA-Z0-9_-]/g, '_');

        // TODO: Implement tool logic
        // Implementation: ${tool.implementation}

        onUpdate?.({
          content: [{ type: "text", text: "Processing..." }],
        });

        // Placeholder result
        return {
          content: [
            { type: "text", text: "Tool executed: ${tool.name}" },
          ],
          details: { params, toolCallId: sanitizedToolCallId },
        };
      } catch (error) {
        ctx.ui.notify(\`Error in ${tool.name}: \${error.message}\`, "error");
        return {
          content: [{ type: "text", text: \`Error: \${error.message}\` }],
          details: { error: error.message },
          isError: true,
        };
      }
    },
  });
`;
    }
    /**
     * Generate all tool registrations for an extension
     *
     * @param tools - Array of tool definitions
     * @returns Combined TypeScript code
     */
    static generateAllTools(tools) {
        if (tools.length === 0) {
            return '  // No custom tools defined';
        }
        return tools.map((tool) => this.generateToolCode(tool)).join('\n');
    }
}
/**
 * Command Code Generator
 *
 * Generates TypeScript command registration code.
 */
class CommandCodeGenerator {
    /**
     * Generate pi command registration code
     *
     * @param command - Command definition
     * @returns TypeScript code for command registration
     */
    static generateCommandCode(command) {
        const completions = command.argumentCompletion
            ? `
  getArgumentCompletions: (prefix: string) => {
    const options = ${JSON.stringify(command.argumentCompletion)};
    return options
      .filter(opt => opt.startsWith(prefix))
      .map(opt => ({ value: opt, label: opt }));
  },`
            : '';
        return `
  // Command: ${command.name}
  pi.registerCommand("${command.name}", {
    description: "${command.description}",${completions}
    handler: async (args, ctx) => {
      try {
        // TODO: Implement command handler
        // Implementation: ${command.handler}

        ctx.ui.notify(\`Executing /${command.name}\`, "info");

        // Placeholder implementation
        ctx.ui.notify(\`Command /${command.name} completed\`, "success");
      } catch (error) {
        ctx.ui.notify(\`Error in /${command.name}: \${error.message}\`, "error");
      }
    },
  });
`;
    }
    /**
     * Generate all command registrations
     *
     * @param commands - Array of command definitions
     * @returns Combined TypeScript code
     */
    static generateAllCommands(commands) {
        if (commands.length === 0) {
            return '  // No custom commands defined';
        }
        return commands.map((cmd) => this.generateCommandCode(cmd)).join('\n');
    }
}
/**
 * Event Handler Code Generator
 *
 * Generates TypeScript event handler registration code.
 */
class EventHandlerCodeGenerator {
    /**
     * Generate event handler registration code
     *
     * @param handler - Event handler definition
     * @returns TypeScript code
     */
    static generateHandlerCode(handler) {
        const blocking = handler.blocking ? '// Can block execution' : '// Non-blocking';
        return `
  // Event: ${handler.event}
  // ${blocking}
  pi.on("${handler.event}", async (event, ctx) => {
    try {
      // TODO: Implement event handler
      // Implementation: ${handler.implementation}

      // Placeholder
    } catch (error) {
      ctx.ui.notify(\`Error in ${handler.event} handler: \${error.message}\`, "error");
    }
  });
`;
    }
    /**
     * Generate standard event handlers for all FASE extensions
     *
     * @param agentName - Agent name for naming context
     * @returns TypeScript code with standard handlers
     */
    static generateStandardHandlers(agentName) {
        return `
  // Standard handlers for all FASE extensions

  pi.on("session_start", async (event, ctx) => {
    ctx.ui.notify("FASE ${agentName} extension loaded", "info");
  });

  pi.on("session_shutdown", async (event, ctx) => {
    // Cleanup if needed
  });

  pi.on("agent_start", async (event, ctx) => {
    ctx.ui.setStatus("fase-${agentName}", "Agent processing...");
  });

  pi.on("agent_end", async (event, ctx) => {
    ctx.ui.setStatus("fase-${agentName}", "Complete");
  });
`;
    }
    /**
     * Generate all event handlers
     *
     * @param handlers - Custom event handlers
     * @param agentName - Agent name for standard handlers
     * @returns Combined TypeScript code
     */
    static generateAllHandlers(handlers, agentName) {
        const customHandlers = handlers.length > 0
            ? handlers.map((h) => this.generateHandlerCode(h)).join('\n')
            : '// No additional custom handlers';
        return this.generateStandardHandlers(agentName) + '\n' + customHandlers;
    }
}
/**
 * UI Component Code Generator
 *
 * Generates TypeScript UI component registration code.
 */
class UIComponentCodeGenerator {
    /**
     * Generate UI component code
     *
     * @param component - UI component definition
     * @returns TypeScript code
     */
    static generateComponentCode(component) {
        switch (component.type) {
            case 'widget':
                return `
  // Widget: ${component.name}
  pi.on("${component.triggerOn}", async (event, ctx) => {
    // TODO: Implement widget
    // Implementation: ${component.implementation}
    
    ctx.ui.setWidget("${component.name}", [
      "Status: Processing",
      "Detail 1: ...",
      "Detail 2: ...",
    ]);
  });
`;
            case 'status':
                return `
  // Status indicator: ${component.name}
  pi.on("${component.triggerOn}", async (event, ctx) => {
    // TODO: Implement status display
    // Implementation: ${component.implementation}
    
    ctx.ui.setStatus("${component.name}", "Ready");
  });
`;
            case 'notification':
                return `
  // Notification: ${component.name}
  pi.on("${component.triggerOn}", async (event, ctx) => {
    // TODO: Implement notification
    // Implementation: ${component.implementation}
    
    ctx.ui.notify("${component.name} triggered", "info");
  });
`;
            case 'custom':
                return `
  // Custom component: ${component.name}
  pi.on("${component.triggerOn}", async (event, ctx) => {
    // TODO: Implement custom component
    // Implementation: ${component.implementation}
    
    if (ctx.hasUI) {
      ctx.ui.custom((tui, theme, context) => {
        return {
          render(width: number): string[] {
            return ["Custom component rendering"];
          },
          handleInput?(key: string) {
            // Handle keyboard input
          },
          invalidate() {
            // Force re-render
          },
        };
      });
    }
  });
`;
            default:
                return '';
        }
    }
    /**
     * Generate all UI components
     *
     * @param components - UI component definitions
     * @returns Combined TypeScript code
     */
    static generateAllComponents(components) {
        if (components.length === 0) {
            return '  // No custom UI components defined';
        }
        return components.map((comp) => this.generateComponentCode(comp)).join('\n');
    }
}
/**
 * Main Extension Code Generator
 *
 * Orchestrates generation of complete extension TypeScript file.
 */
export class ExtensionGenerator {
    /**
     * Generate complete extension TypeScript file
     *
     * @param agent - Parsed FASE agent structure
     * @param skillMetadata - Skill metadata
     * @param extensionConfig - Extension configuration (tools, commands, etc.)
     * @returns Complete TypeScript extension code
     */
    generateExtension(agent, skillMetadata, extensionConfig) {
        const agentName = agent.metadata.name.split('-').pop() || 'fase';
        const agentTitle = this.humanizeAgentName(agentName);
        const imports = this.generateImports();
        const factorySignature = this.generateFactorySignature(agentName);
        const toolsCode = ToolCodeGenerator.generateAllTools(extensionConfig.tools);
        const commandsCode = CommandCodeGenerator.generateAllCommands(extensionConfig.commands);
        const handlersCode = EventHandlerCodeGenerator.generateAllHandlers(extensionConfig.eventHandlers, agentName);
        const uiCode = UIComponentCodeGenerator.generateAllComponents(extensionConfig.uiComponents ?? []);
        return `/**
 * FASE ${agentTitle} Skill Extension
 *
 * Provides custom tools, commands, event handlers, and UI components
 * for the FASE ${agentTitle} skill.
 *
 * Generated from FASE agent: ${agent.metadata.name}
 * Skill metadata: ${skillMetadata.name}
 *
 * This extension runs as a pi coding agent extension, enabling:
 * - LLM-callable tools for ${agentTitle} workflow
 * - User commands (/) for interactive control
 * - Event-driven orchestration of multi-step processes
 * - UI widgets and status indicators
 *
 * @see .pi/skills/${skillMetadata.name}/SKILL.md
 */

${imports}

${factorySignature}
  // ─────────────────────────────────────────────────────────────────────
  // 1. CUSTOM TOOLS
  // ─────────────────────────────────────────────────────────────────────
  // Tools that the LLM can call to perform ${agentTitle} operations.

${toolsCode}

  // ─────────────────────────────────────────────────────────────────────
  // 2. CUSTOM COMMANDS
  // ─────────────────────────────────────────────────────────────────────
  // Commands that users can invoke via / prefix (e.g., /fase:${agentName})

${commandsCode}

  // ─────────────────────────────────────────────────────────────────────
  // 3. EVENT HANDLERS
  // ─────────────────────────────────────────────────────────────────────
  // Hooks into pi agent lifecycle for orchestration and state management.

${handlersCode}

  // ─────────────────────────────────────────────────────────────────────
  // 4. UI COMPONENTS
  // ─────────────────────────────────────────────────────────────────────
  // Widgets, status displays, and custom UI for user feedback.

${uiCode}
}
`;
    }
    /**
     * Generate import statements
     *
     * @returns TypeScript import statements
     */
    generateImports() {
        return `import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";`;
    }
    /**
     * Generate extension factory function signature
     *
     * @param agentName - Agent name
     * @returns Function signature
     */
    generateFactorySignature(agentName) {
        const funcName = agentName.charAt(0).toUpperCase() + agentName.slice(1) + 'Extension';
        return `export default function ${funcName}(pi: ExtensionAPI) {`;
    }
    /**
     * Humanize agent name (fase_executor -> Executor, fase_planejador -> Planejador)
     *
     * @param agentName - Agent name
     * @returns Humanized name
     */
    humanizeAgentName(agentName) {
        return agentName
            .split('-')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }
}
/**
 * Extract extension configuration from FASE agent
 *
 * Analyzes agent structure to build ExtensionConfig with tools, commands, etc.
 */
export class ExtensionConfigBuilder {
    /**
     * Build extension configuration from parsed agent
     *
     * @param agent - Parsed FASE agent structure
     * @param skillMetadata - Skill metadata
     * @returns Extension configuration
     */
    buildExtensionConfig(agent, skillMetadata) {
        const agentName = agent.metadata.name.split('-').pop() || 'fase';
        const agentType = this.inferAgentType(agentName);
        // Extract tools based on agent type
        const tools = this.extractTools(agent, agentName);
        // Build commands based on agent structure
        const commands = this.buildCommands(agentName, agentType);
        // Build event handlers based on execution flow
        const eventHandlers = this.buildEventHandlers(agent, agentType);
        // Build UI components
        const uiComponents = this.buildUIComponents(agentType);
        return {
            name: skillMetadata.name,
            tools,
            commands,
            eventHandlers,
            uiComponents,
        };
    }
    /**
     * Extract tool definitions from agent
     *
     * @param agent - Parsed agent
     * @param agentName - Agent name for naming
     * @returns Array of tool definitions
     */
    extractTools(agent, agentName) {
        const tools = [];
        // Base tool for agent type
        switch (agentName) {
            case 'planejador':
                tools.push({
                    name: 'fase_validate_plan',
                    label: 'Validate Plan',
                    description: 'Validates PLANO.md structure and dependencies',
                    promptSnippet: 'Validate FASE plan files',
                    promptGuidelines: ['Use fase_validate_plan to check plan structure before execution'],
                    parametersSchema: {
                        type: 'object',
                        properties: {
                            plan_path: { type: 'string', description: 'Path to PLANO.md' },
                        },
                        required: ['plan_path'],
                    },
                    implementation: 'Validates frontmatter, task structure, and dependencies',
                });
                tools.push({
                    name: 'fase_analyze_dependencies',
                    label: 'Analyze Dependencies',
                    description: 'Builds dependency graph for tasks',
                    promptSnippet: 'Analyze task dependencies and parallel opportunities',
                    promptGuidelines: ['Use to find parallelizable work'],
                    parametersSchema: {
                        type: 'object',
                        properties: {
                            plan_path: { type: 'string', description: 'Path to PLANO.md' },
                        },
                        required: ['plan_path'],
                    },
                    implementation: 'Builds dependency graph, identifies stages',
                });
                break;
            case 'executor':
                tools.push({
                    name: 'fase_execute_task',
                    label: 'Execute Task',
                    description: 'Executes a single task from a plan',
                    promptSnippet: 'Execute FASE plan tasks',
                    promptGuidelines: ['Use fase_execute_task to run individual tasks with error handling'],
                    parametersSchema: {
                        type: 'object',
                        properties: {
                            task_id: { type: 'string', description: 'Task identifier' },
                            context: { type: 'object', description: 'Execution context' },
                        },
                        required: ['task_id'],
                    },
                    implementation: 'Executes task, handles deviations, creates checkpoint',
                });
                break;
            case 'verificador':
                tools.push({
                    name: 'fase_verify_quality',
                    label: 'Verify Quality',
                    description: 'Checks code quality metrics',
                    promptSnippet: 'Verify code quality',
                    promptGuidelines: ['Use to validate implementation quality'],
                    parametersSchema: {
                        type: 'object',
                        properties: {
                            files: { type: 'array', items: { type: 'string' } },
                        },
                        required: ['files'],
                    },
                    implementation: 'Checks quality metrics, reports issues',
                });
                break;
            default:
                tools.push({
                    name: `fase_${agentName}_action`,
                    label: `${agentName} Action`,
                    description: `Execute ${agentName} operations`,
                    promptSnippet: `Execute ${agentName} workflow`,
                    promptGuidelines: [`Use to perform ${agentName} tasks`],
                    parametersSchema: { type: 'object', properties: {} },
                    implementation: 'Standard agent action',
                });
        }
        return tools;
    }
    /**
     * Build command definitions
     *
     * @param agentName - Agent name
     * @param agentType - Agent type
     * @returns Array of command definitions
     */
    buildCommands(agentName, agentType) {
        return [
            {
                name: `fase:${agentName}`,
                description: `Execute FASE ${agentName} workflow`,
                handler: `Orchestrate ${agentName} workflow with proper sequencing`,
                argumentCompletion: agentType === 'planejador' ? ['analyze', 'validate', 'execute'] : undefined,
            },
            {
                name: `fase:${agentName}-help`,
                description: `Show help for ${agentName} operations`,
                handler: `Display available operations and examples for ${agentName}`,
            },
        ];
    }
    /**
     * Build event handler definitions
     *
     * @param agent - Parsed agent
     * @param agentType - Agent type
     * @returns Array of event handler definitions
     */
    buildEventHandlers(agent, agentType) {
        const handlers = [
            {
                event: 'session_start',
                implementation: 'Initialize FASE context for this extension',
                blocking: false,
            },
            {
                event: 'session_shutdown',
                implementation: 'Clean up FASE state, save checkpoints',
                blocking: false,
            },
        ];
        // Add execution flow-specific handlers
        if (agentType === 'executor' || agentType === 'planejador') {
            handlers.push({
                event: 'agent_start',
                implementation: 'Track agent execution start',
                blocking: false,
            });
            handlers.push({
                event: 'tool_call',
                implementation: 'Validate tool parameters before execution',
                blocking: true,
            });
            handlers.push({
                event: 'tool_result',
                implementation: 'Post-process tool results, track state',
                blocking: false,
            });
        }
        return handlers;
    }
    /**
     * Build UI component definitions
     *
     * @param agentType - Agent type
     * @returns Array of UI component definitions
     */
    buildUIComponents(agentType) {
        const components = [
            {
                name: 'status',
                type: 'status',
                description: 'Agent execution status',
                triggerOn: 'agent_start',
                implementation: 'Display agent processing status',
            },
            {
                name: 'widget',
                type: 'widget',
                description: 'Execution progress display',
                triggerOn: 'turn_end',
                implementation: 'Show progress and current state',
            },
        ];
        // Add type-specific components
        if (agentType === 'executor' || agentType === 'planejador') {
            components.push({
                name: 'progress',
                type: 'widget',
                description: 'Task progress indicator',
                triggerOn: 'tool_execution_start',
                implementation: 'Display task progress as percentage',
            });
        }
        if (agentType === 'verifier') {
            components.push({
                name: 'verification_report',
                type: 'widget',
                description: 'Verification results display',
                triggerOn: 'agent_end',
                implementation: 'Display verification status and metrics',
            });
        }
        return components;
    }
    /**
     * Infer agent type from name
     *
     * @param agentName - Agent name
     * @returns Agent type
     */
    inferAgentType(agentName) {
        if (agentName.includes('planejador'))
            return 'planner';
        if (agentName.includes('executor'))
            return 'executor';
        if (agentName.includes('verificador'))
            return 'verifier';
        if (agentName.includes('pesquisador'))
            return 'researcher';
        return 'other';
    }
}
/**
 * Create extension generator instance
 *
 * @returns Configured ExtensionGenerator instance
 */
export function createExtensionGenerator() {
    return new ExtensionGenerator();
}
/**
 * Create extension config builder instance
 *
 * @returns Configured ExtensionConfigBuilder instance
 */
export function createExtensionConfigBuilder() {
    return new ExtensionConfigBuilder();
}
//# sourceMappingURL=extension-generator.js.map
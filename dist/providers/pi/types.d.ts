/**
 * Pi Provider Types for FASE Integration
 *
 * Defines TypeScript interfaces for converting FASE agents to pi skills and extensions.
 * These types guide the skill converter and extension generator.
 *
 * @module providers/pi/types
 */
/**
 * Supported provider runtime (extended from existing list)
 * @see src/install/providers.ts
 */
export type ProviderRuntime = 'claude' | 'opencode' | 'gemini' | 'codex' | 'copilot' | 'qwen' | 'pi';
/**
 * Pi skill metadata extracted from FASE agent frontmatter
 */
export interface SkillMetadata {
    /** Skill name (lowercase, hyphenated) */
    name: string;
    /** Brief description for discovery */
    description: string;
    /** Longer description of what skill does and when to use */
    longDescription?: string;
    /** Compatibility information */
    compatibility?: string;
    /** License identifier */
    license?: string;
    /** Custom metadata mapping */
    metadata?: Record<string, unknown>;
    /** Space-separated list of pre-approved tools */
    allowedTools?: string[];
    /** Whether to hide from system prompt */
    disableModelInvocation?: boolean;
}
/**
 * FASE agent structure extracted during parsing
 */
export interface FaseAgentStructure {
    /** Agent metadata from YAML frontmatter */
    metadata: {
        name: string;
        description: string;
        tools: string[];
        color?: string;
        skills?: string[];
    };
    /** Agent role and responsibilities */
    role: string;
    /** Project context discovery instructions */
    projectContext: string;
    /** Session continuity protocol */
    sessionContext: string;
    /** Questions to ask if info is missing */
    contextProbe: string;
    /** Execution flow steps */
    executionFlow: ExecutionFlowStep[];
    /** Additional support sections (deviation_rules, checkpoints, etc.) */
    supportSections: Record<string, string>;
}
/**
 * Single step in agent execution flow
 */
export interface ExecutionFlowStep {
    /** Step name identifier */
    name: string;
    /** Step description/instructions */
    description: string;
    /** Step priority relative to others */
    priority?: 'first' | 'normal' | 'final';
    /** Dependencies on other steps */
    dependsOn?: string[];
}
/**
 * Extension configuration extracted from agent
 */
export interface ExtensionConfig {
    /** Extension name */
    name: string;
    /** Custom tools to register */
    tools: ToolDefinition[];
    /** Custom commands to register */
    commands: CommandDefinition[];
    /** Event handlers to install */
    eventHandlers: EventHandlerDefinition[];
    /** UI components to provide */
    uiComponents?: UIComponentDefinition[];
}
/**
 * Custom tool definition for pi extension
 */
export interface ToolDefinition {
    /** Tool name (snake_case) */
    name: string;
    /** Display label */
    label: string;
    /** What this tool does */
    description: string;
    /** One-liner for system prompt */
    promptSnippet: string;
    /** Guidelines for when to use tool */
    promptGuidelines: string[];
    /** Tool parameters schema (Typebox/JSON Schema) */
    parametersSchema: Record<string, unknown>;
    /** Implementation instructions */
    implementation: string;
    /** Whether to include custom rendering */
    hasCustomRendering?: boolean;
}
/**
 * Custom command definition for pi extension
 */
export interface CommandDefinition {
    /** Command name (used as /name in pi) */
    name: string;
    /** Command description */
    description: string;
    /** Handler implementation instructions */
    handler: string;
    /** Argument completion suggestions if any */
    argumentCompletion?: string[];
}
/**
 * Event handler definition for pi extension
 */
export interface EventHandlerDefinition {
    /** Event name (from pi ExtensionAPI) */
    event: 'session_start' | 'session_shutdown' | 'tool_call' | 'tool_result' | 'agent_start' | 'agent_end' | 'turn_start' | 'turn_end' | string;
    /** Handler implementation instructions */
    implementation: string;
    /** Whether handler might block execution */
    blocking?: boolean;
}
/**
 * UI component definition for pi extension
 */
export interface UIComponentDefinition {
    /** Component name */
    name: string;
    /** Component type */
    type: 'widget' | 'status' | 'notification' | 'custom';
    /** Component description */
    description: string;
    /** When to show/update this component */
    triggerOn: string;
    /** Component implementation instructions */
    implementation: string;
}
/**
 * Path replacement pattern for provider conversion
 * Maps paths from Claude format (.claude/) to pi format (.pi-fase/)
 */
export interface PathReplacement {
    /** Pattern to search for */
    from: string;
    /** Replacement string */
    to: string;
}
/**
 * Conversion context for skill/extension generation
 */
export interface ConversionContext {
    /** Current working directory */
    cwd: string;
    /** Target directory path for path replacements */
    pathPrefix: string;
    /** Original FASE agent structure */
    agentStructure: FaseAgentStructure;
    /** Skill metadata */
    skillMetadata: SkillMetadata;
    /** Extension configuration */
    extensionConfig: ExtensionConfig;
}
/**
 * Result of converting a FASE agent to pi skill + extension
 */
export interface ConversionResult {
    /** Skill metadata file content */
    skillMetadata: SkillMetadata;
    /** Skill markdown content */
    skillContent: string;
    /** Extension TypeScript content */
    extensionContent: string;
    /** Reference documentation files */
    references: Record<string, string>;
    /** Helper scripts (if any) */
    scripts: Record<string, string>;
    /** Generated file paths */
    outputPaths: {
        skillFile: string;
        extensionFile: string;
        referencesDir: string;
        scriptsDir: string;
    };
    /** Any warnings or notes */
    notes: string[];
}
/**
 * Tool mapping from Claude/FASE tools to pi tools
 */
export interface ToolMapping {
    /** Claude tool name */
    claudeTool: string;
    /** Pi equivalent tool name (if built-in) */
    piEquivalent?: string;
    /** Custom tool to create instead */
    customTool?: ToolDefinition;
    /** Notes on mapping */
    notes?: string;
}
/**
 * Provider Converter Interface
 *
 * Converts FASE agents and commands from Claude format to pi provider format.
 * Implementations are plain objects with these properties and methods.
 */
export interface ProviderConverter {
    /** Provider name identifier */
    readonly name: ProviderRuntime;
    /** Directory name for this provider (e.g., '.claude', '.pi-fase') */
    readonly dirName: string;
    /**
     * Convert a FASE agent markdown to pi skill
     *
     * @param agentContent - FASE agent markdown content
     * @param context - Conversion context
     * @returns Converted skill
     */
    convertAgent(agentContent: string, context: ConversionContext): Promise<ConversionResult>;
    /**
     * Get tool name mapping from FASE tools to pi tools
     *
     * @returns Map of FASE tool name to pi tool name or definition
     */
    getToolMapping(): ToolMapping[];
    /**
     * Get path replacement patterns for this provider
     *
     * @param context - Conversion context with pathPrefix
     * @returns Array of from/to replacement patterns
     */
    getPathReplacements(context: ConversionContext): PathReplacement[];
    /**
     * Validate that a converted skill is well-formed
     *
     * @param skillContent - Skill markdown content
     * @param extensionContent - Extension TypeScript content
     * @returns Validation result with errors/warnings
     */
    validate(skillContent: string, extensionContent: string): {
        valid: boolean;
        errors: string[];
        warnings: string[];
    };
}
/**
 * Validation result for pi skills
 */
export interface SkillValidationResult {
    /** Whether skill is valid */
    valid: boolean;
    /** Errors that prevent skill from loading */
    errors: string[];
    /** Warnings (skill might still load) */
    warnings: string[];
    /** Metrics about skill structure */
    metrics?: {
        frontmatterValid: boolean;
        hasDescription: boolean;
        sectionCount: number;
        expectedSections: string[];
        foundSections: string[];
    };
}
/**
 * Validation result for extensions
 */
export interface ExtensionValidationResult {
    /** Whether extension compiles */
    valid: boolean;
    /** TypeScript compilation errors */
    errors: string[];
    /** Warnings */
    warnings: string[];
    /** Extracted tools count */
    toolsCount: number;
    /** Extracted commands count */
    commandsCount: number;
    /** Extracted event handlers count */
    handlersCount: number;
}
/**
 * FASE agent metadata for tracking in pi
 */
export interface FaseAgentMetadata {
    /** Original agent name from FASE */
    agentName: string;
    /** Agent role/type */
    agentType: 'planner' | 'executor' | 'verifier' | 'researcher' | 'other';
    /** Conversion date */
    convertedAt: Date;
    /** Conversion version/notes */
    conversionVersion: string;
    /** Link back to original agent file */
    sourceFile: string;
    /** FASE version */
    faseVersion: string;
    /** Compatible pi versions */
    compatiblePiVersions: string[];
}
/**
 * Sanitize tool call ID to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
 *
 * The pi agent may generate tool call IDs with invalid characters (like colons)
 * that cause the Anthropic API to reject the request with:
 * "messages.X.content.Y.tool_use.id: String should match pattern '^[a-zA-Z0-9_-]+$'"
 *
 * This function replaces any invalid characters with underscores.
 *
 * @param toolCallId - The original tool call ID from pi agent
 * @returns Sanitized ID that matches the Anthropic API pattern
 *
 * @example
 * sanitizeToolCallId("call_abc:123") // returns "call_abc_123"
 * sanitizeToolCallId("tool-use-123") // returns "tool-use-123" (unchanged)
 */
export declare function sanitizeToolCallId(toolCallId: string): string;

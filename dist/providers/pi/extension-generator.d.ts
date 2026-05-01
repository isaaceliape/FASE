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
import type { FaseAgentStructure, SkillMetadata, ExtensionConfig } from './types.js';
/**
 * Main Extension Code Generator
 *
 * Orchestrates generation of complete extension TypeScript file.
 */
export declare class ExtensionGenerator {
    /**
     * Generate complete extension TypeScript file
     *
     * @param agent - Parsed FASE agent structure
     * @param skillMetadata - Skill metadata
     * @param extensionConfig - Extension configuration (tools, commands, etc.)
     * @returns Complete TypeScript extension code
     */
    generateExtension(agent: FaseAgentStructure, skillMetadata: SkillMetadata, extensionConfig: ExtensionConfig): string;
    /**
     * Generate import statements
     *
     * @returns TypeScript import statements
     */
    private generateImports;
    /**
     * Generate extension factory function signature
     *
     * @param agentName - Agent name
     * @returns Function signature
     */
    private generateFactorySignature;
    /**
     * Humanize agent name (fase_executor -> Executor, fase_planejador -> Planejador)
     *
     * @param agentName - Agent name
     * @returns Humanized name
     */
    private humanizeAgentName;
}
/**
 * Extract extension configuration from FASE agent
 *
 * Analyzes agent structure to build ExtensionConfig with tools, commands, etc.
 */
export declare class ExtensionConfigBuilder {
    /**
     * Build extension configuration from parsed agent
     *
     * @param agent - Parsed FASE agent structure
     * @param skillMetadata - Skill metadata
     * @returns Extension configuration
     */
    buildExtensionConfig(agent: FaseAgentStructure, skillMetadata: SkillMetadata): ExtensionConfig;
    /**
     * Extract tool definitions from agent
     *
     * @param agent - Parsed agent
     * @param agentName - Agent name for naming
     * @returns Array of tool definitions
     */
    private extractTools;
    /**
     * Build command definitions
     *
     * @param agentName - Agent name
     * @param agentType - Agent type
     * @returns Array of command definitions
     */
    private buildCommands;
    /**
     * Build event handler definitions
     *
     * @param agent - Parsed agent
     * @param agentType - Agent type
     * @returns Array of event handler definitions
     */
    private buildEventHandlers;
    /**
     * Build UI component definitions
     *
     * @param agentType - Agent type
     * @returns Array of UI component definitions
     */
    private buildUIComponents;
    /**
     * Infer agent type from name
     *
     * @param agentName - Agent name
     * @returns Agent type
     */
    private inferAgentType;
}
/**
 * Create extension generator instance
 *
 * @returns Configured ExtensionGenerator instance
 */
export declare function createExtensionGenerator(): ExtensionGenerator;
/**
 * Create extension config builder instance
 *
 * @returns Configured ExtensionConfigBuilder instance
 */
export declare function createExtensionConfigBuilder(): ExtensionConfigBuilder;

/**
 * Skill Converter Engine for FASE → Pi Conversion
 *
 * Parses FASE agent markdown files and converts them to pi skill format.
 * Handles:
 * - YAML frontmatter extraction and transformation
 * - Agent structure parsing (<role>, <execution_flow>, etc.)
 * - Markdown body generation for skills
 * - Tool mapping to custom extensions
 * - Path replacement for provider conventions
 *
 * @module providers/pi/skill-converter
 */
import type { ConversionContext, ConversionResult } from './types.js';
/**
 * Skill Converter
 *
 * Main class that orchestrates conversion from FASE agent to pi skill.
 */
export declare class SkillConverter {
    /**
     * Convert a FASE agent to pi skill format
     *
     * @param agentContent - Raw FASE agent markdown
     * @param context - Conversion context
     * @returns Conversion result with skill and extension
     */
    convertAgent(agentContent: string, context: ConversionContext): Promise<ConversionResult>;
    /**
     * Enhance skill description for better discovery
     *
     * @param originalDescription - Original agent description
     * @param agent - Parsed agent structure
     * @returns Enhanced description for pi skill discovery
     */
    private enhanceDescription;
    /**
     * Infer agent type from name
     *
     * @param agentName - Agent name (e.g., 'fase-planejador')
     * @returns Agent type
     */
    private inferAgentType;
    /**
     * Generate extension TypeScript stub
     *
     * Full implementation delegated to Task 2.2 (Extension Generator).
     * This is a placeholder showing structure.
     *
     * @param agent - Parsed agent structure
     * @param skillMetadata - Skill metadata
     * @returns Extension TypeScript code (stub)
     */
    private generateExtensionStub;
    /**
     * Generate reference documents
     *
     * @param agent - Parsed agent structure
     * @param skillMetadata - Skill metadata
     * @returns Map of reference document names to content
     */
    private generateReferences;
    /**
     * Generate helper scripts
     *
     * @param agent - Parsed agent structure
     * @param skillMetadata - Skill metadata
     * @returns Map of script names to content
     */
    private generateScripts;
    /**
     * Extract bash commands from text (helper)
     *
     * @param text - Text to search
     * @returns Array of bash commands
     */
    private extractBashCommands;
}
/**
 * Create skill converter instance
 *
 * @returns Configured SkillConverter instance
 */
export declare function createSkillConverter(): SkillConverter;

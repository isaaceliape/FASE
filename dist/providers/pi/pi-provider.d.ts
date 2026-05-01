/**
 * Pi Provider Implementation
 *
 * Implements ProviderConverter interface for converting FASE agents to pi skills and extensions.
 * Pi is registered as a provider allowing FASE agents to run as pi skills natively.
 *
 * @module providers/pi/pi-provider
 */
import type { ProviderConverter, PathReplacement, ToolMapping, ConversionContext } from './types.js';
/**
 * Pi Provider Converter
 *
 * Converts FASE agents to pi skills with companion TypeScript extensions.
 * Each agent becomes:
 * - A pi skill (Markdown file with SKILL.md metadata and instructions)
 * - A pi extension (TypeScript module with custom tools, commands, UI)
 */
export declare class PiProviderConverter implements ProviderConverter {
    readonly name: "pi";
    readonly dirName: string;
    /**
     * Convert a FASE agent to pi skill + extension format
     *
     * @param agentContent - FASE agent markdown content
     * @param context - Conversion context with cwd, pathPrefix
     * @returns Conversion result with skill and extension content
     */
    convertAgent(agentContent: string, context: ConversionContext): Promise<{
        skillMetadata: {
            name: string;
            description: string;
        };
        skillContent: string;
        extensionContent: string;
        references: {};
        scripts: {};
        outputPaths: {
            skillFile: string;
            extensionFile: string;
            referencesDir: string;
            scriptsDir: string;
        };
        notes: string[];
    }>;
    /**
     * Get tool name mapping from FASE/Claude to pi
     *
     * FASE agents use: Read, Write, Edit, Bash, Grep, Glob, WebFetch
     * Pi provides built-in: read, write, edit, bash (same)
     *
     * For FASE-specific tools, we create custom pi extension tools:
     * - plan_validate → fase_validate_plan
     * - dependency_analyzer → fase_analyze_dependencies
     * - execution_tracker → fase_execute_task
     * - etc.
     *
     * @returns Array of tool mappings
     */
    getToolMapping(): ToolMapping[];
    /**
     * Get path replacement patterns for pi provider
     *
     * Maps from Claude project conventions to pi project conventions.
     * Primary change: ~/.claude/... → .pi-fase/...
     *
     * @param context - Conversion context with pathPrefix
     * @returns Array of path replacement patterns
     */
    getPathReplacements(context: ConversionContext): PathReplacement[];
    /**
     * Validate a converted skill
     *
     * Checks that:
     * 1. Skill markdown has required frontmatter (name, description)
     * 2. Extension TypeScript compiles (basic syntax check)
     * 3. No naming conflicts in tool/command names
     *
     * @param skillContent - Skill markdown content
     * @param extensionContent - Extension TypeScript content
     * @returns Validation result
     */
    validate(skillContent: string, extensionContent: string): {
        valid: boolean;
        errors: string[];
        warnings: string[];
    };
}
/**
 * Create pi provider instance
 *
 * @returns Configured PiProviderConverter instance
 */
export declare function createPiProvider(): ProviderConverter;
/**
 * Register pi provider
 *
 * Called during FASE initialization to register pi as a valid provider.
 */
export declare function registerPiProvider(): void;

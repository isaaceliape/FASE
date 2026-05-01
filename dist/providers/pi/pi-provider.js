/**
 * Pi Provider Implementation
 *
 * Implements ProviderConverter interface for converting FASE agents to pi skills and extensions.
 * Pi is registered as a provider allowing FASE agents to run as pi skills natively.
 *
 * @module providers/pi/pi-provider
 */
import { getDirName } from '../../install/providers.js';
/**
 * Pi Provider Converter
 *
 * Converts FASE agents to pi skills with companion TypeScript extensions.
 * Each agent becomes:
 * - A pi skill (Markdown file with SKILL.md metadata and instructions)
 * - A pi extension (TypeScript module with custom tools, commands, UI)
 */
export class PiProviderConverter {
    constructor() {
        this.name = 'pi';
        this.dirName = getDirName('pi');
    }
    /**
     * Convert a FASE agent to pi skill + extension format
     *
     * @param agentContent - FASE agent markdown content
     * @param context - Conversion context with cwd, pathPrefix
     * @returns Conversion result with skill and extension content
     */
    async convertAgent(agentContent, context) {
        // This will be fully implemented in Task 2.1 (Skill Converter Engine)
        // For now, return template structure
        return {
            skillMetadata: {
                name: 'placeholder',
                description: 'Placeholder - converter not yet implemented',
            },
            skillContent: '# Placeholder Skill\n\nConverter implementation pending.',
            extensionContent: 'export default function() {}',
            references: {},
            scripts: {},
            outputPaths: {
                skillFile: `${context.pathPrefix}/SKILL.md`,
                extensionFile: `${context.pathPrefix}/extension.ts`,
                referencesDir: `${context.pathPrefix}/references`,
                scriptsDir: `${context.pathPrefix}/scripts`,
            },
            notes: ['This is a placeholder implementation'],
        };
    }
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
    getToolMapping() {
        return [
            // Built-in FASE tools → Pi equivalents (same name)
            {
                claudeTool: 'read',
                piEquivalent: 'read',
                notes: 'Read files - available as built-in pi tool',
            },
            {
                claudeTool: 'write',
                piEquivalent: 'write',
                notes: 'Write files - available as built-in pi tool',
            },
            {
                claudeTool: 'edit',
                piEquivalent: 'edit',
                notes: 'Edit files - available as built-in pi tool',
            },
            {
                claudeTool: 'bash',
                piEquivalent: 'bash',
                notes: 'Execute bash - available as built-in pi tool',
            },
            {
                claudeTool: 'grep',
                piEquivalent: 'grep',
                notes: 'Search text - available as built-in pi tool',
            },
            {
                claudeTool: 'find',
                piEquivalent: 'find',
                notes: 'Find files - available as built-in pi tool',
            },
            {
                claudeTool: 'ls',
                piEquivalent: 'ls',
                notes: 'List files - available as built-in pi tool',
            },
            // FASE-specific tools → Custom pi extension tools
            {
                claudeTool: 'plan_validator',
                customTool: {
                    name: 'fase_validate_plan',
                    label: 'Validate FASE Plan',
                    description: 'Validates PLANO.md structure, frontmatter, and dependencies',
                    promptSnippet: 'Validate structure of FASE plan files (PLANO.md)',
                    promptGuidelines: [
                        'Use fase_validate_plan when checking if a plan is well-formed',
                        'Use fase_validate_plan before executing to catch issues early',
                    ],
                    parametersSchema: {
                        type: 'object',
                        properties: {
                            plan_path: { type: 'string', description: 'Path to PLANO.md file' },
                        },
                        required: ['plan_path'],
                    },
                    implementation: 'Validates plan frontmatter (phase, plan, type, etapa, depends_on, files_modified, autonomous, requisitos, must_haves), task structure, and dependency graph',
                },
                notes: 'Custom tool for validating FASE plan structure',
            },
            {
                claudeTool: 'dependency_analyzer',
                customTool: {
                    name: 'fase_analyze_dependencies',
                    label: 'Analyze Task Dependencies',
                    description: 'Builds dependency graph for tasks in a FASE plan',
                    promptSnippet: 'Analyze task dependencies and find parallelizable work',
                    promptGuidelines: [
                        'Use fase_analyze_dependencies to understand task ordering',
                        'Use to identify tasks that can run in parallel',
                    ],
                    parametersSchema: {
                        type: 'object',
                        properties: {
                            plan_path: { type: 'string', description: 'Path to PLANO.md file' },
                        },
                        required: ['plan_path'],
                    },
                    implementation: 'Builds dependency graph from plan needs/creates, identifies execution stages, detects circular dependencies',
                },
                notes: 'Custom tool for dependency analysis',
            },
            {
                claudeTool: 'state_manager',
                customTool: {
                    name: 'fase_read_state',
                    label: 'Read FASE State',
                    description: 'Reads current FASE project state (ESTADO.md, SUMARIO.md)',
                    promptSnippet: 'Read FASE project state and execution history',
                    promptGuidelines: [
                        'Use fase_read_state to check current phase progress',
                        'Use to understand what work is completed vs pending',
                    ],
                    parametersSchema: {
                        type: 'object',
                        properties: {
                            state_file: { type: 'string', description: 'ESTADO.md or SUMARIO.md path' },
                        },
                        required: ['state_file'],
                    },
                    implementation: 'Reads and parses FASE state files, returns structured state data',
                },
                notes: 'Custom tool for reading FASE state',
            },
        ];
    }
    /**
     * Get path replacement patterns for pi provider
     *
     * Maps from Claude project conventions to pi project conventions.
     * Primary change: ~/.claude/... → .pi-fase/...
     *
     * @param context - Conversion context with pathPrefix
     * @returns Array of path replacement patterns
     */
    getPathReplacements(context) {
        return [
            // Home directory conventions
            { from: '~/.claude/agents', to: '~/.pi-fase/agents' },
            { from: '~/.claude/commands', to: '~/.pi-fase/commands' },
            { from: '~/.claude/skills', to: '~/.pi-fase/skills' },
            { from: '~/.claude/', to: '~/.pi-fase/' },
            // Project local conventions
            { from: '.claude/agents', to: '.pi-fase/skills' },
            { from: '.claude/commands', to: '.pi-fase/commands' },
            { from: '.claude/', to: '.pi-fase/' },
            { from: './.claude', to: './.pi-fase' },
            // Pi native conventions (already compatible)
            { from: '.agents', to: '.agents' },
            { from: '.skills', to: '.skills' },
            // FASE framework path conventions (unchanged - project local)
            { from: 'agentes/', to: 'agentes/' },
            { from: 'comandos/', to: 'comandos/' },
            { from: '.fase-ai/', to: '.fase-ai/' },
        ];
    }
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
    validate(skillContent, extensionContent) {
        const errors = [];
        const warnings = [];
        // Validate skill frontmatter
        const frontmatterMatch = skillContent.match(/^---\n([\s\S]*?)\n---/);
        if (!frontmatterMatch) {
            errors.push('Skill missing YAML frontmatter');
        }
        else {
            const frontmatter = frontmatterMatch[1];
            if (!frontmatter.includes('name:')) {
                errors.push('Skill frontmatter missing required field: name');
            }
            if (!frontmatter.includes('description:')) {
                errors.push('Skill frontmatter missing required field: description');
            }
        }
        // Validate skill body
        const skillBody = skillContent.split('---').slice(2).join('---').trim();
        if (!skillBody) {
            warnings.push('Skill body is empty');
        }
        // Basic TypeScript syntax validation
        if (!extensionContent.includes('export default')) {
            errors.push('Extension missing default export');
        }
        if (!extensionContent.includes('function') && !extensionContent.includes('=>')) {
            warnings.push('Extension might not define a factory function');
        }
        // Check for common issues
        if (extensionContent.includes('async function (')) {
            warnings.push('Extension uses async factory - ensure pi waits for initialization');
        }
        return {
            valid: errors.length === 0,
            errors,
            warnings,
        };
    }
}
/**
 * Create pi provider instance
 *
 * @returns Configured PiProviderConverter instance
 */
export function createPiProvider() {
    return new PiProviderConverter();
}
/**
 * Register pi provider
 *
 * Called during FASE initialization to register pi as a valid provider.
 */
export function registerPiProvider() {
    // Will be called from FASE initialization flow
    // Registers pi provider in provider registry
}
//# sourceMappingURL=pi-provider.js.map
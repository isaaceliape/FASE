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
/**
 * FASE Agent Markdown Parser
 *
 * Extracts structured data from FASE agent markdown files.
 */
class FaseAgentParser {
    /**
     * Parse FASE agent markdown into structured format
     *
     * @param agentContent - Raw markdown content from agent file
     * @returns Parsed agent structure
     */
    static parseAgent(agentContent) {
        // Extract frontmatter
        const frontmatterMatch = agentContent.match(/^---\n([\s\S]*?)\n---/);
        if (!frontmatterMatch) {
            throw new Error('Agent missing YAML frontmatter');
        }
        const frontmatter = this.parseFrontmatter(frontmatterMatch[1]);
        // Extract sections
        const bodyStart = frontmatterMatch[0].length;
        const bodyContent = agentContent.substring(bodyStart).trim();
        const role = this.extractSection(bodyContent, 'role');
        const projectContext = this.extractSection(bodyContent, 'project_context');
        const sessionContext = this.extractSection(bodyContent, 'session_context');
        const contextProbe = this.extractSection(bodyContent, 'context_probe');
        const executionFlowText = this.extractSection(bodyContent, 'execution_flow');
        const executionFlow = this.parseExecutionFlow(executionFlowText);
        // Extract other support sections
        const supportSections = this.extractSupportSections(bodyContent);
        return {
            metadata: frontmatter,
            role,
            projectContext,
            sessionContext,
            contextProbe,
            executionFlow,
            supportSections,
        };
    }
    /**
     * Parse YAML frontmatter into metadata object
     *
     * @param frontmatterText - YAML content between --- markers
     * @returns Parsed metadata
     */
    static parseFrontmatter(frontmatterText) {
        const metadata = {};
        const lines = frontmatterText.split('\n').filter((line) => line.trim());
        for (const line of lines) {
            if (!line.includes(':'))
                continue;
            const [key, ...valueParts] = line.split(':');
            const trimmedKey = key.trim();
            const value = valueParts.join(':').trim();
            // Parse different value types
            if (value === 'true')
                metadata[trimmedKey] = true;
            else if (value === 'false')
                metadata[trimmedKey] = false;
            else if (value.startsWith('[') && value.endsWith(']')) {
                // Array: [item1, item2]
                metadata[trimmedKey] = value
                    .slice(1, -1)
                    .split(',')
                    .map((item) => item.trim());
            }
            else {
                metadata[trimmedKey] = value;
            }
        }
        return metadata;
    }
    /**
     * Extract a section from agent content by XML tag name
     * @returns Section content without tags
     */
    static extractSection(content, tagName) {
        const openTag = `<${tagName}>`;
        const closeTag = `</${tagName}>`;
        const startIdx = content.indexOf(openTag);
        const endIdx = content.indexOf(closeTag);
        if (startIdx === -1 || endIdx === -1) {
            return '';
        }
        return content.substring(startIdx + openTag.length, endIdx).trim();
    }
    /**
     * Parse <execution_flow> section into individual steps
     *
     * @param flowText - Execution flow content
     * @returns Array of execution steps
     */
    static parseExecutionFlow(flowText) {
        const steps = [];
        // Match all <step> tags
        const stepRegex = /<step\s+name="([^"]+)"(?:\s+priority="([^"]+)")?>[\s\S]*?<\/step>/g;
        let match;
        while ((match = stepRegex.exec(flowText)) !== null) {
            const stepTag = match[0];
            const name = match[1];
            const priority = match[2];
            // Extract step content (between opening and closing tags)
            const contentStart = stepTag.indexOf('>') + 1;
            const contentEnd = stepTag.lastIndexOf('</step>');
            const description = stepTag.substring(contentStart, contentEnd).trim();
            // Extract dependencies if present
            const depsMatch = description.match(/depends[_\s]on:\s*\[(.*?)\]/i);
            const dependsOn = depsMatch
                ? depsMatch[1]
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean)
                : undefined;
            steps.push({
                name,
                description,
                priority: priority || 'normal',
                dependsOn,
            });
        }
        return steps;
    }
    /**
     * Extract support sections (deviation_rules, checkpoints, etc.)
     *
     * @param content - Full content to search
     * @returns Map of section names to content
     */
    static extractSupportSections(content) {
        const sections = {};
        // List of known support sections to extract
        const sectionNames = [
            'deviation_rules',
            'checkpoints',
            'tdd_integration',
            'gap_closure_mode',
            'revision_mode',
            'success_criteria',
            'discovery_levels',
            'task_breakdown',
            'dependency_graph',
            'scope_estimation',
            'plan_format',
            'philosophy',
            'goal_backward',
            'verification',
            'error_handling',
            'authentication_gates',
        ];
        for (const sectionName of sectionNames) {
            const pattern = `<${sectionName}>([\\s\\S]*?)</${sectionName}>`;
            const regex = new RegExp(pattern);
            const match = content.match(regex);
            if (match) {
                sections[sectionName] = match[1].trim();
            }
        }
        return sections;
    }
}
/**
 * Skill Markdown Generator
 *
 * Generates pi skill markdown from parsed FASE agent structure.
 */
class SkillMarkdownGenerator {
    /**
     * Generate pi skill markdown from FASE agent
     *
     * @param agent - Parsed FASE agent structure
     * @param skillMetadata - Skill metadata (frontmatter)
     * @returns Skill markdown content
     */
    static generateSkill(agent, skillMetadata) {
        const sections = [];
        // 1. Title and basic description
        const skillTitle = skillMetadata.name
            .split('-')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
        sections.push(`# ${skillTitle}`);
        sections.push('');
        sections.push(skillMetadata.description);
        sections.push('');
        // 2. When to Use section (from role)
        sections.push('## When to Use');
        sections.push('');
        sections.push('Use this skill when:');
        sections.push('- ' + this.extractBulletPoints(agent.role)[0] || 'Planning a development phase');
        // Add more context from role if available
        const roleBullets = this.extractBulletPoints(agent.role);
        for (const bullet of roleBullets.slice(1, 3)) {
            sections.push('- ' + bullet);
        }
        sections.push('');
        // 3. Setup section (from projectContext)
        sections.push('## Setup');
        sections.push('');
        sections.push('Before using this skill, ensure:');
        sections.push('');
        // Extract bash commands from project context
        const setupCommands = this.extractBashCommands(agent.projectContext);
        for (const cmd of setupCommands.slice(0, 2)) {
            sections.push('```bash');
            sections.push(cmd);
            sections.push('```');
            sections.push('');
        }
        // 4. Steps section (from executionFlow)
        sections.push('## Steps');
        sections.push('');
        for (let i = 0; i < agent.executionFlow.length; i++) {
            const step = agent.executionFlow[i];
            const stepNum = i + 1;
            sections.push(`### Step ${stepNum}: ${this.humanizeStepName(step.name)}`);
            sections.push('');
            sections.push(step.description);
            sections.push('');
        }
        // 5. Examples section (synthesized from support sections)
        sections.push('## Examples');
        sections.push('');
        if (agent.supportSections['philosophy']) {
            sections.push('### Example: Following Workflow');
            sections.push('');
            sections.push('This skill implements the following workflow pattern to ensure consistent results:');
            sections.push('');
            sections.push(agent.supportSections['philosophy']
                .split('\n')
                .filter((line) => line.includes('Planejamento') || line.includes('Execução'))
                .slice(0, 3)
                .join('\n'));
            sections.push('');
        }
        // 6. Troubleshooting section
        sections.push('## Troubleshooting');
        sections.push('');
        const commonIssues = this.extractCommonIssues(agent);
        for (const issue of commonIssues.slice(0, 3)) {
            sections.push(`**${issue.title}**`);
            sections.push(`${issue.solution}`);
            sections.push('');
        }
        // 7. Verification section
        sections.push('## Verification');
        sections.push('');
        sections.push('After using this skill, verify completion by checking for expected artifacts and validating output.');
        sections.push('');
        return sections.join('\n');
    }
    /**
     * Extract bullet points from text
     *
     * @param text - Text to search
     * @returns Array of bullet point texts
     */
    static extractBulletPoints(text) {
        return text
            .split('\n')
            .filter((line) => line.match(/^\s*[-*]\s+/))
            .map((line) => line.replace(/^\s*[-*]\s+/, ''))
            .filter(Boolean);
    }
    /**
     * Extract bash commands from text
     *
     * @param text - Text to search
     * @returns Array of bash commands
     */
    static extractBashCommands(text) {
        const commands = [];
        const codeBlockRegex = /```bash\n([\s\S]*?)```/g;
        let match;
        while ((match = codeBlockRegex.exec(text)) !== null) {
            commands.push(match[1].trim());
        }
        return commands;
    }
    /**
     * Convert kebab-case step names to human-readable format
     *
     * @param stepName - Step name (e.g., 'load_project_state')
     * @returns Human-readable name
     */
    static humanizeStepName(stepName) {
        return stepName
            .split('_')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }
    /**
     * Extract common issues and solutions from support sections
     *
     * @param agent - Parsed agent structure
     * @returns Array of {title, solution} pairs
     */
    static extractCommonIssues(agent) {
        const issues = [];
        // Extract from troubleshooting if present
        if (agent.supportSections['verification']) {
            issues.push({
                title: 'Validation Failures',
                solution: 'Review the generated artifacts and ensure all requirements are met.',
            });
        }
        issues.push({
            title: 'Missing Context',
            solution: 'Ensure all project context files (CLAUDE.md, ROTEIRO.md, ESTADO.md) are present and readable.',
        });
        issues.push({
            title: 'Dependency Issues',
            solution: 'Verify that prerequisite steps have completed successfully before proceeding.',
        });
        return issues;
    }
}
/**
 * Skill Converter
 *
 * Main class that orchestrates conversion from FASE agent to pi skill.
 */
export class SkillConverter {
    /**
     * Convert a FASE agent to pi skill format
     *
     * @param agentContent - Raw FASE agent markdown
     * @param context - Conversion context
     * @returns Conversion result with skill and extension
     */
    async convertAgent(agentContent, context) {
        // Parse FASE agent
        const agent = FaseAgentParser.parseAgent(agentContent);
        // Generate skill metadata from agent metadata
        const skillMetadata = {
            name: agent.metadata.name,
            description: this.enhanceDescription(agent.metadata.description, agent),
            compatibility: 'Node.js 18+, FASE 4.0+, pi coding agent',
            license: 'MIT',
            metadata: {
                agent_type: this.inferAgentType(agent.metadata.name),
                original_agent: agent.metadata.name,
                tools: agent.metadata.tools,
                workflow_skill: agent.metadata.skills?.[0] || undefined,
            },
        };
        // Generate skill markdown
        const skillContent = SkillMarkdownGenerator.generateSkill(agent, skillMetadata);
        // Generate extension stub (full implementation in Task 2.2)
        const extensionContent = this.generateExtensionStub(agent, skillMetadata);
        // Generate reference documents
        const references = this.generateReferences(agent, skillMetadata);
        // Generate helper scripts
        const scripts = this.generateScripts(agent, skillMetadata);
        return {
            skillMetadata,
            skillContent,
            extensionContent,
            references,
            scripts,
            outputPaths: {
                skillFile: `${context.pathPrefix}/SKILL.md`,
                extensionFile: `${context.pathPrefix}/extension.ts`,
                referencesDir: `${context.pathPrefix}/references`,
                scriptsDir: `${context.pathPrefix}/scripts`,
            },
            notes: ['Converted from FASE agent ' + agent.metadata.name],
        };
    }
    /**
     * Enhance skill description for better discovery
     *
     * @param originalDescription - Original agent description
     * @param agent - Parsed agent structure
     * @returns Enhanced description for pi skill discovery
     */
    enhanceDescription(originalDescription, agent) {
        // If description is in Portuguese, provide English version
        if (originalDescription.includes('Cria') || originalDescription.includes('Executa')) {
            // Build English description from role
            const agentType = this.inferAgentType(agent.metadata.name);
            switch (agentType) {
                case 'planner':
                    return 'Creates executable phase plans with task division, dependency analysis, and backward verification. Use when planning development phases with /fase:plan command.';
                case 'executor':
                    return 'Executes FASE plans atomically with atomic commits, deviation handling, and checkpoint protocols. Use when implementing planned work.';
                case 'verifier':
                    return 'Validates implementation completeness and code quality standards. Use when verifying that work meets requirements.';
                case 'researcher':
                    return 'Researches and analyzes project structure, dependencies, and architecture patterns. Use when understanding codebase organization.';
                default:
                    return originalDescription;
            }
        }
        return originalDescription;
    }
    /**
     * Infer agent type from name
     *
     * @param agentName - Agent name (e.g., 'fase-planejador')
     * @returns Agent type
     */
    inferAgentType(agentName) {
        if (agentName.includes('planejador') || agentName.includes('planner'))
            return 'planner';
        if (agentName.includes('executor') || agentName.includes('executa'))
            return 'executor';
        if (agentName.includes('verificador') || agentName.includes('verifier'))
            return 'verifier';
        if (agentName.includes('pesquisador') || agentName.includes('researcher'))
            return 'researcher';
        return 'other';
    }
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
    generateExtensionStub(agent, skillMetadata) {
        const agentName = agent.metadata.name.split('-').pop();
        const toolPrefix = 'fase_' + agentName;
        return `/**
 * Extension for ${skillMetadata.name} Skill
 *
 * Provides custom tools, commands, and event handlers for ${skillMetadata.name}.
 * Generated from FASE agent: ${agent.metadata.name}
 *
 * Full implementation in Task 2.2 (Extension Generator)
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "typebox";

export default function ${agentName}Extension(pi: ExtensionAPI) {
  // TODO: Implement custom tools (Task 2.2)
  // - ${toolPrefix}_validate
  // - ${toolPrefix}_execute
  // - ${toolPrefix}_verify

  // TODO: Implement custom commands (Task 2.2)
  // - /fase:${agentName}
  // - /fase:${agentName}-help

  // TODO: Implement event handlers (Task 2.2)
  // - session_start: Initialize context
  // - tool_call: Pre-validate
  // - tool_result: Post-process

  // TODO: Implement UI components (Task 2.2)
  // - Status widget
  // - Progress indicator
  // - Result display

  pi.on("session_start", async (event, ctx) => {
    ctx.ui.notify("${skillMetadata.name} extension loaded", "info");
  });
}
`;
    }
    /**
     * Generate reference documents
     *
     * @param agent - Parsed agent structure
     * @param skillMetadata - Skill metadata
     * @returns Map of reference document names to content
     */
    generateReferences(agent, skillMetadata) {
        const refs = {};
        // Extract key support sections as reference docs
        const supportSections = [
            'philosophy',
            'discovery_levels',
            'task_breakdown',
            'dependency_graph',
        ];
        for (const sectionName of supportSections) {
            if (agent.supportSections[sectionName]) {
                const fileName = sectionName.replace(/_/g, '-').toUpperCase() + '.md';
                refs[fileName] =
                    `# ${sectionName.replace(/_/g, ' ').toUpperCase()}\n\n${agent.supportSections[sectionName]}`;
            }
        }
        return refs;
    }
    /**
     * Generate helper scripts
     *
     * @param agent - Parsed agent structure
     * @param skillMetadata - Skill metadata
     * @returns Map of script names to content
     */
    generateScripts(agent, skillMetadata) {
        const scripts = {};
        // Extract bash commands from project context as helper scripts
        const setupCommands = this.extractBashCommands(agent.projectContext);
        if (setupCommands.length > 0) {
            scripts['setup.sh'] =
                `#!/bin/bash\n# Setup script for ${skillMetadata.name}\n\n${setupCommands[0]}\n`;
        }
        return scripts;
    }
    /**
     * Extract bash commands from text (helper)
     *
     * @param text - Text to search
     * @returns Array of bash commands
     */
    extractBashCommands(text) {
        return SkillMarkdownGenerator['extractBashCommands'](text);
    }
}
/**
 * Create skill converter instance
 *
 * @returns Configured SkillConverter instance
 */
export function createSkillConverter() {
    return new SkillConverter();
}
//# sourceMappingURL=skill-converter.js.map
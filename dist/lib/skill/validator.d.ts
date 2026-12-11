/**
 * Skill Validator for FASE
 *
 * Validates FASE agent markdown files and Pi SKILL.md files for:
 * - YAML frontmatter structure and required fields
 * - Required markdown sections
 * - Content quality (description length, name format, etc.)
 * - Cross-references (related skills exist, dependencies resolve)
 * - Size limits
 *
 * @module lib/skill/validator
 */
export declare const MAX_NAME_LENGTH = 64;
export declare const MAX_DESCRIPTION_LENGTH = 1024;
export declare const MAX_SKILL_CONTENT_CHARS = 100000;
export declare const MIN_SKILL_CONTENT_CHARS = 200;
export declare const REQUIRED_SECTIONS: string[];
export declare const RECOMMENDED_SECTIONS: string[];
export interface ValidationResult {
    valid: boolean;
    errors: string[];
    warnings: string[];
    metrics: SkillMetrics;
}
export interface SkillMetrics {
    name: string;
    description: string;
    totalChars: number;
    lineCount: number;
    sectionCount: number;
    sections: string[];
    hasFrontmatter: boolean;
    frontmatterValid: boolean;
    hasRequiredSections: boolean;
    recommendedSectionsFound: string[];
    recommendedSectionsMissing: string[];
}
export interface FrontmatterSchema {
    name: string;
    description: string;
    version?: string;
    author?: string;
    license?: string;
    compatibility?: string;
    allowedTools?: string[];
    disableModelInvocation?: boolean;
    metadata?: Record<string, unknown>;
    [key: string]: unknown;
}
export declare class SkillValidationError extends Error {
    readonly field?: string | undefined;
    constructor(message: string, field?: string | undefined);
}
/**
 * Parse YAML frontmatter from skill/agent content
 */
export declare function parseFrontmatter(content: string): {
    frontmatter: FrontmatterSchema | null;
    body: string;
    frontmatterRaw: string;
};
/**
 * Extract markdown section headings from body
 */
export declare function extractSections(body: string): string[];
/**
 * Validate frontmatter schema
 */
export declare function validateFrontmatter(frontmatter: FrontmatterSchema | null): {
    valid: boolean;
    errors: string[];
    warnings: string[];
};
/**
 * Validate skill body structure
 */
export declare function validateBody(body: string, frontmatter: FrontmatterSchema | null): {
    valid: boolean;
    errors: string[];
    warnings: string[];
    sections: string[];
};
/**
 * Validate skill content size
 */
export declare function validateSize(content: string): {
    valid: boolean;
    errors: string[];
    warnings: string[];
};
/**
 * Full validation of a skill file
 */
export declare function validateSkill(filePath: string): ValidationResult;
/**
 * Validate FASE agent-specific structure
 */
export declare function validateFaseAgent(content: string): {
    errors: string[];
    warnings: string[];
};
/**
 * Validate a directory of skills
 */
export declare function validateSkillDirectory(dirPath: string, recursive?: boolean): {
    path: string;
    result: ValidationResult;
}[];
/**
 * Format validation result as human-readable report
 */
export declare function formatValidationResult(result: ValidationResult, filePath: string): string;

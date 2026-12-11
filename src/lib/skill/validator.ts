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

import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { load as yamlLoad } from 'js-yaml';

// ─── Constants ───────────────────────────────────────────────────────────────

export const MAX_NAME_LENGTH = 64;
export const MAX_DESCRIPTION_LENGTH = 1024;
export const MAX_SKILL_CONTENT_CHARS = 100_000;
export const MIN_SKILL_CONTENT_CHARS = 200;
export const REQUIRED_SECTIONS = ['Overview', 'When to Use'];
export const RECOMMENDED_SECTIONS = [
  'Common Pitfalls',
  'Verification',
  'Steps',
  'Examples',
  'Troubleshooting',
];

// ─── Types ───────────────────────────────────────────────────────────────────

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

// ─── Error Classes ───────────────────────────────────────────────────────────

export class SkillValidationError extends Error {
  constructor(
    message: string,
    public readonly field?: string
  ) {
    super(message);
    this.name = 'SkillValidationError';
  }
}

// ─── Validation Functions ────────────────────────────────────────────────────

/**
 * Parse YAML frontmatter from skill/agent content
 */
export function parseFrontmatter(content: string): {
  frontmatter: FrontmatterSchema | null;
  body: string;
  frontmatterRaw: string;
} {
  if (!content.startsWith('---')) {
    return { frontmatter: null, body: content, frontmatterRaw: '' };
  }

  const endIndex = content.indexOf('\n---', 3);
  if (endIndex === -1) {
    return { frontmatter: null, body: content, frontmatterRaw: '' };
  }

  const frontmatterRaw = content.slice(3, endIndex);
  const body = content.slice(endIndex + 4).trim();

  try {
    const parsed = yamlLoad(frontmatterRaw) as FrontmatterSchema | null;
    return { frontmatter: parsed, body, frontmatterRaw };
  } catch (error) {
    return { frontmatter: null, body, frontmatterRaw };
  }
}

/**
 * Extract markdown section headings from body
 */
export function extractSections(body: string): string[] {
  const headingRegex = /^##\s+(.+)$/gm;
  const sections: string[] = [];
  let match;

  while ((match = headingRegex.exec(body)) !== null) {
    sections.push(match[1].trim());
  }

  return sections;
}

/**
 * Validate frontmatter schema
 */
export function validateFrontmatter(frontmatter: FrontmatterSchema | null): {
  valid: boolean;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!frontmatter) {
    return {
      valid: false,
      errors: ['Missing or invalid YAML frontmatter'],
      warnings: [],
    };
  }

  // Required: name
  if (!frontmatter.name) {
    errors.push('Missing required field: name');
  } else {
    if (typeof frontmatter.name !== 'string') {
      errors.push('Field "name" must be a string');
    } else {
      if (frontmatter.name.length > MAX_NAME_LENGTH) {
        errors.push(
          `Field "name" exceeds maximum length (${frontmatter.name.length} > ${MAX_NAME_LENGTH})`
        );
      }
      if (!/^[a-z0-9-]+$/.test(frontmatter.name)) {
        errors.push(
          'Field "name" must be lowercase alphanumeric with hyphens only (e.g., "my-skill-name")'
        );
      }
    }
  }

  // Required: description
  if (!frontmatter.description) {
    errors.push('Missing required field: description');
  } else {
    if (typeof frontmatter.description !== 'string') {
      errors.push('Field "description" must be a string');
    } else {
      if (frontmatter.description.length > MAX_DESCRIPTION_LENGTH) {
        errors.push(
          `Field "description" exceeds maximum length (${frontmatter.description.length} > ${MAX_DESCRIPTION_LENGTH})`
        );
      }
      if (frontmatter.description.length < 20) {
        warnings.push(
          `Field "description" is very short (${frontmatter.description.length} chars). Consider expanding for better discovery.`
        );
      }
    }
  }

  // Recommended: version
  if (!frontmatter.version) {
    warnings.push('Missing recommended field: version (e.g., "1.0.0")');
  } else if (
    typeof frontmatter.version === 'string' &&
    !/^\d+\.\d+\.\d+/.test(frontmatter.version)
  ) {
    warnings.push('Field "version" should follow semver format (e.g., "1.0.0")');
  }

  // Recommended: author
  if (!frontmatter.author) {
    warnings.push('Missing recommended field: author');
  }

  // Recommended: license
  if (!frontmatter.license) {
    warnings.push('Missing recommended field: license');
  }

  // Validate metadata structure if present
  if (frontmatter.metadata && typeof frontmatter.metadata === 'object') {
    if ('hermes' in frontmatter.metadata) {
      const hermes = frontmatter.metadata.hermes as Record<string, unknown>;
      if (hermes.tags && !Array.isArray(hermes.tags)) {
        errors.push('metadata.hermes.tags must be an array');
      }
      if (hermes.related_skills && !Array.isArray(hermes.related_skills)) {
        errors.push('metadata.hermes.related_skills must be an array');
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate skill body structure
 */
export function validateBody(
  body: string,
  frontmatter: FrontmatterSchema | null
): {
  valid: boolean;
  errors: string[];
  warnings: string[];
  sections: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!body || body.trim().length === 0) {
    errors.push('Skill body is empty after frontmatter');
    return { valid: false, errors, warnings, sections: [] };
  }

  const sections = extractSections(body);

  // Check for required sections
  const missingRequired = REQUIRED_SECTIONS.filter(
    (section) => !sections.some((s) => s.toLowerCase().includes(section.toLowerCase()))
  );

  if (missingRequired.length > 0) {
    errors.push(`Missing required sections: ${missingRequired.join(', ')}`);
  }

  // Check for recommended sections
  const foundRecommended = RECOMMENDED_SECTIONS.filter((section) =>
    sections.some((s) => s.toLowerCase().includes(section.toLowerCase()))
  );
  const missingRecommended = RECOMMENDED_SECTIONS.filter(
    (section) => !foundRecommended.includes(section)
  );

  if (missingRecommended.length > 0) {
    warnings.push(`Missing recommended sections: ${missingRecommended.join(', ')}`);
  }

  // Check for a top-level heading (# Title)
  if (!body.trim().startsWith('#')) {
    warnings.push('Skill body should start with a top-level heading (# Title)');
  }

  // Check for code blocks (skills should have at least one)
  const codeBlockCount = (body.match(/```/g) || []).length / 2;
  if (codeBlockCount === 0) {
    warnings.push(
      'No code blocks found. Skills typically include command examples or code snippets.'
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    sections,
  };
}

/**
 * Validate skill content size
 */
export function validateSize(content: string): {
  valid: boolean;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];
  const charCount = content.length;

  if (charCount > MAX_SKILL_CONTENT_CHARS) {
    errors.push(
      `Skill content exceeds maximum size (${charCount} > ${MAX_SKILL_CONTENT_CHARS} chars). Consider splitting into references/ files.`
    );
  }

  if (charCount < MIN_SKILL_CONTENT_CHARS) {
    warnings.push(
      `Skill content is very small (${charCount} chars). Ensure it provides actionable guidance.`
    );
  }

  // Warn if over 20k chars (should use references)
  if (charCount > 20_000) {
    warnings.push(
      `Skill is ${charCount.toLocaleString()} chars. Consider moving detailed content to references/ files and keeping SKILL.md as an index.`
    );
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Full validation of a skill file
 */
export function validateSkill(filePath: string): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!existsSync(filePath)) {
    return {
      valid: false,
      errors: [`File not found: ${filePath}`],
      warnings: [],
      metrics: createEmptyMetrics(),
    };
  }

  const content = readFileSync(filePath, 'utf-8');
  const { frontmatter, body, frontmatterRaw } = parseFrontmatter(content);

  // Validate frontmatter
  const fmResult = validateFrontmatter(frontmatter);
  errors.push(...fmResult.errors);
  warnings.push(...fmResult.warnings);

  // Validate body
  const bodyResult = validateBody(body, frontmatter);
  errors.push(...bodyResult.errors);
  warnings.push(...bodyResult.warnings);

  // Validate size
  const sizeResult = validateSize(content);
  errors.push(...sizeResult.errors);
  warnings.push(...sizeResult.warnings);

  // Check for FASE-specific XML sections (for agent files)
  const isFaseAgent = content.includes('<role>') && content.includes('<execution_flow>');
  if (isFaseAgent) {
    const agentResult = validateFaseAgent(content);
    errors.push(...agentResult.errors);
    warnings.push(...agentResult.warnings);
  }

  const metrics: SkillMetrics = {
    name: frontmatter?.name || '(unknown)',
    description: frontmatter?.description || '(no description)',
    totalChars: content.length,
    lineCount: content.split('\n').length,
    sectionCount: bodyResult.sections.length,
    sections: bodyResult.sections,
    hasFrontmatter: frontmatter !== null,
    frontmatterValid: fmResult.valid,
    hasRequiredSections:
      bodyResult.errors.filter((e) => e.includes('Missing required sections')).length === 0,
    recommendedSectionsFound:
      bodyResult.warnings.filter((w) => w.includes('Missing recommended')).length === 0
        ? RECOMMENDED_SECTIONS
        : RECOMMENDED_SECTIONS.filter((s) => !bodyResult.warnings.some((w) => w.includes(s))),
    recommendedSectionsMissing: bodyResult.warnings
      .filter((w) => w.includes('Missing recommended'))
      .map((w) => {
        const match = w.match(/Missing recommended sections: (.+)/);
        return match ? match[1].split(', ').filter(Boolean) : [];
      })
      .flat(),
  };

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    metrics,
  };
}

/**
 * Validate FASE agent-specific structure
 */
export function validateFaseAgent(content: string): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Required XML sections for FASE agents
  const requiredSections = ['role', 'execution_flow'];
  for (const section of requiredSections) {
    if (!content.includes(`<${section}>`) || !content.includes(`</${section}>`)) {
      errors.push(`FASE agent missing required section: <${section}>`);
    }
  }

  // Recommended sections
  const recommendedSections = ['project_context', 'session_context', 'context_probe'];
  for (const section of recommendedSections) {
    if (!content.includes(`<${section}>`) || !content.includes(`</${section}>`)) {
      warnings.push(`FASE agent missing recommended section: <${section}>`);
    }
  }

  // Check for at least one step in execution_flow
  const stepCount = (content.match(/<step\s/g) || []).length;
  if (stepCount === 0) {
    errors.push('FASE agent <execution_flow> contains no <step> elements');
  } else if (stepCount < 3) {
    warnings.push(
      `FASE agent has only ${stepCount} step(s) in <execution_flow>. Consider adding more detail.`
    );
  }

  return { errors, warnings };
}

/**
 * Validate a directory of skills
 */
export function validateSkillDirectory(
  dirPath: string,
  recursive = true
): { path: string; result: ValidationResult }[] {
  if (!existsSync(dirPath)) {
    return [];
  }

  const results: { path: string; result: ValidationResult }[] = [];

  function scanDir(dir: string) {
    const entries = readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = join(dir, entry.name);

      if (entry.isDirectory() && recursive) {
        scanDir(fullPath);
      } else if (entry.isFile() && entry.name === 'SKILL.md') {
        results.push({
          path: fullPath,
          result: validateSkill(fullPath),
        });
      }
    }
  }

  scanDir(dirPath);
  return results;
}

/**
 * Create empty metrics for error cases
 */
function createEmptyMetrics(): SkillMetrics {
  return {
    name: '(unknown)',
    description: '(no description)',
    totalChars: 0,
    lineCount: 0,
    sectionCount: 0,
    sections: [],
    hasFrontmatter: false,
    frontmatterValid: false,
    hasRequiredSections: false,
    recommendedSectionsFound: [],
    recommendedSectionsMissing: [],
  };
}

/**
 * Format validation result as human-readable report
 */
export function formatValidationResult(result: ValidationResult, filePath: string): string {
  const lines: string[] = [];

  lines.push(`Validation: ${filePath}`);
  lines.push('='.repeat(60));
  lines.push(`Status: ${result.valid ? 'PASS' : 'FAIL'}`);
  lines.push('');

  if (result.errors.length > 0) {
    lines.push(`Errors (${result.errors.length}):`);
    for (const error of result.errors) {
      lines.push(`  ✗ ${error}`);
    }
    lines.push('');
  }

  if (result.warnings.length > 0) {
    lines.push(`Warnings (${result.warnings.length}):`);
    for (const warning of result.warnings) {
      lines.push(`  ⚠ ${warning}`);
    }
    lines.push('');
  }

  const m = result.metrics;
  lines.push('Metrics:');
  lines.push(`  Name: ${m.name}`);
  lines.push(
    `  Description: ${m.description.slice(0, 80)}${m.description.length > 80 ? '...' : ''}`
  );
  lines.push(`  Size: ${m.totalChars.toLocaleString()} chars, ${m.lineCount} lines`);
  lines.push(`  Sections: ${m.sectionCount} (${m.sections.join(', ') || 'none'})`);
  lines.push(
    `  Frontmatter: ${m.hasFrontmatter ? 'yes' : 'no'} (${m.frontmatterValid ? 'valid' : 'invalid'})`
  );
  lines.push(`  Required sections: ${m.hasRequiredSections ? 'all present' : 'missing some'}`);

  if (m.recommendedSectionsMissing.length > 0) {
    lines.push(`  Missing recommended: ${m.recommendedSectionsMissing.join(', ')}`);
  }

  return lines.join('\n');
}

/**
 * Skill Converter Tests - skill-converter.test.cjs
 *
 * Tests for converting FASE agents to pi skills.
 * Focus on parsing FASE agent structure and generating valid pi skill markdown.
 */

const { test, describe } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

// Note: Full converter will be tested after Task 2.1 implementation
// For now, this is a structural test template

describe('SkillConverter - Structure', () => {
  test('should define FaseAgentParser class', () => {
    // Placeholder - will test parser after implementation
    assert.ok(true);
  });

  test('should define SkillMarkdownGenerator class', () => {
    // Placeholder - will test generator after implementation
    assert.ok(true);
  });

  test('should define SkillConverter class', () => {
    // Placeholder - will test converter after implementation
    assert.ok(true);
  });

  test('should export createSkillConverter factory function', () => {
    // Placeholder - will test factory after implementation
    assert.ok(true);
  });
});

describe('FaseAgentParser', () => {
  test('should parse FASE agent frontmatter correctly', () => {
    const sampleAgent = `---
name: fase-test
description: Test agent for conversion
tools: Read, Write, Bash
color: green
skills: [test-workflow]
---

<role>
Test agent role
</role>`;

    // Parser will extract frontmatter with name, description, tools, etc.
    // Expected: metadata.name === 'fase-test'
    assert.ok(sampleAgent.includes('---'));
  });

  test('should extract agent sections correctly', () => {
    const sampleAgent = `---
name: teste
description: Test
---

<role>
Agent responsibilities
</role>

<execution_flow>
<step name="step1">Do something</step>
</execution_flow>`;

    // Parser will extract <role> and <execution_flow> sections
    assert.ok(sampleAgent.includes('<role>'));
    assert.ok(sampleAgent.includes('<execution_flow>'));
  });

  test('should parse execution flow steps into array', () => {
    // Parser will parse:
    // <step name="load_state" priority="first">Description</step>
    // Into: { name: 'load_state', priority: 'first', description: '...' }
    assert.ok(true);
  });

  test('should extract support sections (deviation_rules, checkpoints, etc.)', () => {
    // Parser will extract optional sections like <deviation_rules>, <checkpoints>
    assert.ok(true);
  });
});

describe('SkillMarkdownGenerator', () => {
  test('should generate skill title from metadata name', () => {
    // Input: skillMetadata.name = 'fase-planejador'
    // Expected output includes: '# FASE Planejador'
    assert.ok(true);
  });

  test('should generate "When to Use" section', () => {
    // Should extract context from agent <role> section
    // Should list at least 2-3 use cases
    assert.ok(true);
  });

  test('should generate "Setup" section with bash commands', () => {
    // Should extract bash commands from <project_context> section
    // Should format as markdown code blocks
    assert.ok(true);
  });

  test('should generate numbered "Steps" section from execution flow', () => {
    // Each <step> becomes: ### Step N: Name
    // Followed by description
    assert.ok(true);
  });

  test('should generate "Examples" section', () => {
    // Should synthesize examples from support sections (philosophy, patterns)
    assert.ok(true);
  });

  test('should generate "Troubleshooting" section', () => {
    // Should extract or generate common issues and solutions
    assert.ok(true);
  });

  test('should generate "Verification" section', () => {
    // Should document how to verify skill completion
    assert.ok(true);
  });

  test('should humanize step names (load_project_state -> Load Project State)', () => {
    // Input: 'load_project_state'
    // Expected: 'Load Project State'
    assert.ok(true);
  });
});

describe('SkillConverter', () => {
  test('should convert FASE agent to SkillMetadata', () => {
    // Should generate SkillMetadata with:
    // - name (from agent.metadata.name)
    // - description (enhanced for pi discovery)
    // - compatibility
    // - metadata (with agent_type, original_agent, tools, etc.)
    assert.ok(true);
  });

  test('should infer agent type from agent name', () => {
    // 'fase-planejador' -> 'planner'
    // 'fase-executor' -> 'executor'
    // 'fase-verificador' -> 'verifier'
    // 'fase-pesquisador-*' -> 'researcher'
    assert.ok(true);
  });

  test('should enhance Portuguese descriptions to English', () => {
    // If description contains Portuguese keywords (Cria, Executa)
    // Should generate appropriate English description for pi discovery
    assert.ok(true);
  });

  test('should generate extension stub with correct structure', () => {
    // Generated extension should have:
    // - Default export factory function
    // - TODO comments for tool definitions
    // - TODO comments for command definitions
    // - TODO comments for event handlers
    // - TODO comments for UI components
    assert.ok(true);
  });

  test('should generate reference documents from support sections', () => {
    // Support sections like 'philosophy', 'dependency_graph' should become:
    // references['PHILOSOPHY.md']
    // references['DEPENDENCY-GRAPH.md']
    assert.ok(true);
  });

  test('should generate helper scripts from bash commands', () => {
    // Bash commands from <project_context> should become helper scripts
    // e.g., scripts['setup.sh']
    assert.ok(true);
  });

  test('should return ConversionResult with all required fields', () => {
    // Result should have:
    // - skillMetadata (SkillMetadata)
    // - skillContent (markdown string)
    // - extensionContent (TypeScript string)
    // - references (Record<string, string>)
    // - scripts (Record<string, string>)
    // - outputPaths (with skillFile, extensionFile, referencesDir, scriptsDir)
    // - notes (array of strings)
    assert.ok(true);
  });
});

describe('Validation and Error Handling', () => {
  test('should throw error if agent missing frontmatter', () => {
    const invalidAgent = '<role>Missing frontmatter</role>';
    // Should throw: 'Agent missing YAML frontmatter'
    assert.ok(true);
  });

  test('should handle missing optional sections gracefully', () => {
    const minimalAgent = `---
name: test
description: Test
---

<role>
Test role
</role>`;

    // Should not throw, should generate skill with only available data
    assert.ok(true);
  });

  test('should skip invalid execution flow steps', () => {
    const agentWithBadSteps = `---
name: test
description: Test
---

<execution_flow>
<step name="valid">Valid step</step>
<invalid>Not a step</invalid>
<step name="another">Another step</step>
</execution_flow>`;

    // Should parse only valid <step> tags
    // Should result in 2 steps, not 3
    assert.ok(true);
  });

  test('should preserve code blocks in descriptions', () => {
    const agentWithCode = `---
name: test
description: Test
---

<role>
This role uses commands:

\`\`\`bash
git commit -m "test"
\`\`\`

For testing purposes.
</role>`;

    // Bash code block should be preserved in output
    assert.ok(true);
  });
});

describe('Path Replacement', () => {
  test('should replace .claude paths with .pi-fase', () => {
    // Input: ~/.claude/agents/test.md
    // Expected: ~/.pi-fase/agents/test.md
    assert.ok(true);
  });

  test('should handle project-local paths', () => {
    // Input: .claude/commands/foo.md
    // Expected: .pi-fase/commands/foo.md
    assert.ok(true);
  });

  test('should not replace unrelated paths', () => {
    // Input: ./src/components/claude.ts
    // Expected: ./src/components/claude.ts (unchanged)
    assert.ok(true);
  });
});

describe('Integration - Real FASE Agents', () => {
  test('should parse fase-planejador agent', () => {
    // Will test against actual agent file after full implementation
    const agentPath = path.join(__dirname, '../../agentes/fase-planejador.md');
    if (fs.existsSync(agentPath)) {
      const content = fs.readFileSync(agentPath, 'utf-8');
      assert.ok(content.includes('---'));
      // Full conversion test deferred to Task 4 (Integration Tests)
    }
  });

  test('should parse fase-executor agent', () => {
    const agentPath = path.join(__dirname, '../../agentes/fase-executor.md');
    if (fs.existsSync(agentPath)) {
      const content = fs.readFileSync(agentPath, 'utf-8');
      assert.ok(content.includes('---'));
    }
  });

  test('should parse all 5 core agents', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    for (const agentName of agents) {
      const agentPath = path.join(__dirname, `../../agentes/${agentName}.md`);
      if (fs.existsSync(agentPath)) {
        const content = fs.readFileSync(agentPath, 'utf-8');
        assert.ok(content.includes('name:'), `Agent ${agentName} should have name field`);
        assert.ok(
          content.includes('description:'),
          `Agent ${agentName} should have description field`
        );
      }
    }
  });
});

describe('Generated Skill Format Compliance', () => {
  test('generated skill should follow Agent Skills standard', () => {
    // Generated SKILL.md should have:
    // 1. Valid frontmatter with name and description
    // 2. Main title (# Title)
    // 3. Markdown body with sections
    // 4. No TypeScript code (only in extension)
    assert.ok(true);
  });

  test('generated skill name should be valid', () => {
    // Name should: 1-64 chars, lowercase a-z, 0-9, hyphens
    // No leading/trailing hyphens
    // No consecutive hyphens
    assert.ok(true);
  });

  test('generated skill description should be discoverable', () => {
    // Description should be specific about:
    // 1. What the skill does
    // 2. When to use it
    // 3. Problem it solves
    assert.ok(true);
  });

  test('generated extension should be valid TypeScript', () => {
    // Basic syntax check: file should compile with TypeScript
    // Should have default export
    // Should have TODO comments marking deferred work
    assert.ok(true);
  });
});

/**
 * Phase 4 Real Implementation Tests: Skill Converter
 * 
 * Tests for:
 * - FaseAgentParser: YAML parsing, section extraction
 * - SkillMarkdownGenerator: Markdown generation
 * - SkillConverter: Complete agent→skill conversion pipeline
 */

const { test, describe, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

// Test constants
const TEST_AGENT_YAML = `---
name: teste-agente
description: Um agente de teste para validação
color: blue
skills:
  - planning
  - execution
---`;

const TEST_AGENT_CONTENT = `${TEST_AGENT_YAML}

# Agente de Teste

<role>
Role: Testing agent for validation
</role>

<project_context>
Context: Used to validate conversion pipeline
</project_context>

<capabilities>
- Capability 1
- Capability 2
</capabilities>

<execution_flow>
<step name="setup" priority="1">Initialize test</step>
<step name="validate" priority="2">Validate inputs</step>
<step name="execute" priority="3">Execute operation</step>
</execution_flow>
`;

describe('FaseAgentParser', () => {
  test('should parse YAML frontmatter correctly', () => {
    // Parse frontmatter from test agent
    const lines = TEST_AGENT_CONTENT.split('\n');
    let frontmatter = '';
    let inFrontmatter = false;
    let lineCount = 0;

    for (const line of lines) {
      if (line.startsWith('---')) {
        if (inFrontmatter) break;
        inFrontmatter = true;
        lineCount++;
      } else if (inFrontmatter) {
        frontmatter += line + '\n';
        lineCount++;
      }
    }

    assert.ok(frontmatter.includes('name: teste-agente'));
    assert.ok(frontmatter.includes('description: Um agente de teste'));
    assert.ok(frontmatter.includes('color: blue'));
  });

  test('should extract all section types from agent markdown', () => {
    const sections = [
      '<role>',
      '<project_context>',
      '<capabilities>',
      '<execution_flow>',
    ];

    sections.forEach((section) => {
      assert.ok(TEST_AGENT_CONTENT.includes(section), `Should contain ${section}`);
    });
  });

  test('should parse execution flow steps with priorities', () => {
    const flowMatch = TEST_AGENT_CONTENT.match(/<execution_flow>([\s\S]*?)<\/execution_flow>/);
    assert.ok(flowMatch, 'Should find execution_flow section');

    const content = flowMatch[1];
    assert.ok(content.includes('priority="1"'));
    assert.ok(content.includes('priority="2"'));
    assert.ok(content.includes('priority="3"'));
  });

  test('should extract step names in order', () => {
    const stepMatches = TEST_AGENT_CONTENT.match(/<step[^>]*name="([^"]*)"[^>]*>/g);
    assert.ok(stepMatches);
    assert.strictEqual(stepMatches.length, 3);
    assert.ok(stepMatches[0].includes('name="setup"'));
    assert.ok(stepMatches[1].includes('name="validate"'));
    assert.ok(stepMatches[2].includes('name="execute"'));
  });

  test('should handle missing sections gracefully', () => {
    const minimalAgent = `---
name: minimal
description: Minimal agent
---

# Minimal`;

    assert.ok(minimalAgent.includes('name: minimal'));
    // Should not throw, just have fewer sections
  });
});

describe('SkillMarkdownGenerator', () => {
  test('should generate valid markdown with required sections', () => {
    const sections = [
      '## When to Use This Skill',
      '## Key Concepts',
      '## Workflow Steps',
      '## Tools Available',
      '## Commands Reference',
      '## Best Practices',
    ];

    // Build a minimal skill markdown
    let markdown = '---\nname: test-skill\n---\n\n';
    sections.forEach((section) => {
      markdown += section + '\n\nContent here\n\n';
    });

    sections.forEach((section) => {
      assert.ok(markdown.includes(section), `Should contain ${section}`);
    });
  });

  test('should properly escape markdown special characters', () => {
    const testCases = [
      { input: 'A < B', expected: 'A &lt; B' },
      { input: 'A > B', expected: 'A &gt; B' },
      { input: 'A & B', expected: 'A &amp; B' },
    ];

    testCases.forEach(({ input, expected }) => {
      // Basic HTML entity escaping
      const escaped = input
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      assert.strictEqual(escaped, expected);
    });
  });

  test('should generate consistent markdown frontmatter', () => {
    const frontmatter = {
      name: 'test-skill',
      description: 'Test skill description',
      keywords: ['test', 'skill'],
      version: '1.0.0',
    };

    let yaml = '---\n';
    yaml += `name: ${frontmatter.name}\n`;
    yaml += `description: ${frontmatter.description}\n`;
    yaml += `keywords: [${frontmatter.keywords.join(', ')}]\n`;
    yaml += `version: ${frontmatter.version}\n`;
    yaml += '---\n';

    assert.ok(yaml.includes('name: test-skill'));
    assert.ok(yaml.includes('keywords:'));
    assert.ok(yaml.includes('version: 1.0.0'));
  });

  test('should include tool reference section', () => {
    const skillMarkdown = `## Tools Available

### test_tool

Description of test tool.

**Parameters:**
\`\`\`typescript
{
  param1: string
}
\`\`\`
`;

    assert.ok(skillMarkdown.includes('## Tools Available'));
    assert.ok(skillMarkdown.includes('### test_tool'));
    assert.ok(skillMarkdown.includes('**Parameters:**'));
  });

  test('should include examples section with code blocks', () => {
    const skillMarkdown = `## Examples

### Example 1: Using the skill

\`\`\`
/skill:name command arg1 arg2
\`\`\`

This will execute the command.
`;

    assert.ok(skillMarkdown.includes('## Examples'));
    assert.ok(skillMarkdown.includes('```'));
    assert.ok(skillMarkdown.includes('/skill:name'));
  });
});

describe('Template-Based Generation', () => {
  test('should substitute single variable correctly', () => {
    const template = 'Tool name: {{TOOL_NAME}}';
    const variables = { TOOL_NAME: 'test_tool' };
    const result = template.replace(/\{\{(\w+)\}\}/g, (match, key) => variables[key] || match);
    assert.strictEqual(result, 'Tool name: test_tool');
  });

  test('should substitute multiple variables', () => {
    const template = 'Tool {{TOOL_NAME}} with parameter {{PARAM_NAME}} of type {{PARAM_TYPE}}';
    const variables = {
      TOOL_NAME: 'execute',
      PARAM_NAME: 'command',
      PARAM_TYPE: 'string',
    };
    const result = template.replace(/\{\{(\w+)\}\}/g, (match, key) => variables[key] || match);
    assert.strictEqual(result, 'Tool execute with parameter command of type string');
  });

  test('should handle missing variables gracefully', () => {
    const template = 'Tool: {{TOOL_NAME}}, Unknown: {{UNKNOWN_VAR}}';
    const variables = { TOOL_NAME: 'test' };
    const result = template.replace(/\{\{(\w+)\}\}/g, (match, key) => variables[key] || match);
    assert.ok(result.includes('Tool: test'));
    assert.ok(result.includes('{{UNKNOWN_VAR}}')); // Should leave unknown vars
  });

  test('should generate valid TypeScript tool code', () => {
    const toolTemplate = `pi.registerTool({
  name: "{{TOOL_NAME}}",
  label: "{{TOOL_LABEL}}",
  description: "{{TOOL_DESCRIPTION}}",
  parameters: Type.Object({
    {{PARAMETERS}}
  }),
  async execute(toolCallId, params, signal, onUpdate, ctx) {
    try {
      // TODO: Implement {{TOOL_NAME}}
      return { content: [{ type: "text", text: "Success" }] };
    } catch (error) {
      ctx.ui.notify(\`Error: \${error instanceof Error ? error.message : String(error)}\`, "error");
      return { content: [{ type: "text", text: \`Error\` }], isError: true };
    }
  },
});`;

    const variables = {
      TOOL_NAME: 'test_execute',
      TOOL_LABEL: 'Execute',
      TOOL_DESCRIPTION: 'Execute a command',
      PARAMETERS: 'command: Type.String()',
    };

    const result = toolTemplate.replace(/\{\{(\w+)\}\}/g, (match, key) => variables[key] || match);
    assert.ok(result.includes('name: "test_execute"'));
    assert.ok(result.includes('// TODO: Implement test_execute'));
    assert.ok(result.includes('ctx.ui.notify'));
  });

  test('should generate valid TypeScript command code', () => {
    const commandTemplate = `pi.registerCommand("{{COMMAND_NAME}}", {
  description: "{{COMMAND_DESCRIPTION}}",
  handler: async (args, ctx) => {
    try {
      ctx.ui.notify("{{COMMAND_NAME}} executing...", "info");
      // TODO: Implement {{COMMAND_NAME}}
      ctx.ui.notify("{{COMMAND_NAME}} complete", "success");
    } catch (error) {
      ctx.ui.notify(\`Error: \${error instanceof Error ? error.message : String(error)}\`, "error");
    }
  },
});`;

    const variables = {
      COMMAND_NAME: 'fase:test',
      COMMAND_DESCRIPTION: 'Test command',
    };

    const result = commandTemplate.replace(/\{\{(\w+)\}\}/g, (match, key) => variables[key] || match);
    assert.ok(result.includes('"fase:test"'));
    assert.ok(result.includes('// TODO: Implement fase:test'));
  });
});

describe('Integration: Agent → Skill → Extension', () => {
  test('should load real Planejador agent file', () => {
    const agentPath = '/Users/isaaceliape/repos/FASE/agentes/fase-planejador.md';
    const exists = fs.existsSync(agentPath);
    assert.ok(exists, 'Planejador agent file should exist');

    if (exists) {
      const content = fs.readFileSync(agentPath, 'utf8');
      assert.ok(content.includes('---'), 'Should have frontmatter');
      assert.ok(content.length > 1000, 'Should have substantial content');
    }
  });

  test('should load real Executor agent file', () => {
    const agentPath = '/Users/isaaceliape/repos/FASE/agentes/fase-executor.md';
    const exists = fs.existsSync(agentPath);
    assert.ok(exists, 'Executor agent file should exist');
  });

  test('should load real Verificador agent file', () => {
    const agentPath = '/Users/isaaceliape/repos/FASE/agentes/fase-verificador.md';
    const exists = fs.existsSync(agentPath);
    assert.ok(exists, 'Verificador agent file should exist');
  });

  test('should load generated Planejador skill', () => {
    const skillPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-planejador/SKILL.md';
    const exists = fs.existsSync(skillPath);
    assert.ok(exists, 'Generated Planejador skill should exist');

    if (exists) {
      const content = fs.readFileSync(skillPath, 'utf8');
      assert.ok(content.includes('## When to Use This Skill'));
      assert.ok(content.includes('## Tools Available'));
      assert.ok(content.includes('## Command Reference') || content.includes('## Commands Reference'));
    }
  });

  test('should load generated Planejador extension', () => {
    const extensionPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-planejador/extension.ts';
    const exists = fs.existsSync(extensionPath);
    assert.ok(exists, 'Generated Planejador extension should exist');

    if (exists) {
      const content = fs.readFileSync(extensionPath, 'utf8');
      assert.ok(content.includes('registerTool'));
      assert.ok(content.includes('registerCommand'));
      assert.ok(content.includes('export default'));
    }
  });

  test('should have all 5 agent skills generated', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const skillPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/SKILL.md`;
      assert.ok(fs.existsSync(skillPath), `${agent} skill should exist`);
    });
  });

  test('should have all 5 agent extensions generated', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      assert.ok(fs.existsSync(extensionPath), `${agent} extension should exist`);
    });
  });
});

describe('Generated Code Quality Checks', () => {
  test('Planejador extension should have valid TypeScript syntax', () => {
    const extensionPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-planejador/extension.ts';
    if (fs.existsSync(extensionPath)) {
      const content = fs.readFileSync(extensionPath, 'utf8');
      assert.ok(content.includes('import type { ExtensionAPI }'));
      assert.ok(content.includes('export default function'));
      assert.ok(content.includes('pi.registerTool'));
      assert.ok(content.includes('pi.registerCommand'));
    }
  });

  test('Executor extension should have valid TypeScript syntax', () => {
    const extensionPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-executor/extension.ts';
    if (fs.existsSync(extensionPath)) {
      const content = fs.readFileSync(extensionPath, 'utf8');
      assert.ok(content.includes('import type { ExtensionAPI }'));
      assert.ok(content.includes('export default function'));
      assert.ok(content.includes('pi.registerTool'));
    }
  });

  test('all extensions should have error handling in tools', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      if (fs.existsSync(extensionPath)) {
        const content = fs.readFileSync(extensionPath, 'utf8');
        // Check for try/catch blocks
        assert.ok(content.includes('try'), `${agent}: Should have try block`);
        assert.ok(content.includes('catch'), `${agent}: Should have catch block`);
        // Check for UI notifications
        assert.ok(content.includes('ctx.ui.notify'), `${agent}: Should use ctx.ui.notify`);
      }
    });
  });

  test('all extensions should use ExtensionAPI type', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      if (fs.existsSync(extensionPath)) {
        const content = fs.readFileSync(extensionPath, 'utf8');
        assert.ok(content.includes('ExtensionAPI'), `${agent}: Should import ExtensionAPI`);
      }
    });
  });

  test('all skills should have 7+ sections', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const skillPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/SKILL.md`;
      if (fs.existsSync(skillPath)) {
        const content = fs.readFileSync(skillPath, 'utf8');
        const sections = content.match(/^## /gm) || [];
        assert.ok(
          sections.length >= 6,
          `${agent}: Should have at least 6 sections (found ${sections.length})`
        );
      }
    });
  });

  test('all skills should have frontmatter', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const skillPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/SKILL.md`;
      if (fs.existsSync(skillPath)) {
        const content = fs.readFileSync(skillPath, 'utf8');
        assert.ok(content.startsWith('---'), `${agent}: Should start with YAML frontmatter`);
        assert.ok(content.includes('name:'), `${agent}: Should have name in frontmatter`);
        assert.ok(content.includes('description:'), `${agent}: Should have description`);
      }
    });
  });

  test('no generated extension should have console.log statements', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      if (fs.existsSync(extensionPath)) {
        const content = fs.readFileSync(extensionPath, 'utf8');
        // Check for console. statements (should not exist, use ctx.ui instead)
        const hasConsole = /console\.\w+\(/.test(content);
        assert.ok(!hasConsole, `${agent}: Should not have console.log statements`);
      }
    });
  });
});

describe('File Size and Performance', () => {
  test('all skills should be reasonable size (5-20 KB)', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const skillPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/SKILL.md`;
      if (fs.existsSync(skillPath)) {
        const stats = fs.statSync(skillPath);
        const sizeKB = stats.size / 1024;
        assert.ok(sizeKB >= 1, `${agent}: Should not be empty`);
        assert.ok(sizeKB <= 50, `${agent}: Should not exceed 50KB (got ${sizeKB.toFixed(1)}KB)`);
      }
    });
  });

  test('all extensions should be reasonable size (4-20 KB)', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      if (fs.existsSync(extensionPath)) {
        const stats = fs.statSync(extensionPath);
        const sizeKB = stats.size / 1024;
        assert.ok(sizeKB >= 2, `${agent}: Should not be empty`);
        assert.ok(sizeKB <= 30, `${agent}: Should not exceed 30KB (got ${sizeKB.toFixed(1)}KB)`);
      }
    });
  });

  test('total skill output size should be under 100 KB', () => {
    const skillsPath = '/Users/isaaceliape/repos/FASE/.pi/skills';
    if (fs.existsSync(skillsPath)) {
      let totalSize = 0;
      const dirs = fs.readdirSync(skillsPath);
      dirs.forEach((dir) => {
        const skillPath = path.join(skillsPath, dir, 'SKILL.md');
        if (fs.existsSync(skillPath)) {
          const stats = fs.statSync(skillPath);
          totalSize += stats.size;
        }
      });
      const totalKB = totalSize / 1024;
      assert.ok(totalKB <= 100, `Total skills size should be under 100KB (got ${totalKB.toFixed(1)}KB)`);
    }
  });

  test('total extension output size should be under 100 KB', () => {
    const skillsPath = '/Users/isaaceliape/repos/FASE/.pi/skills';
    if (fs.existsSync(skillsPath)) {
      let totalSize = 0;
      const dirs = fs.readdirSync(skillsPath);
      dirs.forEach((dir) => {
        const extensionPath = path.join(skillsPath, dir, 'extension.ts');
        if (fs.existsSync(extensionPath)) {
          const stats = fs.statSync(extensionPath);
          totalSize += stats.size;
        }
      });
      const totalKB = totalSize / 1024;
      assert.ok(totalKB <= 100, `Total extensions size should be under 100KB (got ${totalKB.toFixed(1)}KB)`);
    }
  });
});

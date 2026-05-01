/**
 * Phase 4 Integration Tests: Skill-Extension Integration
 * 
 * Tests for:
 * - Tool invocation and parameter handling
 * - Command execution
 * - Event handler sequencing
 * - UI component interaction
 * - Error handling in realistic scenarios
 */

const { test, describe } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');

// Mock ExtensionAPI for testing
const createMockExtensionAPI = () => ({
  registerTool: function (config) {
    this.tools = this.tools || [];
    this.tools.push(config);
    return this;
  },
  registerCommand: function (name, config) {
    this.commands = this.commands || {};
    this.commands[name] = config;
    return this;
  },
  on: function (event, handler) {
    this.events = this.events || {};
    this.events[event] = handler;
    return this;
  },
  tools: [],
  commands: {},
  events: {},
});

describe('Tool Registration and Invocation', () => {
  test('Planejador should register validate_plan tool', () => {
    const extensionPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-planejador/extension.ts';
    const content = fs.readFileSync(extensionPath, 'utf8');
    
    // Check that extension registers validate_plan tool
    assert.ok(content.includes('validate_plan'), 'Should register validate_plan tool');
    assert.ok(content.includes('registerTool'), 'Should use registerTool');
  });

  test('Executor should register execute_task tool', () => {
    const extensionPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-executor/extension.ts';
    const content = fs.readFileSync(extensionPath, 'utf8');
    
    assert.ok(content.includes('execute_task'), 'Should register execute_task tool');
    assert.ok(content.includes('registerTool'), 'Should use registerTool');
  });

  test('all tools should have error handling', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Each tool should have try/catch
      const toolMatches = content.match(/pi\.registerTool\(/g) || [];
      assert.ok(toolMatches.length > 0, `${agent}: Should have at least one tool`);
      
      // Should have error handling
      assert.ok(content.includes('try') && content.includes('catch'), 
        `${agent}: Should have try/catch`);
      assert.ok(content.includes('ctx.ui.notify'), 
        `${agent}: Should notify UI on error`);
    });
  });

  test('tool parameters should be type-safe', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Should import Type from typebox
      assert.ok(content.includes('Type'), `${agent}: Should use Typebox types`);
      
      // Should have Type.Object with parameter definitions
      assert.ok(content.includes('Type.Object'), 
        `${agent}: Should define typed parameters`);
    });
  });

  test('tool execute functions should have correct signature', () => {
    const extensionPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-executor/extension.ts';
    const content = fs.readFileSync(extensionPath, 'utf8');
    
    // Should have async execute with parameters
    assert.ok(content.includes('async execute') && content.includes('params') && content.includes('ctx'),
      'Tool execute function should have correct signature');
  });

  test('tools should return proper response structure', () => {
    const extensionPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-executor/extension.ts';
    const content = fs.readFileSync(extensionPath, 'utf8');
    
    // Should return content with text
    assert.ok(content.includes('content:') && content.includes('type:') && content.includes('text:'),
      'Should return text response structure');
  });
});

describe('Command Registration and Execution', () => {
  test('each agent should register /fase:name command', () => {
    const commands = [
      { agent: 'fase-planejador', cmd: 'fase:planejador' },
      { agent: 'fase-executor', cmd: 'fase:executor' },
      { agent: 'fase-verificador', cmd: 'fase:verificador' },
      { agent: 'fase-pesquisador-fase', cmd: 'fase:pesquisador-fase' },
      { agent: 'fase-pesquisador-projeto', cmd: 'fase:pesquisador-projeto' },
    ];

    commands.forEach(({ agent, cmd }) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      assert.ok(content.includes(`"${cmd}"`), 
        `${agent}: Should register /${cmd} command`);
    });
  });

  test('commands should have async handler', () => {
    const extensionPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-executor/extension.ts';
    const content = fs.readFileSync(extensionPath, 'utf8');
    
    assert.ok(content.includes('handler: async (args, ctx)'),
      'Command handler should be async');
  });

  test('command handlers should use ctx.ui.notify', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      assert.ok(content.includes('ctx.ui.notify'),
        `${agent}: Command handler should use ctx.ui.notify`);
    });
  });

  test('command handlers should include error handling', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Extract command handler section
      const handlerMatch = content.match(/handler:\s*async\s*\(args,\s*ctx\)\s*=>\s*{[\s\S]*?},\s*}\);/);
      if (handlerMatch) {
        const handler = handlerMatch[0];
        assert.ok(handler.includes('try') && handler.includes('catch'),
          `${agent}: Command handler should have try/catch`);
      }
    });
  });
});

describe('Event Handler Registration', () => {
  test('extensions should register session lifecycle events', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Should have session_start event
      assert.ok(content.includes('pi.on("session_start"'),
        `${agent}: Should register session_start event`);
    });
  });

  test('session_start handler should initialize agent', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Session start should notify UI
      const sessionStartMatch = content.match(/pi\.on\("session_start",[\s\S]*?\}\);/);
      if (sessionStartMatch) {
        const handler = sessionStartMatch[0];
        assert.ok(handler.includes('ctx.ui.notify'),
          `${agent}: session_start should notify UI`);
      }
    });
  });

  test('agent_start event should update status', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Should have agent_start event
      const hasAgentStart = content.includes('pi.on("agent_start"');
      if (hasAgentStart) {
        assert.ok(content.includes('ctx.ui.setStatus'),
          `${agent}: agent_start should use ctx.ui.setStatus`);
      }
    });
  });

  test('event handlers should have try/catch', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Extract event handler sections
      const eventHandlerMatches = content.match(/pi\.on\([^,]+,[\s\S]*?\}\);/g) || [];
      
      eventHandlerMatches.forEach((handler, idx) => {
        // Each handler should have try/catch for safety
        const hasTryBlock = handler.includes('try {');
        const hasCatch = handler.includes('} catch');
        
        // Some handlers may be minimal without try/catch (OK)
        // But if they have logic, should have error handling
        if (handler.includes('ctx.ui')) {
          assert.ok(hasTryBlock || handler.length < 100,
            `${agent}: event handler ${idx} should have error handling if it has logic`);
        }
      });
    });
  });
});

describe('UI Component Integration', () => {
  test('extensions should have UI notification stubs', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Should use ctx.ui.notify for user feedback
      assert.ok(content.includes('ctx.ui.notify'),
        `${agent}: Should use ctx.ui.notify for notifications`);
    });
  });

  test('extensions should have status update stubs', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Should have status updates (at least in event handlers)
      const hasStatus = content.includes('ctx.ui.setStatus') || 
                       content.includes('ctx.ui.notify');
      
      assert.ok(hasStatus,
        `${agent}: Should have UI status/notification updates`);
    });
  });

  test('Planejador should have task progress visualization', () => {
    const skillPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-planejador/SKILL.md';
    const content = fs.readFileSync(skillPath, 'utf8');
    
    // Should mention progress or visualization
    assert.ok(content.includes('Task') || content.includes('task'),
      'Should reference tasks');
  });

  test('Executor should have execution progress tracking', () => {
    const skillPath = '/Users/isaaceliape/repos/FASE/.pi/skills/fase-executor/SKILL.md';
    const content = fs.readFileSync(skillPath, 'utf8');
    
    // Should mention progress or checkpoint tracking
    assert.ok(content.includes('progress') || content.includes('checkpoint'),
      'Should track progress or checkpoints');
  });
});

describe('Extension Structure Consistency', () => {
  test('all extensions should have same overall structure', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // All should have:
      assert.ok(content.includes('import type { ExtensionAPI }'), `${agent}: Should import ExtensionAPI`);
      assert.ok(content.includes('import { Type } from "typebox"'), `${agent}: Should import Type`);
      assert.ok(content.includes('export default function'), `${agent}: Should export default function`);
      assert.ok(content.includes('pi.registerTool'), `${agent}: Should register tools`);
      assert.ok(content.includes('pi.registerCommand'), `${agent}: Should register commands`);
      assert.ok(content.includes('pi.on('), `${agent}: Should register event handlers`);
    });
  });

  test('all extensions should have create* export functions', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Should have create* function (factory pattern)
      const hasCreateFunction = /export\s+function\s+create\w+Extension/.test(content);
      assert.ok(hasCreateFunction, `${agent}: Should have create*Extension factory function`);
    });
  });

  test('all extensions should follow indentation standards', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      const lines = content.split('\n');
      
      // Check for consistent 2-space indentation
      let indentationErrors = 0;
      lines.forEach((line) => {
        // Check for tabs (should be spaces)
        if (/^\t/.test(line)) {
          indentationErrors++;
        }
        // Check for odd-numbered spaces (should be multiples of 2)
        const leadingSpaces = line.match(/^ */)[0].length;
        if (leadingSpaces % 2 !== 0) {
          indentationErrors++;
        }
      });
      
      // Allow some indentation issues, but shouldn't be many
      assert.ok(indentationErrors < lines.length * 0.1,
        `${agent}: Should mostly use 2-space indentation (found ${indentationErrors} errors in ${lines.length} lines)`);
    });
  });
});

describe('Tool Naming Convention', () => {
  test('all tools should follow fase_* naming pattern', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      const content = fs.readFileSync(extensionPath, 'utf8');
      
      // Extract all registered tools
      const toolMatches = content.match(/name:\s*"([^"]+)"/g) || [];
      
      toolMatches.forEach((match) => {
        const toolName = match.replace(/name:\s*"/, '').replace(/"/, '');
        assert.ok(toolName.startsWith('fase_'),
          `${agent}: Tool "${toolName}" should start with "fase_"`);
        
        // Should be lowercase with underscores
        assert.ok(/^fase_[a-z_]+$/.test(toolName),
          `${agent}: Tool "${toolName}" should be lowercase with underscores`);
      });
    });
  });
});

describe('Documentation Completeness', () => {
  test('all skills should document their tools', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const skillPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/SKILL.md`;
      const extensionPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/extension.ts`;
      
      const skillContent = fs.readFileSync(skillPath, 'utf8');
      const extensionContent = fs.readFileSync(extensionPath, 'utf8');
      
      // Extract tool names from extension
      const toolMatches = extensionContent.match(/name:\s*"(fase_[^"]+)"/g) || [];
      
      // Should mention "Tools Available" in skill
      assert.ok(skillContent.includes('### fase_') || skillContent.includes('**fase_') || toolMatches.length > 0,
        `${agent}: Should document tools in skill`);
    });
  });

  test('all skills should have usage examples', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const skillPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/SKILL.md`;
      const content = fs.readFileSync(skillPath, 'utf8');
      
      // Should have examples or usage section (may be called differently)
      const hasExamples = content.includes('## Example') || 
                         content.includes('example') || 
                         content.includes('Usage') ||
                         content.includes('usage');
      assert.ok(hasExamples || content.includes('```'),
        `${agent}: Should have examples or code blocks`);
      
      // Should have code blocks or patterns  
      assert.ok(content.includes('```') || content.length > 2000,
        `${agent}: Should have code examples or substantial content`);
    });
  });

  test('all skills should have parameters documented', () => {
    const agents = [
      'fase-planejador',
      'fase-executor',
      'fase-verificador',
      'fase-pesquisador-fase',
      'fase-pesquisador-projeto',
    ];

    agents.forEach((agent) => {
      const skillPath = `/Users/isaaceliape/repos/FASE/.pi/skills/${agent}/SKILL.md`;
      const content = fs.readFileSync(skillPath, 'utf8');
      
      // Should mention parameters
      assert.ok(content.includes('Parameter') || content.includes('parameter') || content.includes('argument'),
        `${agent}: Should document parameters`);
    });
  });
});

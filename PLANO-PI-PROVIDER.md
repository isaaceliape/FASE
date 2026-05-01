# PLANO: Pi Provider Integration for FASE

**Version:** 1.0  
**Date Created:** 2026-05-01  
**Target Completion:** 2026-05-07 (One Week)  
**Status:** PENDING EXECUTION

---

## 📋 Executive Summary

This plan enables FASE to support **pi as a primary provider** by converting 5 core FASE agents into interactive pi skills. Pi skills will include custom TypeScript extensions providing tools, commands, and UI components for maximum integration.

### Scope
- **5 FASE Agents → Pi Skills:** Planejador, Executor, Verificador, Pesquisador FASE, Pesquisador de Projeto
- **Interactive Extensions:** Custom tools, commands, and UI components per skill
- **Test Coverage:** Manual, automated, and integration tests
- **Timeline:** 7 days (aggressive)

### Success Criteria
1. ✅ All 5 FASE agents converted to pi skills following Agent Skills standard
2. ✅ Each skill has companion TypeScript extension with tools, commands, and UI
3. ✅ Comprehensive test coverage (unit, integration, manual)
4. ✅ Skills work seamlessly within pi ecosystem
5. ✅ Documentation complete and skills discoverable
6. ✅ Ready for pi package creation in FASE

---

## 🎯 Goals

### Primary Goals
- Establish pi as a first-class provider in FASE
- Enable FASE agents to run as pi skills natively
- Provide rich interactive experience through extensions
- Create foundation for FASE/pi bidirectional integration

### Secondary Goals
- Maintain compatibility with existing FASE providers
- Document pi provider patterns for future agents
- Create reusable extension templates
- Enable community contributions to FASE-pi ecosystem

---

## 🏗️ Architecture Overview

### Integration Model
```
FASE Project
├── .pi/
│   └── skills/
│       ├── fase-planejador/
│       │   ├── SKILL.md
│       │   └── extension.ts
│       ├── fase-executor/
│       │   ├── SKILL.md
│       │   └── extension.ts
│       ├── fase-verificador/
│       │   ├── SKILL.md
│       │   └── extension.ts
│       ├── fase-pesquisador-fase/
│       │   ├── SKILL.md
│       │   └── extension.ts
│       └── fase-pesquisador-projeto/
│           ├── SKILL.md
│           └── extension.ts
├── src/
│   └── providers/
│       └── pi/
│           ├── skill-converter.ts
│           ├── extension-generator.ts
│           └── pi-provider.ts
└── test/
    └── providers/
        └── pi/
            ├── skills.test.cjs
            ├── extensions.test.cjs
            └── pi-integration.test.cjs
```

### Component Interactions
```
pi (User Interactive Terminal)
    ↓
FASE Skills (Markdown + Extension)
    ↓
FASE Tools (read, write, edit, bash)
    ↓
FASE Project State (PLANO.md, ESTADO.md, SUMARIO.md)
```

---

## 📊 Detailed Task Breakdown

### Phase 1: Foundation & Infrastructure Setup (Day 1-1.5)

#### Task 1.1: Research pi Architecture Deep-Dive
**Depends on:** None  
**Estimated Time:** 2 hours  
**Description:** Deep research into pi extension and skill systems, API, and best practices

**Subtasks:**
- [ ] Read `/opt/homebrew/lib/node_modules/@mariozechner/pi-coding-agent/docs/extensions.md` completely
- [ ] Read `/opt/homebrew/lib/node_modules/@mariozechner/pi-coding-agent/docs/skills.md` completely
- [ ] Review `/opt/homebrew/lib/node_modules/@mariozechner/pi-coding-agent/examples/extensions/` examples
- [ ] Understand ExtensionAPI surface area (tools, commands, events)
- [ ] Document pi SDK patterns and constraints
- [ ] Identify pi skill limitations and workarounds

**Verification:**
- [ ] Can explain pi tool registration mechanism
- [ ] Can explain pi command registration and routing
- [ ] Can identify 3+ extension patterns from examples
- [ ] Can list pi skill discovery paths

**Output:** Research notes in `docs/PI-ARCHITECTURE.md`

---

#### Task 1.2: Analyze Existing FASE Agent Structure
**Depends on:** None  
**Estimated Time:** 2 hours  
**Description:** Analyze current agent files to understand structure for conversion

**Subtasks:**
- [ ] Read `agentes/fase-planejador.md`
- [ ] Read `agentes/fase-executor.md`
- [ ] Read `agentes/fase-verificador.md`
- [ ] Read `agentes/fase-pesquisador-fase.md`
- [ ] Read `agentes/fase-pesquisador-projeto.md`
- [ ] Extract YAML frontmatter patterns
- [ ] Extract step-by-step patterns
- [ ] Document agent capabilities and tool usage
- [ ] Map agent responsibilities to pi extension capabilities

**Verification:**
- [ ] Can list all unique tools used across 5 agents
- [ ] Can identify common workflow patterns
- [ ] Can map each agent's tasks to pi tools/commands
- [ ] Documented conversion strategy per agent

**Output:** Conversion strategy in `docs/PI-SKILL-CONVERSION-STRATEGY.md`

---

#### Task 1.3: Create Pi Provider Type Definitions
**Depends on:** Task 1.1  
**Estimated Time:** 1 hour  
**Description:** Define TypeScript types for pi provider integration

**Subtasks:**
- [ ] Create `src/providers/pi/types.ts` with skill/extension interfaces
- [ ] Define SkillMetadata interface (name, description, trigger conditions)
- [ ] Define ExtensionConfig interface (tools, commands, events)
- [ ] Define SkillContext interface (cwd, pi instance, phase state)
- [ ] Export types for use in converters

**Verification:**
- [ ] Types compile without errors
- [ ] Types exported properly
- [ ] Can instantiate all types with valid data

**Output:** `src/providers/pi/types.ts`

---

#### Task 1.4: Create Pi Provider Base Infrastructure
**Depends on:** Task 1.3  
**Estimated Time:** 1.5 hours  
**Description:** Set up base infrastructure for pi provider

**Subtasks:**
- [ ] Create `src/providers/pi/pi-provider.ts` base class
- [ ] Implement provider registration in `src/install/providers.ts`
- [ ] Add 'pi' to ProviderRuntime type union
- [ ] Add 'pi' to getSupportedProviders()
- [ ] Add getDirName('pi') returning '.pi-fase'
- [ ] Implement ProviderConverter interface for pi
- [ ] Create initial tool mapping (claude → pi)

**Verification:**
- [ ] 'pi' registered as valid provider
- [ ] getDirName('pi') works correctly
- [ ] getSupportedProviders() includes 'pi'
- [ ] ProviderConverter compiles and exports

**Output:** Updated `src/install/providers.ts`, new `src/providers/pi/pi-provider.ts`

---

### Phase 2: Skill Conversion Infrastructure (Day 1.5-2.5)

#### Task 2.1: Create Skill Converter Engine
**Depends on:** Task 1.2, Task 1.3  
**Estimated Time:** 3 hours  
**Description:** Build converter that transforms FASE agent markdown to pi skill format

**Subtasks:**
- [ ] Create `src/providers/pi/skill-converter.ts`
- [ ] Parse FASE agent YAML frontmatter
- [ ] Extract agent description, trigger conditions, capabilities
- [ ] Convert agent steps to pi skill steps
- [ ] Map agent tools to pi-compatible instructions
- [ ] Generate SKILL.md metadata correctly
- [ ] Handle cross-references to other agents
- [ ] Implement path replacements (.claude → .pi-fase)

**Verification:**
- [ ] Converter parses all 5 agent files without errors
- [ ] Generated SKILL.md files follow Agent Skills standard
- [ ] Tool references converted appropriately
- [ ] Skills are discoverable by pi

**Output:** `src/providers/pi/skill-converter.ts`

---

#### Task 2.2: Create Extension Generator
**Depends on:** Task 1.1, Task 1.3  
**Estimated Time:** 3 hours  
**Description:** Build generator for TypeScript extensions accompanying skills

**Subtasks:**
- [ ] Create `src/providers/pi/extension-generator.ts`
- [ ] Design extension factory pattern
- [ ] Generate custom tool definitions (e.g., plan-validator, execution-checker)
- [ ] Generate custom command registration (e.g., /fase:plan, /fase:execute)
- [ ] Generate UI component stubs for status displays
- [ ] Generate event handler stubs for monitoring
- [ ] Create template system for extension boilerplate

**Verification:**
- [ ] Generated extensions compile as valid TypeScript
- [ ] Extensions register tools without conflicts
- [ ] Extensions register commands with proper namespacing
- [ ] UI component types match pi ExtensionAPI

**Output:** `src/providers/pi/extension-generator.ts`

---

#### Task 2.3: Create Extension Template Library
**Depends on:** Task 2.2  
**Estimated Time:** 2 hours  
**Description:** Build reusable templates for extensions

**Subtasks:**
- [ ] Create `src/providers/pi/templates/extension-template.ts`
- [ ] Create `src/providers/pi/templates/tool-template.ts`
- [ ] Create `src/providers/pi/templates/command-template.ts`
- [ ] Create `src/providers/pi/templates/ui-component-template.ts`
- [ ] Create `src/providers/pi/templates/event-handler-template.ts`
- [ ] Document template variables and substitution system

**Verification:**
- [ ] All templates render with valid TypeScript
- [ ] Templates have clear variable markers
- [ ] Template substitution works correctly

**Output:** Templates in `src/providers/pi/templates/`

---

### Phase 3: Convert 5 Core FASE Agents (Day 2.5-5)

#### Task 3.1: Convert Planejador Agent to Pi Skill + Extension
**Depends on:** Task 2.1, Task 2.2  
**Estimated Time:** 5 hours  
**Description:** Convert Planejador agent with interactive plan visualization

**Subtasks:**
- [ ] Convert `agentes/fase-planejador.md` to `.pi/skills/fase-planejador/SKILL.md`
- [ ] Generate `.pi/skills/fase-planejador/extension.ts`
- [ ] Implement custom tools:
  - [ ] `plan-validator` - Validates plan structure
  - [ ] `dependency-analyzer` - Analyzes task dependencies
  - [ ] `feasibility-checker` - Checks plan feasibility
- [ ] Implement custom commands:
  - [ ] `/fase:plan-analyze` - Analyze task breakdown
  - [ ] `/fase:plan-validate` - Validate completeness
  - [ ] `/fase:plan-export` - Export plan format
- [ ] Implement UI components:
  - [ ] Plan tree visualization
  - [ ] Dependency graph display
  - [ ] Task timeline view
- [ ] Test skill invocation in pi

**Verification:**
- [ ] Skill loads without errors in pi
- [ ] Extension tools callable from pi
- [ ] Extension commands available via `/` prefix
- [ ] UI components render correctly
- [ ] Agent capabilities preserved in pi context

**Output:** 
- `.pi/skills/fase-planejador/SKILL.md`
- `.pi/skills/fase-planejador/extension.ts`

---

#### Task 3.2: Convert Executor Agent to Pi Skill + Extension
**Depends on:** Task 2.1, Task 2.2  
**Estimated Time:** 5 hours  
**Description:** Convert Executor agent with execution monitoring

**Subtasks:**
- [ ] Convert `agentes/fase-executor.md` to `.pi/skills/fase-executor/SKILL.md`
- [ ] Generate `.pi/skills/fase-executor/extension.ts`
- [ ] Implement custom tools:
  - [ ] `execute-plan-task` - Execute individual plan task
  - [ ] `checkpoint-save` - Save execution checkpoint
  - [ ] `deviation-handler` - Handle plan deviations
  - [ ] `commit-tracker` - Track git commits
- [ ] Implement custom commands:
  - [ ] `/fase:execute-step` - Execute current task
  - [ ] `/fase:execute-plan` - Run full plan
  - [ ] `/fase:checkpoint-list` - List available checkpoints
  - [ ] `/fase:rollback` - Rollback to checkpoint
- [ ] Implement UI components:
  - [ ] Execution progress bar
  - [ ] Current task indicator
  - [ ] Checkpoint timeline
  - [ ] Deviation alert display
- [ ] Test execution workflow in pi

**Verification:**
- [ ] Skill loads without errors in pi
- [ ] Can execute tasks from pi interface
- [ ] Checkpoints saved and retrievable
- [ ] Progress visualization updates in real-time
- [ ] Deviation handling works correctly

**Output:**
- `.pi/skills/fase-executor/SKILL.md`
- `.pi/skills/fase-executor/extension.ts`

---

#### Task 3.3: Convert Verificador Agent to Pi Skill + Extension
**Depends on:** Task 2.1, Task 2.2  
**Estimated Time:** 4 hours  
**Description:** Convert Verificador agent with quality verification

**Subtasks:**
- [ ] Convert `agentes/fase-verificador.md` to `.pi/skills/fase-verificador/SKILL.md`
- [ ] Generate `.pi/skills/fase-verificador/extension.ts`
- [ ] Implement custom tools:
  - [ ] `quality-checker` - Check code quality metrics
  - [ ] `test-coverage-analyzer` - Analyze test coverage
  - [ ] `spec-validator` - Validate spec adherence
  - [ ] `doc-completeness-checker` - Check documentation
- [ ] Implement custom commands:
  - [ ] `/fase:verify-quality` - Run quality checks
  - [ ] `/fase:verify-tests` - Check test coverage
  - [ ] `/fase:verify-specs` - Verify specifications
  - [ ] `/fase:verify-docs` - Verify documentation
- [ ] Implement UI components:
  - [ ] Quality metrics dashboard
  - [ ] Test coverage report
  - [ ] Issue severity indicators
  - [ ] Verification checklist
- [ ] Test verification workflow in pi

**Verification:**
- [ ] Skill loads without errors in pi
- [ ] Quality checks executable from pi
- [ ] Verification reports generated correctly
- [ ] Dashboard displays metrics appropriately

**Output:**
- `.pi/skills/fase-verificador/SKILL.md`
- `.pi/skills/fase-verificador/extension.ts`

---

#### Task 3.4: Convert Pesquisador FASE to Pi Skill + Extension
**Depends on:** Task 2.1, Task 2.2  
**Estimated Time:** 3 hours  
**Description:** Convert FASE research agent

**Subtasks:**
- [ ] Convert `agentes/fase-pesquisador-fase.md` to `.pi/skills/fase-pesquisador-fase/SKILL.md`
- [ ] Generate `.pi/skills/fase-pesquisador-fase/extension.ts`
- [ ] Implement custom tools:
  - [ ] `framework-knowledge-search` - Search FASE documentation
  - [ ] `pattern-finder` - Find FASE patterns
  - [ ] `capability-explorer` - Explore agent capabilities
  - [ ] `best-practice-fetcher` - Get best practices
- [ ] Implement custom commands:
  - [ ] `/fase:research-capability` - Research feature
  - [ ] `/fase:search-pattern` - Search patterns
  - [ ] `/fase:get-best-practice` - Get best practice
- [ ] Implement UI components:
  - [ ] Research results display
  - [ ] Pattern browser
  - [ ] Capability matrix

**Verification:**
- [ ] Skill loads without errors in pi
- [ ] Research tools callable
- [ ] Pattern browser functional

**Output:**
- `.pi/skills/fase-pesquisador-fase/SKILL.md`
- `.pi/skills/fase-pesquisador-fase/extension.ts`

---

#### Task 3.5: Convert Pesquisador de Projeto to Pi Skill + Extension
**Depends on:** Task 2.1, Task 2.2  
**Estimated Time:** 3 hours  
**Description:** Convert project research agent

**Subtasks:**
- [ ] Convert `agentes/fase-pesquisador-projeto.md` to `.pi/skills/fase-pesquisador-projeto/SKILL.md`
- [ ] Generate `.pi/skills/fase-pesquisador-projeto/extension.ts`
- [ ] Implement custom tools:
  - [ ] `project-structure-analyzer` - Analyze project structure
  - [ ] `dependency-mapper` - Map dependencies
  - [ ] `architecture-analyzer` - Analyze architecture
  - [ ] `convention-finder` - Find project conventions
- [ ] Implement custom commands:
  - [ ] `/fase:analyze-project` - Analyze project
  - [ ] `/fase:map-dependencies` - Map dependencies
  - [ ] `/fase:analyze-architecture` - Analyze architecture
- [ ] Implement UI components:
  - [ ] Project tree visualization
  - [ ] Dependency graph
  - [ ] Architecture overview

**Verification:**
- [ ] Skill loads without errors in pi
- [ ] Project analysis tools work
- [ ] Visualizations display correctly

**Output:**
- `.pi/skills/fase-pesquisador-projeto/SKILL.md`
- `.pi/skills/fase-pesquisador-projeto/extension.ts`

---

### Phase 4: Test Infrastructure & Coverage (Day 5-6)

#### Task 4.1: Create Unit Tests for Converters
**Depends on:** Task 2.1, Task 2.2  
**Estimated Time:** 2 hours  
**Description:** Unit tests for skill and extension converters

**Subtasks:**
- [ ] Create `test/providers/pi/skill-converter.test.cjs`
- [ ] Test YAML frontmatter parsing
- [ ] Test step conversion to pi skill format
- [ ] Test tool mapping accuracy
- [ ] Test path replacement correctness
- [ ] Test error handling for malformed input
- [ ] Create `test/providers/pi/extension-generator.test.cjs`
- [ ] Test tool generation
- [ ] Test command registration
- [ ] Test event handler creation
- [ ] Test namespace collision prevention

**Verification:**
- [ ] All converter tests pass
- [ ] >80% code coverage for converters
- [ ] Edge cases handled properly

**Output:** Test files in `test/providers/pi/`

---

#### Task 4.2: Create Integration Tests for Skills
**Depends on:** Task 3.1-3.5, Task 4.1  
**Estimated Time:** 3 hours  
**Description:** Integration tests for skills working with pi

**Subtasks:**
- [ ] Create `test/providers/pi/skills-integration.test.cjs`
- [ ] Test each skill loads in pi without errors
- [ ] Test skill discovery mechanism
- [ ] Test tool invocation from pi
- [ ] Test command registration in pi
- [ ] Test UI component rendering
- [ ] Test skills working together
- [ ] Test event handlers firing correctly
- [ ] Test context passing between skills

**Verification:**
- [ ] All integration tests pass
- [ ] Skills discoverable by pi
- [ ] No tool/command conflicts
- [ ] UI renders without errors

**Output:** Integration test suite

---

#### Task 4.3: Create Manual Test Scenarios
**Depends on:** Task 3.1-3.5  
**Estimated Time:** 2 hours  
**Description:** Document manual testing procedures

**Subtasks:**
- [ ] Create `docs/PI-MANUAL-TEST-SCENARIOS.md`
- [ ] Document Planejador skill interactive walkthrough
- [ ] Document Executor skill execution scenario
- [ ] Document Verificador skill verification flow
- [ ] Document Pesquisador FASE research workflow
- [ ] Document Pesquisador de Projeto project analysis
- [ ] Document cross-skill workflows
- [ ] Document error scenarios and recovery

**Verification:**
- [ ] All scenarios documented clearly
- [ ] Easy for others to reproduce
- [ ] Covers happy paths and edge cases

**Output:** `docs/PI-MANUAL-TEST-SCENARIOS.md`

---

#### Task 4.4: Execute Manual Testing & Bug Fixes
**Depends on:** Task 4.2, Task 4.3  
**Estimated Time:** 4 hours  
**Description:** Run manual tests and fix bugs found

**Subtasks:**
- [ ] Execute all scenarios in `docs/PI-MANUAL-TEST-SCENARIOS.md`
- [ ] Document all bugs/issues found
- [ ] Fix critical bugs blocking functionality
- [ ] Fix UI rendering issues
- [ ] Verify fixes don't break other skills
- [ ] Performance test interactive features
- [ ] Test on different terminal emulators if possible

**Verification:**
- [ ] All manual test scenarios pass
- [ ] No blocker bugs remaining
- [ ] UI responsive and stable
- [ ] Skills work smoothly together

**Output:** Bug fix commits

---

### Phase 5: Documentation & Finalization (Day 6-7)

#### Task 5.1: Create Pi Provider Documentation
**Depends on:** All Previous Tasks  
**Estimated Time:** 2 hours  
**Description:** Document pi provider integration for developers

**Subtasks:**
- [ ] Create `docs/PI-PROVIDER-GUIDE.md`
- [ ] Document pi provider architecture
- [ ] Document skill structure and conversion process
- [ ] Document extension patterns used
- [ ] Document how to add new FASE agents as pi skills
- [ ] Document tool/command/UI conventions
- [ ] Document troubleshooting common issues
- [ ] Include code examples

**Verification:**
- [ ] Guide is complete and clear
- [ ] Examples are correct
- [ ] Developer can follow guide to create new skills

**Output:** `docs/PI-PROVIDER-GUIDE.md`

---

#### Task 5.2: Update AGENTS.md with Pi Provider Info
**Depends on:** Task 5.1  
**Estimated Time:** 1 hour  
**Description:** Update AGENTS.md to include pi provider information

**Subtasks:**
- [ ] Document pi as a supported provider
- [ ] Add pi provider entry to agent overview
- [ ] Document how agents work in pi context
- [ ] Add pi-specific commands and features
- [ ] Link to pi provider guide
- [ ] Update agent invocation instructions for pi users

**Verification:**
- [ ] AGENTS.md updated accurately
- [ ] Pi provider properly documented
- [ ] Users know how to use FASE agents in pi

**Output:** Updated `AGENTS.md`

---

#### Task 5.3: Create Example Pi Session
**Depends on:** Task 3.1-3.5  
**Estimated Time:** 1.5 hours  
**Description:** Document example pi session using FASE agents

**Subtasks:**
- [ ] Create `examples/pi-session-example.md`
- [ ] Document typical pi workflow with FASE agents
- [ ] Show skill invocation examples
- [ ] Show tool usage examples
- [ ] Show command examples
- [ ] Show multi-skill workflows
- [ ] Include screenshot/transcripts if possible

**Verification:**
- [ ] Example is realistic and useful
- [ ] All commands work as documented
- [ ] New users can follow example

**Output:** `examples/pi-session-example.md`

---

#### Task 5.4: Create Skill Installation Instructions
**Depends on:** Task 3.1-3.5  
**Estimated Time:** 1 hour  
**Description:** Document how to install FASE skills in pi

**Subtasks:**
- [ ] Create `docs/PI-SKILL-INSTALLATION.md`
- [ ] Document project-local skill installation
- [ ] Document skill discovery configuration
- [ ] Document skill loading from project
- [ ] Document pi package creation for skills
- [ ] Include step-by-step instructions
- [ ] Include troubleshooting section

**Verification:**
- [ ] Instructions are clear and complete
- [ ] Users can successfully install skills
- [ ] Skills load and work after installation

**Output:** `docs/PI-SKILL-INSTALLATION.md`

---

#### Task 5.5: Final Quality Review & Validation
**Depends on:** All Previous Tasks  
**Estimated Time:** 3 hours  
**Description:** Final review of all deliverables

**Subtasks:**
- [ ] Review all generated skill files
- [ ] Review all generated extension files
- [ ] Verify all tests pass
- [ ] Verify documentation completeness
- [ ] Run linting and formatting
- [ ] Verify no breaking changes to existing providers
- [ ] Cross-check against requirements from questions
- [ ] Verify backward compatibility

**Checklist:**
- [ ] All 5 skills converted and working
- [ ] All extensions compile and register
- [ ] All tests pass (unit, integration, manual)
- [ ] Documentation complete and accurate
- [ ] No regressions in existing providers
- [ ] Code follows FASE conventions
- [ ] Ready for pi package creation

**Verification:**
- [ ] 100% of deliverables complete
- [ ] All success criteria met
- [ ] No known bugs or issues
- [ ] Ready for release

**Output:** Final validation report

---

#### Task 5.6: Create Release Notes & Summary
**Depends on:** Task 5.5  
**Estimated Time:** 1 hour  
**Description:** Document what was delivered

**Subtasks:**
- [ ] Create `RELEASE-NOTES-PI-PROVIDER.md`
- [ ] Summarize what was implemented
- [ ] List all new files created
- [ ] Document new capabilities
- [ ] Document known limitations
- [ ] List future enhancements
- [ ] Link to relevant documentation
- [ ] Acknowledge contributors/research

**Verification:**
- [ ] Release notes clear and complete
- [ ] All changes summarized
- [ ] Ready for communication to team

**Output:** `RELEASE-NOTES-PI-PROVIDER.md`

---

## 🔗 Task Dependencies

```
1.1 Research pi Architecture
1.2 Analyze FASE Agents
1.3 Create Type Definitions
    ├── 2.1 Skill Converter Engine
    └── 2.2 Extension Generator
        ├── 2.3 Extension Templates
        └── 3.1-3.5 Agent Conversions
            ├── 4.1 Unit Tests
            ├── 4.2 Integration Tests
            │   └── 4.3 Manual Test Scenarios
            │       └── 4.4 Manual Testing
            └── 5.1-5.6 Documentation & Finalization

1.4 Pi Provider Base Infrastructure
    └── All other tasks can proceed in parallel
```

---

## 📅 Timeline

### Day 1-1.5: Foundation (5 tasks)
- Task 1.1: Research pi Architecture (2h)
- Task 1.2: Analyze FASE Agents (2h)
- Task 1.3: Create Type Definitions (1h)
- Task 1.4: Pi Provider Infrastructure (1.5h)

**Checkpoint:** Foundation complete, ready for converters

### Day 1.5-2.5: Converters (3 tasks)
- Task 2.1: Skill Converter Engine (3h)
- Task 2.2: Extension Generator (3h)
- Task 2.3: Extension Templates (2h)

**Checkpoint:** Converter infrastructure ready

### Day 2.5-5: Agent Conversions (5 tasks - Parallel)
- Task 3.1: Planejador Conversion (5h)
- Task 3.2: Executor Conversion (5h)
- Task 3.3: Verificador Conversion (4h)
- Task 3.4: Pesquisador FASE Conversion (3h)
- Task 3.5: Pesquisador Projeto Conversion (3h)

**Checkpoint:** All 5 agents converted

### Day 5-6: Testing (4 tasks)
- Task 4.1: Unit Tests (2h)
- Task 4.2: Integration Tests (3h)
- Task 4.3: Manual Test Scenarios (2h)
- Task 4.4: Manual Testing & Fixes (4h)

**Checkpoint:** All tests passing, bugs fixed

### Day 6-7: Documentation & Release (6 tasks)
- Task 5.1: Pi Provider Documentation (2h)
- Task 5.2: Update AGENTS.md (1h)
- Task 5.3: Example Session (1.5h)
- Task 5.4: Installation Instructions (1h)
- Task 5.5: Final Quality Review (3h)
- Task 5.6: Release Notes (1h)

**Checkpoint:** Ready for release

---

## ✅ Backward Verification

### Verification Gates

**After Phase 1 (Foundation):**
- [ ] Can describe pi extension/skill architecture
- [ ] Can identify tools needed by each agent
- [ ] Type definitions compile without errors
- [ ] 'pi' is recognized as valid provider

**After Phase 2 (Converters):**
- [ ] Skill converter processes all 5 agents without errors
- [ ] Generated SKILL.md files follow Agent Skills standard
- [ ] Extension generator creates valid TypeScript
- [ ] Tool mapping prevents naming conflicts

**After Phase 3 (Conversions):**
- [ ] All 5 skills load in pi without errors
- [ ] Each skill's tools are callable
- [ ] Each skill's commands work via `/` prefix
- [ ] UI components render without errors
- [ ] Agent capabilities preserved

**After Phase 4 (Testing):**
- [ ] Unit test coverage >80%
- [ ] All integration tests pass
- [ ] Manual test scenarios completed successfully
- [ ] No critical bugs remaining

**After Phase 5 (Documentation):**
- [ ] Documentation is complete and accurate
- [ ] Examples work as documented
- [ ] Installation instructions are clear
- [ ] Developer guide enables new skill creation

**Final Verification:**
- ✅ All success criteria met
- ✅ All deliverables complete
- ✅ No regressions to existing providers
- ✅ Ready for pi package creation

---

## 📦 Deliverables Summary

### Code
- `src/providers/pi/types.ts` - Type definitions
- `src/providers/pi/pi-provider.ts` - Base provider
- `src/providers/pi/skill-converter.ts` - Skill converter
- `src/providers/pi/extension-generator.ts` - Extension generator
- `src/providers/pi/templates/` - Extension templates
- `.pi/skills/fase-planejador/` - Planejador skill + extension
- `.pi/skills/fase-executor/` - Executor skill + extension
- `.pi/skills/fase-verificador/` - Verificador skill + extension
- `.pi/skills/fase-pesquisador-fase/` - Pesquisador FASE skill + extension
- `.pi/skills/fase-pesquisador-projeto/` - Pesquisador Projeto skill + extension

### Tests
- `test/providers/pi/skill-converter.test.cjs` - Converter unit tests
- `test/providers/pi/extension-generator.test.cjs` - Generator unit tests
- `test/providers/pi/skills-integration.test.cjs` - Integration tests

### Documentation
- `docs/PI-ARCHITECTURE.md` - Research findings
- `docs/PI-SKILL-CONVERSION-STRATEGY.md` - Conversion strategy
- `docs/PI-PROVIDER-GUIDE.md` - Developer guide
- `docs/PI-MANUAL-TEST-SCENARIOS.md` - Manual test procedures
- `docs/PI-SKILL-INSTALLATION.md` - Installation instructions
- `examples/pi-session-example.md` - Example session
- `RELEASE-NOTES-PI-PROVIDER.md` - Release notes
- Updated `AGENTS.md` - Pi provider information

### Total Deliverables
- 5 Skills (SKILL.md files)
- 5 Extensions (TypeScript modules)
- 11 Documentation files
- 3 Test suites
- Updated provider infrastructure

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ with TypeScript
- Pi installed and working
- FASE project directory
- All 5 FASE agent files present

### Initial Setup
1. Create `.pi/skills/` directory
2. Install pi extensions SDK dependencies
3. Run Phase 1 tasks to establish foundation
4. Proceed with converter implementation

### Running the Plan
```bash
# Day 1-1.5: Foundation
npm run test -- test/providers/pi/types.test.cjs

# Day 1.5-2.5: Converters
npm run test -- test/providers/pi/skill-converter.test.cjs

# Day 2.5-5: Conversions
npm run build
pi --skill .pi/skills/fase-planejador

# Day 5-6: Testing
npm run test -- test/providers/pi/

# Day 6-7: Documentation Review
cat docs/PI-PROVIDER-GUIDE.md
```

---

## 📝 Notes

### Assumptions
1. Pi is already installed and configured in the project
2. All 5 FASE agent markdown files are accessible
3. FASE project follows standard Node.js/TypeScript conventions
4. Dev environment has necessary build tools
5. Timeline is aggressive but achievable with focused execution

### Constraints
- One-week timeline limits extensive refactoring
- Focus on core functionality first
- UI components are functional but may be basic initially
- Some advanced features deferred to Phase 2

### Risks & Mitigations
| Risk | Impact | Mitigation |
|------|--------|-----------|
| Pi API changes | High | Monitor pi releases, maintain adapter layer |
| Complex agent logic | Medium | Break into smaller tools/commands |
| Testing gaps | Medium | Thorough integration testing before release |
| Documentation inadequacy | Medium | Assign dedicated writer to docs phase |

### Success Metrics
- ✅ 5/5 agents converted to pi skills
- ✅ 5/5 extensions with tools, commands, UI
- ✅ All tests passing (>80% coverage)
- ✅ Documentation complete and reviewed
- ✅ No regressions to existing providers
- ✅ Skills discoverable and usable in pi

---

## 🤝 Team Notes

### Communication
- Daily standups on progress
- Immediate escalation for blockers
- Documentation review checkpoints
- Final validation before release

### Code Review Checklist
- [ ] TypeScript compiles without errors
- [ ] Tests pass locally and in CI
- [ ] No console errors or warnings
- [ ] Documentation is complete
- [ ] Follows FASE conventions
- [ ] Pi extension patterns respected

---

## 📞 Support

### Questions During Execution
- Refer to research in `docs/PI-ARCHITECTURE.md`
- Check `docs/PI-SKILL-CONVERSION-STRATEGY.md` for patterns
- Review pi official docs in `/opt/homebrew/lib/node_modules/@mariozechner/pi-coding-agent/docs/`

### Blockers
- Document issue with research, options, and recommendation
- Escalate for decision with context
- Continue parallel tasks if possible

---

**Plan Version:** 1.0  
**Last Updated:** 2026-05-01  
**Status:** Ready for Execution  
**Owner:** FASE Development Team  
**Reviewers:** [To be assigned]

---

## Next Steps

1. ✅ **Review & Approve** this plan
2. 🚀 **Start Phase 1** (Foundation)
3. 📊 **Track Progress** daily
4. ✔️ **Validate Checkpoints** at each phase end
5. 🎉 **Release** on 2026-05-07

**Ready to begin execution!**

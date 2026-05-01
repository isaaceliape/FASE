# FASE Pi Provider - Installation & Integration Guide

## System Requirements

- **Node.js:** 18.0 or higher
- **Pi:** Latest version
- **FASE:** 5.0 or higher
- **Operating System:** macOS, Linux, or Windows with WSL

---

## Installation

### Method 1: Automatic Installation

```bash
# Install pi provider
pi --install-provider fase

# Verify installation
pi --list-providers

# Should show: ✓ fase provider installed
```

### Method 2: Manual Installation

#### 1. Install Dependencies

```bash
cd /Users/isaaceliape/repos/FASE
npm install
```

#### 2. Register Provider

```bash
# Copy provider files to pi extensions directory
cp -r src/providers/pi ~/.pi/providers/pi

# Copy skills to pi skills directory
cp -r .pi/skills/* ~/.pi/skills/
```

#### 3. Verify Installation

```bash
# Check provider registration
npm test

# Should see: ✓ pi provider installed
```

#### 4. Load Skills

```bash
# Start pi session
pi

# Skills should be available
/skills list

# Look for:
- fase-planejador
- fase-executor
- fase-verificador
- fase-pesquisador-fase
- fase-pesquisador-projeto
```

---

## Verification

### Installation Check

Run the verification script:

```bash
npm run verify-install
```

Should show:
```
✓ Pi provider files present
✓ Skills directory exists
✓ All 5 agent skills found
✓ All extensions compile
✓ Provider registered
✓ Skills accessible in pi
```

### Functional Check

```bash
# Start pi session
pi

# Test Planejador
/fase:planejador help

# Should display:
"FASE Planejador Skill - Planning agent for breaking
 down requirements into executable tasks"

# Test command
/fase:planejador

# Should respond with planning interface ready
```

---

## Configuration

### Environment Variables

Optional settings in `.env`:

```bash
# FASE Configuration
FASE_DEBUG=true              # Enable debug logging
FASE_VERBOSE=false           # Verbose output
FASE_PROVIDER_PATH=~/.pi/providers/pi
FASE_SKILLS_PATH=~/.pi/skills
FASE_WORKDIR=.               # Working directory for plans
```

### Provider Configuration

File: `~/.pi/provider-config.json`

```json
{
  "fase": {
    "enabled": true,
    "version": "1.0.0",
    "skills": [
      "fase-planejador",
      "fase-executor",
      "fase-verificador",
      "fase-pesquisador-fase",
      "fase-pesquisador-projeto"
    ],
    "settings": {
      "auto_checkpoints": true,
      "checkpoint_interval": 5,
      "max_retries": 3,
      "timeout_ms": 30000
    }
  }
}
```

---

## Integration Points

### 1. Pi Session Initialization

When pi starts with FASE provider:

```
session_start
  ├─ Load all 5 agent skills
  ├─ Register tools (16 total)
  ├─ Register commands (10 total)
  ├─ Initialize event handlers
  └─ Notify user: "FASE agents ready"
```

### 2. Tool Invocation Flow

```
User requests tool
  ↓
LLM selects tool (guided by skill)
  ↓
pi.on("tool_call") event fires
  ├─ Pre-validate parameters
  ├─ Check preconditions
  └─ Allow/block execution
  
Tool executes
  ├─ onUpdate() for progress
  ├─ Try/catch error handling
  └─ Return results
  
pi.on("tool_result") event fires
  ├─ Post-process results
  ├─ Update state
  └─ Notify UI
```

### 3. Event-Driven Coordination

FASE workflows use pi events:

```
Planning Phase:
  session_start → Load Planejador
  agent_start → Initialize planning
  tool_call → Validate requirements
  tool_result → Create PLANO.md
  agent_end → Planning complete

Execution Phase:
  agent_start → Initialize executor
  tool_call → Start task
  tool_result → Checkpoint progress
  agent_end → Phase complete

Verification Phase:
  agent_start → Initialize verifier
  tool_call → Run checks
  tool_result → Report findings
  agent_end → Verification complete
```

---

## Troubleshooting

### Issue: Skills Not Loading

**Symptom:** `/skills list` doesn't show FASE skills

**Solutions:**
1. Verify installation:
   ```bash
   ls -la ~/.pi/skills/fase-*
   ```

2. Check permissions:
   ```bash
   chmod 755 ~/.pi/skills/fase-*/*
   ```

3. Restart pi:
   ```bash
   pi --restart
   ```

### Issue: Commands Not Responding

**Symptom:** `/fase:planejador` shows error

**Solutions:**
1. Verify extension is loaded:
   ```bash
   npm test test/providers/pi/phase4-*.test.cjs
   ```

2. Check for syntax errors:
   ```bash
   npx tsc --noEmit .pi/skills/*/extension.ts
   ```

3. Review pi logs:
   ```bash
   tail -f ~/.pi/logs/pi.log
   ```

### Issue: Tools Timing Out

**Symptom:** Tool calls hang or timeout

**Solutions:**
1. Increase timeout in config:
   ```json
   {
     "fase": {
       "settings": {
         "timeout_ms": 60000
       }
     }
   }
   ```

2. Check system resources:
   ```bash
   top -n 1 | grep node
   ```

3. Review tool implementation for blocking calls

### Issue: Permission Denied

**Symptom:** "Permission denied" when installing

**Solutions:**
1. Fix directory permissions:
   ```bash
   sudo chown -R $USER ~/.pi
   chmod -R u+w ~/.pi
   ```

2. Or use user-level installation:
   ```bash
   mkdir -p ~/.pi/skills
   cp -r .pi/skills/* ~/.pi/skills/
   ```

### Issue: Module Not Found

**Symptom:** "Cannot find module 'typebox'"

**Solutions:**
1. Install dependencies:
   ```bash
   npm install
   ```

2. Verify installation:
   ```bash
   npm ls typebox
   ```

3. Build TypeScript:
   ```bash
   npm run build
   ```

---

## Uninstallation

### Method 1: Automatic

```bash
pi --uninstall-provider fase

# Verify removal
pi --list-providers
# Should NOT show 'fase'
```

### Method 2: Manual

```bash
# Remove provider files
rm -rf ~/.pi/providers/pi

# Remove skills
rm -rf ~/.pi/skills/fase-*

# Remove configuration
rm ~/.pi/provider-config.json

# Verify removal
ls ~/.pi/skills/fase-* 2>/dev/null || echo "Removed"
```

---

## Update Instructions

### Updating Skills

```bash
# Pull latest changes
cd /Users/isaaceliape/repos/FASE
git pull

# Reinstall skills
npm run install:skills

# Verify update
npm test
```

### Checking Version

```bash
# Show installed version
pi --provider-version fase

# Show latest available version
npm view @mariozechner/pi-coding-agent version
```

---

## Development Integration

### Setting Up Development Environment

```bash
# Clone repository
git clone https://github.com/isaaceliape/FASE.git
cd FASE

# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Start development
npm run dev
```

### Development Workflow

1. **Make changes** to agent skills or extensions
2. **Run tests** to verify
   ```bash
   npm test test/providers/pi/
   ```
3. **Reload skills** in pi
   ```bash
   pi --reload-skills
   ```
4. **Test in pi session**
   ```bash
   pi
   /fase:planejador help
   ```
5. **Commit changes**
   ```bash
   git add .
   git commit -m "feat: ..."
   git push
   ```

---

## Advanced Configuration

### Custom Tool Implementation

To add a custom tool to an agent:

```typescript
// In .pi/skills/fase-agent/extension.ts

pi.registerTool({
  name: "fase_custom_tool",
  description: "My custom tool",
  parameters: Type.Object({
    param1: Type.String(),
  }),
  async execute(toolCallId, params, signal, onUpdate, ctx) {
    // TODO: Implement
  },
});
```

### Custom Command

```typescript
pi.registerCommand("fase:custom", {
  description: "My custom command",
  handler: async (args, ctx) => {
    // TODO: Implement
  },
});
```

### Event Handler

```typescript
pi.on("custom_event", async (event, ctx) => {
  // TODO: Handle event
});
```

---

## Performance Tuning

### Optimize for Speed

```json
{
  "fase": {
    "settings": {
      "cache_results": true,
      "parallel_execution": true,
      "early_exit": true
    }
  }
}
```

### Optimize for Reliability

```json
{
  "fase": {
    "settings": {
      "auto_checkpoints": true,
      "retry_failed_tasks": true,
      "rollback_on_error": true
    }
  }
}
```

### Memory Usage

```json
{
  "fase": {
    "settings": {
      "max_history_size": 100,
      "cleanup_intervals": true,
      "streaming_output": true
    }
  }
}
```

---

## Monitoring

### Health Check

```bash
# Check all components
npm run health-check

# Output:
✓ Provider: OK
✓ Skills: OK (5/5 loaded)
✓ Tools: OK (16 registered)
✓ Commands: OK (10 registered)
✓ Performance: OK (avg 245ms)
```

### Logs

View pi logs:
```bash
tail -f ~/.pi/logs/pi.log | grep "fase"
```

Monitor tool execution:
```bash
tail -f ~/.pi/logs/tools.log
```

### Metrics

```bash
# Show usage statistics
npm run metrics

# Output:
Skills loaded: 5
Tools registered: 16
Commands registered: 10
Avg tool response: 245ms
Errors (24h): 0
```

---

## Getting Support

### Documentation
- **Developer Guide:** `docs/PI-PROVIDER-DEVELOPER-GUIDE.md`
- **User Guide:** `docs/FASE-IN-PI-USER-GUIDE.md`
- **Architecture:** `docs/PI-ARCHITECTURE.md`

### Testing
- **Unit Tests:** `npm test`
- **Integration Tests:** `npm run test:integration`
- **Manual Tests:** `pi --test`

### Issues
1. Check logs: `~/.pi/logs/pi.log`
2. Run diagnostics: `npm run diagnose`
3. File issue: Include error output and logs

### Community
- Discussions: See `GITHUB_DISCUSSIONS` link
- Issues: File on GitHub
- Contributing: See `CONTRIBUTING.md`

---

**Version:** 1.0.0  
**Last Updated:** 2026-05-01  
**Status:** Production Ready  
**Support:** Community-driven

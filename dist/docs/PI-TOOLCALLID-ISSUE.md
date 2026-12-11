# Pi Tool Call ID Issue - Investigation Report

## Problem

The Pi coding agent is generating tool call IDs that don't match the Anthropic API pattern `^[a-zA-Z0-9_-]+$`, causing API validation errors:

```
Error: 400 messages.20.content.3.tool_use.id: String should match pattern '^[a-zA-Z0-9_-]+$'
```

## Root Cause Analysis

### Where the Error Occurs

1. **Pi generates a tool call ID** (e.g., `call_abc123:def456` or similar with colons)
2. **Pi sends this ID to Anthropic API** in the messages array
3. **Anthropic API rejects** the request because the ID contains invalid characters
4. **Error is returned** before any FASE extension code runs

### Why FASE Sanitization Doesn't Fix It

The sanitization added to FASE extensions sanitizes the `toolCallId` parameter received by the `execute()` function. However:

- The error happens **before** `execute()` is called
- The error is in the **request** to Anthropic, not the response
- Pi generates the ID internally and sends it to the API
- By the time FASE code runs, the API call has already failed

### Evidence

Looking at the error pattern `messages.20.content.3.tool_use.id`:
- This is in the **request messages array** being sent TO Anthropic
- Position 20 in messages, content item 3, contains a tool_use block
- The `id` field in that tool_use block has invalid characters

## Workaround Options

### Option 1: Report to Pi Maintainer (Recommended)

This is a bug in Pi's ID generation. The fix should be in Pi core.

**Report to:** Mario Zechner (@mariozechner)
**Repository:** https://github.com/mariozechner/pi-coding-agent
**Issue:** Tool call IDs must match `^[a-zA-Z0-9_-]+$` pattern for Anthropic API

### Option 2: Local Patch (Temporary)

If you have access to Pi's source code, patch the ID generation:

```javascript
// In Pi's tool call ID generation code
const toolCallId = generateId().replace(/[^a-zA-Z0-9_-]/g, '_');
```

### Option 3: Intercept API Calls (Complex)

Create a middleware that intercepts API calls and sanitizes tool_use IDs before sending:

```javascript
// Hypothetical middleware
function sanitizeToolUseIds(messages) {
  return messages.map(msg => {
    if (msg.content) {
      msg.content = msg.content.map(item => {
        if (item.type === 'tool_use') {
          item.id = item.id.replace(/[^a-zA-Z0-9_-]/g, '_');
        }
        return item;
      });
    }
    return msg;
  });
}
```

### Option 4: Disable Tool Use (Not Recommended)

Don't use tools in Pi sessions, but this defeats the purpose of FASE integration.

## Current Status in FASE

### What FASE Has Done

1. ✅ Added `sanitizeToolCallId()` function in `src/providers/pi/types.ts`
2. ✅ Added sanitization to all extension templates
3. ✅ Added sanitization to all 13 generated extensions
4. ✅ Documented the issue

### Why It Doesn't Solve the Problem

The FASE sanitization happens **inside** the tool execution, but the API error happens **before** execution starts. The flow is:

```
1. Pi generates tool call ID (may contain invalid chars)
2. Pi builds message with tool_use block
3. Pi sends to Anthropic API ❌ ERROR HERE
4. Anthropic processes request
5. Pi calls extension.execute(toolCallId, ...) ✅ FASE sanitizes here
```

## Recommended Fix

### For Pi Maintainer

The fix should be in Pi's tool call ID generation. In Pi's source code, wherever tool call IDs are generated:

```typescript
// Before (problematic)
const toolCallId = `call_${uuidv4()}`; // Might produce call_abc:def

// After (fixed)
const toolCallId = `call_${uuidv4()}`.replace(/[^a-zA-Z0-9_-]/g, '_');
// Or use a UUID library that produces valid IDs
```

### For FASE Users

Until Pi is fixed:

1. **Report the issue** to Pi maintainer
2. **Avoid long-running sessions** (error seems to happen after message 20+)
3. **Restart Pi** when you see the error
4. **Monitor** for Pi updates that fix this

## Tracking

- **FASE Issue:** toolCallId sanitization implemented in extensions
- **Upstream Issue:** Need to report to pi-coding-agent repository
- **Workaround:** None available in FASE (requires Pi fix)

## References

- Anthropic API Documentation: https://docs.anthropic.com/
- Pi Coding Agent: https://github.com/mariozechner/pi-coding-agent
- FASE Pi Provider: `docs/PI-PROVIDER-DEVELOPER-GUIDE.md`

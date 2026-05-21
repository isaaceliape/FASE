/**
 * Pi Provider Types for FASE Integration
 *
 * Defines TypeScript interfaces for converting FASE agents to pi skills and extensions.
 * These types guide the skill converter and extension generator.
 *
 * @module providers/pi/types
 */
/**
 * Sanitize tool call ID to match Anthropic API pattern: ^[a-zA-Z0-9_-]+$
 *
 * The pi agent may generate tool call IDs with invalid characters (like colons)
 * that cause the Anthropic API to reject the request with:
 * "messages.X.content.Y.tool_use.id: String should match pattern '^[a-zA-Z0-9_-]+$'"
 *
 * This function replaces any invalid characters with underscores.
 *
 * @param toolCallId - The original tool call ID from pi agent
 * @returns Sanitized ID that matches the Anthropic API pattern
 *
 * @example
 * sanitizeToolCallId("call_abc:123") // returns "call_abc_123"
 * sanitizeToolCallId("tool-use-123") // returns "tool-use-123" (unchanged)
 */
export function sanitizeToolCallId(toolCallId) {
    // Replace any character that is NOT alphanumeric, underscore, or hyphen
    return toolCallId.replace(/[^a-zA-Z0-9_-]/g, '_');
}
//# sourceMappingURL=types.js.map
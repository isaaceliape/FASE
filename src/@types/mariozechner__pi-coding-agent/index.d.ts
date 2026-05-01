/**
 * Type stubs for @mariozechner/pi-coding-agent
 *
 * These minimal stubs allow the FASE provider infrastructure to compile
 * without requiring the pi package as a direct npm dependency. The actual
 * types are only needed at runtime when pi is installed.
 */

export interface ExtensionAPI {
  registerTool(tool: RegisteredTool): void;
  registerCommand(command: RegisteredCommand): void;
  registerWidget?(id: string, options: { render: (data: any) => string }): void;
  showWidget(options: ExtensionWidgetOptions): void;
  hideWidget(widgetId: string): void;
  onEvent(event: string, handler: (...args: unknown[]) => void): void;
}

export interface RegisteredTool {
  name: string;
  label: string;
  description: string;
  promptSnippet?: string;
  promptGuidelines?: string[];
  parametersSchema?: Record<string, unknown>;
  execute(
    toolCallId: string,
    params: Record<string, unknown>,
    signal: AbortSignal,
    onUpdate: (update: unknown) => void,
    ctx: unknown
  ): Promise<unknown>;
}

export interface RegisteredCommand {
  name: string;
  description: string;
  handler(context: ExtensionCommandContext): Promise<void>;
}

export interface ExtensionCommandContext {
  args: string[];
  actions: ExtensionCommandContextActions;
}

export interface ExtensionCommandContextActions {
  insertText(text: string): void;
  submitPrompt(prompt: string): void;
}

export interface ExtensionWidgetOptions {
  id: string;
  placement: WidgetPlacement;
  render(): string;
}

export type WidgetPlacement = 'top' | 'bottom' | 'sidebar' | 'overlay';

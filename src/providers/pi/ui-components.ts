/**
 * FASE UI Component Library
 * Advanced UI components for agent visualization and interaction
 */

import type { ExtensionAPI } from '../../@types/mariozechner__pi-coding-agent/index.js';

// ============================================================================
// Progress Components
// ============================================================================

export interface TaskProgress {
  current: number;
  total: number;
  label: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  estimatedTime?: number;
}

export function renderProgressBar(progress: TaskProgress): string {
  const percentage = Math.round((progress.current / progress.total) * 100);
  const filled = Math.round((percentage / 100) * 20);
  const empty = 20 - filled;

  const bar = '█'.repeat(filled) + '░'.repeat(empty);
  const statusIcon = {
    pending: '⏳',
    running: '▶️',
    completed: '✅',
    failed: '❌',
  }[progress.status];

  return `${statusIcon} [${bar}] ${percentage}% ${progress.label}`;
}

export function renderMultiTaskProgress(tasks: TaskProgress[]): string {
  return tasks.map(renderProgressBar).join('\n');
}

// ============================================================================
// Status Dashboard
// ============================================================================

export interface AgentStatus {
  name: string;
  state: 'idle' | 'running' | 'paused' | 'error';
  currentTask?: string;
  progress: number;
  startTime?: Date;
  estimatedEnd?: Date;
}

export function renderStatusDashboard(agents: AgentStatus[]): string {
  const header =
    '┌─────────────────────────────────────────────────────────┐\n' +
    '│                    FASE AGENT DASHBOARD                  │\n' +
    '├──────────────┬──────────┬──────────────────┬────────────┤\n' +
    '│ Agent        │ Status   │ Current Task     │ Progress   │\n' +
    '├──────────────┼──────────┼──────────────────┼────────────┤';

  const rows = agents
    .map((agent) => {
      const stateIcon = {
        idle: '⚪',
        running: '🟢',
        paused: '🟡',
        error: '🔴',
      }[agent.state];

      const task = agent.currentTask?.substring(0, 16).padEnd(16) || '-'.repeat(16);
      const progress = `${agent.progress}%`.padStart(4);

      return `│ ${agent.name.padEnd(12)} │ ${stateIcon} ${agent.state.padEnd(6)} │ ${task} │ ${progress.padEnd(8)} │`;
    })
    .join('\n');

  const footer = '└──────────────┴──────────┴──────────────────┴────────────┘';

  return [header, rows, footer].join('\n');
}

// ============================================================================
// Dependency Graph Visualization
// ============================================================================

export interface DependencyNode {
  id: string;
  label: string;
  status: 'pending' | 'ready' | 'running' | 'completed' | 'blocked';
  dependencies: string[];
}

export function renderDependencyGraph(nodes: DependencyNode[]): string {
  const statusIcons = {
    pending: '○',
    ready: '◐',
    running: '◉',
    completed: '✓',
    blocked: '✗',
  };

  const buildTree = (nodeId: string, level: number = 0): string => {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return '';

    const indent = '  '.repeat(level);
    const icon = statusIcons[node.status];
    const line = `${indent}${icon} ${node.label}`;

    const children = nodes
      .filter((n) => n.dependencies.includes(nodeId))
      .map((n) => buildTree(n.id, level + 1))
      .filter(Boolean)
      .join('\n');

    return children ? `${line}\n${children}` : line;
  };

  const roots = nodes.filter((n) => n.dependencies.length === 0);
  return roots.map((r) => buildTree(r.id)).join('\n\n');
}

// ============================================================================
// Timeline Visualization
// ============================================================================

export interface TimelineEvent {
  timestamp: Date;
  agent: string;
  event: string;
  type: 'start' | 'complete' | 'error' | 'checkpoint';
  details?: string;
}

export function renderTimeline(events: TimelineEvent[]): string {
  const sorted = events.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

  const typeIcons = {
    start: '▶️',
    complete: '✅',
    error: '❌',
    checkpoint: '💾',
  };

  const lines = sorted.map((e) => {
    const time = e.timestamp.toLocaleTimeString();
    const icon = typeIcons[e.type];
    const detail = e.details ? ` - ${e.details}` : '';
    return `[${time}] ${icon} ${e.agent}: ${e.event}${detail}`;
  });

  return lines.join('\n');
}

// ============================================================================
// Statistics Dashboard
// ============================================================================

export interface ExecutionStats {
  totalTasks: number;
  completedTasks: number;
  failedTasks: number;
  averageDuration: number;
  successRate: number;
  activeAgents: number;
  totalDuration: number;
}

export function renderStatistics(stats: ExecutionStats): string {
  const successBar =
    '█'.repeat(Math.round(stats.successRate / 5)) +
    '░'.repeat(20 - Math.round(stats.successRate / 5));

  return `Stats: ${stats.completedTasks}/${stats.totalTasks} [${successBar}] ${stats.successRate.toFixed(1)}%`;
}

// ============================================================================
// Widget Registration for Pi
// ============================================================================

export function registerUIWidgets(pi: ExtensionAPI) {
  // Progress widget
  pi.registerWidget?.('fase-progress', {
    render: (data: TaskProgress) => renderProgressBar(data),
  });

  // Dashboard widget
  pi.registerWidget?.('fase-dashboard', {
    render: (data: AgentStatus[]) => renderStatusDashboard(data),
  });

  // Timeline widget
  pi.registerWidget?.('fase-timeline', {
    render: (data: TimelineEvent[]) => renderTimeline(data),
  });

  // Stats widget
  pi.registerWidget?.('fase-stats', {
    render: (data: ExecutionStats) => renderStatistics(data),
  });
}

export default {
  renderProgressBar,
  renderMultiTaskProgress,
  renderStatusDashboard,
  renderDependencyGraph,
  renderTimeline,
  renderStatistics,
  registerUIWidgets,
};

/**
 * FASE UI Component Library
 * Advanced UI components for agent visualization and interaction
 */
import type { ExtensionAPI } from '../../@types/mariozechner__pi-coding-agent/index.js';
export interface TaskProgress {
    current: number;
    total: number;
    label: string;
    status: 'pending' | 'running' | 'completed' | 'failed';
    estimatedTime?: number;
}
export declare function renderProgressBar(progress: TaskProgress): string;
export declare function renderMultiTaskProgress(tasks: TaskProgress[]): string;
export interface AgentStatus {
    name: string;
    state: 'idle' | 'running' | 'paused' | 'error';
    currentTask?: string;
    progress: number;
    startTime?: Date;
    estimatedEnd?: Date;
}
export declare function renderStatusDashboard(agents: AgentStatus[]): string;
export interface DependencyNode {
    id: string;
    label: string;
    status: 'pending' | 'ready' | 'running' | 'completed' | 'blocked';
    dependencies: string[];
}
export declare function renderDependencyGraph(nodes: DependencyNode[]): string;
export interface TimelineEvent {
    timestamp: Date;
    agent: string;
    event: string;
    type: 'start' | 'complete' | 'error' | 'checkpoint';
    details?: string;
}
export declare function renderTimeline(events: TimelineEvent[]): string;
export interface ExecutionStats {
    totalTasks: number;
    completedTasks: number;
    failedTasks: number;
    averageDuration: number;
    successRate: number;
    activeAgents: number;
    totalDuration: number;
}
export declare function renderStatistics(stats: ExecutionStats): string;
export declare function registerUIWidgets(pi: ExtensionAPI): void;
declare const _default: {
    renderProgressBar: typeof renderProgressBar;
    renderMultiTaskProgress: typeof renderMultiTaskProgress;
    renderStatusDashboard: typeof renderStatusDashboard;
    renderDependencyGraph: typeof renderDependencyGraph;
    renderTimeline: typeof renderTimeline;
    renderStatistics: typeof renderStatistics;
    registerUIWidgets: typeof registerUIWidgets;
};
export default _default;

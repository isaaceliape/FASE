/**
 * FASE UI Component Library
 * Advanced UI components for agent visualization and interaction
 */
export function renderProgressBar(progress) {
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
export function renderMultiTaskProgress(tasks) {
    return tasks.map(renderProgressBar).join('\n');
}
export function renderStatusDashboard(agents) {
    const header = '┌─────────────────────────────────────────────────────────┐\n' +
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
export function renderDependencyGraph(nodes) {
    const statusIcons = {
        pending: '○',
        ready: '◐',
        running: '◉',
        completed: '✓',
        blocked: '✗',
    };
    const buildTree = (nodeId, level = 0) => {
        const node = nodes.find((n) => n.id === nodeId);
        if (!node)
            return '';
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
export function renderTimeline(events) {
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
export function renderStatistics(stats) {
    const successBar = '█'.repeat(Math.round(stats.successRate / 5)) +
        '░'.repeat(20 - Math.round(stats.successRate / 5));
    return `Stats: ${stats.completedTasks}/${stats.totalTasks} [${successBar}] ${stats.successRate.toFixed(1)}%`;
}
// ============================================================================
// Widget Registration for Pi
// ============================================================================
export function registerUIWidgets(pi) {
    // Progress widget
    pi.registerWidget?.('fase-progress', {
        render: (data) => renderProgressBar(data),
    });
    // Dashboard widget
    pi.registerWidget?.('fase-dashboard', {
        render: (data) => renderStatusDashboard(data),
    });
    // Timeline widget
    pi.registerWidget?.('fase-timeline', {
        render: (data) => renderTimeline(data),
    });
    // Stats widget
    pi.registerWidget?.('fase-stats', {
        render: (data) => renderStatistics(data),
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
//# sourceMappingURL=ui-components.js.map
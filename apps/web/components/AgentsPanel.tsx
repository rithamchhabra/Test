const agents = [
  {
    name: 'Planner Agent',
    role: 'Breaks incoming requests into tasks and milestones.'
  },
  {
    name: 'Coder Agent',
    role: 'Writes code changes across frontend/backend and keeps context.'
  },
  {
    name: 'Debugger Agent',
    role: 'Analyzes logs, traces runtime issues, and proposes fixes.'
  },
  {
    name: 'Tester Agent',
    role: 'Generates and runs unit/API/UI tests automatically.'
  }
];

export function AgentsPanel() {
  return (
    <aside className="h-full border-l border-vscode-border bg-vscode-panel p-3">
      <h2 className="mb-3 text-sm font-semibold text-vscode-muted">AI Agents</h2>
      <div className="space-y-3 text-xs">
        {agents.map((agent) => (
          <article key={agent.name} className="rounded border border-vscode-border bg-zinc-900/50 p-2">
            <h3 className="mb-1 text-vscode-accent">{agent.name}</h3>
            <p className="text-vscode-text">{agent.role}</p>
          </article>
        ))}
      </div>
    </aside>
  );
}

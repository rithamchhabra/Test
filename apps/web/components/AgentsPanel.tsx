'use client';

import { useMemo, useState } from 'react';

type AgentTaskResponse = {
  summary: string;
  tasks: string[];
};

const baseAgents = [
  { name: 'Planner Agent', role: 'Create a clear implementation plan.' },
  { name: 'Coder Agent', role: 'Generate code and update project files.' },
  { name: 'Debugger Agent', role: 'Analyze errors and suggest fixes.' },
  { name: 'Tester Agent', role: 'Design and validate test scenarios.' }
];

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000';

export function AgentsPanel() {
  const [prompt, setPrompt] = useState('Build dashboard with auth and analytics');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<AgentTaskResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const statusText = useMemo(() => {
    if (loading) return 'Generating plan...';
    if (error) return error;
    if (plan) return 'Plan ready ✅';
    return 'Ready';
  }, [error, loading, plan]);

  const runPlanner = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${apiBase}/api/ai/plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });

      if (!response.ok) {
        throw new Error(`Planner request failed (${response.status})`);
      }

      const data = (await response.json()) as AgentTaskResponse;
      setPlan(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown planner error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="h-full overflow-auto border-l border-vscode-border bg-vscode-panel p-3">
      <h2 className="mb-2 text-sm font-semibold text-vscode-muted">AI Agents</h2>
      <p className="mb-3 text-xs text-vscode-muted">Status: {statusText}</p>

      <div className="space-y-3 text-xs">
        {baseAgents.map((agent) => (
          <article key={agent.name} className="rounded border border-vscode-border bg-zinc-900/50 p-2">
            <h3 className="mb-1 text-vscode-accent">{agent.name}</h3>
            <p className="text-vscode-text">{agent.role}</p>
          </article>
        ))}
      </div>

      <div className="mt-4 space-y-2 rounded border border-vscode-border bg-zinc-900/50 p-2">
        <p className="text-xs text-vscode-muted">Planner prompt</p>
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          className="h-24 w-full resize-none rounded border border-vscode-border bg-zinc-950 p-2 text-xs text-vscode-text outline-none focus:border-vscode-accent"
        />
        <button
          type="button"
          onClick={runPlanner}
          disabled={loading}
          className="w-full rounded bg-vscode-accent px-3 py-2 text-xs font-semibold text-white disabled:opacity-60"
        >
          {loading ? 'Running...' : 'Run Planner Agent'}
        </button>

        {plan && (
          <div className="rounded border border-vscode-border bg-black/30 p-2 text-xs">
            <p className="mb-2 text-vscode-accent">{plan.summary}</p>
            <ol className="list-inside list-decimal space-y-1 text-vscode-text">
              {plan.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </aside>
  );
}

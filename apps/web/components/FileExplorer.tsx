const files = ['src/index.ts', 'src/agents/planner.ts', 'src/agents/coder.ts', 'README.md'];

export function FileExplorer() {
  return (
    <aside className="h-full border-r border-vscode-border bg-vscode-panel p-3">
      <h2 className="mb-3 text-sm font-semibold text-vscode-muted">Explorer</h2>
      <ul className="space-y-2 text-xs">
        {files.map((file) => (
          <li key={file} className="cursor-pointer rounded px-2 py-1 hover:bg-zinc-700">
            {file}
          </li>
        ))}
      </ul>
    </aside>
  );
}

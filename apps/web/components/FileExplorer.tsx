import type { WorkspaceFile } from '@/lib/sampleProject';

type FileExplorerProps = {
  files: WorkspaceFile[];
  activePath: string;
  onOpenFile: (path: string) => void;
  loading: boolean;
};

export function FileExplorer({ files, activePath, onOpenFile, loading }: FileExplorerProps) {
  return (
    <aside className="h-full border-r border-vscode-border bg-vscode-panel p-3">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-vscode-muted">Explorer</h2>
        <span className="text-[10px] uppercase text-vscode-muted">{loading ? 'syncing' : 'live'}</span>
      </div>
      <ul className="space-y-2 text-xs">
        {files.map((file) => (
          <li key={file.path}>
            <button
              type="button"
              onClick={() => onOpenFile(file.path)}
              className={`w-full rounded px-2 py-1 text-left hover:bg-zinc-700 ${
                activePath === file.path ? 'bg-vscode-accent/30 text-white' : ''
              }`}
            >
              {file.path}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

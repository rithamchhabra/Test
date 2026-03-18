import { AgentsPanel } from '@/components/AgentsPanel';
import { EditorPane } from '@/components/EditorPane';
import { FileExplorer } from '@/components/FileExplorer';
import { TerminalPane } from '@/components/TerminalPane';

export default function HomePage() {
  return (
    <main className="grid h-screen grid-cols-[260px_1fr_320px] grid-rows-[1fr_180px] font-mono text-vscode-text">
      <div className="row-span-1">
        <FileExplorer />
      </div>
      <div className="row-span-1">
        <EditorPane />
      </div>
      <div className="row-span-1">
        <AgentsPanel />
      </div>
      <div className="col-span-3 row-span-1">
        <TerminalPane />
      </div>
    </main>
  );
}

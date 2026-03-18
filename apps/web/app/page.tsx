'use client';

import { useEffect, useMemo, useState } from 'react';
import { AgentsPanel } from '@/components/AgentsPanel';
import { EditorPane } from '@/components/EditorPane';
import { FileExplorer } from '@/components/FileExplorer';
import { TerminalPane } from '@/components/TerminalPane';
import { inferLanguage, sampleProjectFiles, type IDEFile, type WorkspaceFile } from '@/lib/sampleProject';

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000';

type SaveState = 'idle' | 'saving' | 'saved' | 'error';

export default function HomePage() {
  const [files, setFiles] = useState<IDEFile[]>(sampleProjectFiles);
  const [workspaceFiles, setWorkspaceFiles] = useState<WorkspaceFile[]>(
    sampleProjectFiles.map((file) => ({ path: file.path, type: 'file' }))
  );
  const [activePath, setActivePath] = useState(sampleProjectFiles[0]?.path ?? '');
  const [loading, setLoading] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>('idle');

  const activeFile = useMemo(
    () => files.find((file) => file.path === activePath) ?? files[0],
    [activePath, files]
  );

  useEffect(() => {
    const loadWorkspace = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${apiBase}/api/workspace/tree`);

        if (!response.ok) {
          throw new Error(`Workspace tree request failed (${response.status})`);
        }

        const data = (await response.json()) as { files: WorkspaceFile[] };
        setWorkspaceFiles(data.files);

        if (data.files[0]) {
          setActivePath(data.files[0].path);
        }
      } catch {
        setWorkspaceFiles(sampleProjectFiles.map((file) => ({ path: file.path, type: 'file' })));
      } finally {
        setLoading(false);
      }
    };

    void loadWorkspace();
  }, []);

  useEffect(() => {
    if (!activePath) {
      return;
    }

    const existing = files.find((file) => file.path === activePath);
    if (existing) {
      return;
    }

    const loadFile = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${apiBase}/api/workspace/file?path=${encodeURIComponent(activePath)}`);

        if (!response.ok) {
          throw new Error(`Workspace file request failed (${response.status})`);
        }

        const data = (await response.json()) as { path: string; content: string };
        setFiles((current) => [
          ...current.filter((file) => file.path !== data.path),
          {
            path: data.path,
            content: data.content,
            language: inferLanguage(data.path)
          }
        ]);
      } catch {
        // Keep existing sample fallback state when backend is unavailable.
      } finally {
        setLoading(false);
      }
    };

    void loadFile();
  }, [activePath, files]);

  const updateActiveFile = (content: string) => {
    setSaveState('idle');
    setFiles((current) =>
      current.map((file) => (file.path === activePath ? { ...file, content } : file))
    );
  };

  const saveActiveFile = async () => {
    const currentFile = files.find((file) => file.path === activePath);
    if (!currentFile) {
      return;
    }

    try {
      setSaveState('saving');
      const response = await fetch(`${apiBase}/api/workspace/file`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: currentFile.path, content: currentFile.content })
      });

      if (!response.ok) {
        throw new Error(`Save failed (${response.status})`);
      }

      setSaveState('saved');
    } catch {
      setSaveState('error');
    }
  };

  if (!activeFile) {
    return <main className="grid h-screen place-items-center bg-vscode-bg text-vscode-text">No files loaded.</main>;
  }

  return (
    <main className="grid h-screen grid-cols-[260px_1fr_340px] grid-rows-[1fr_220px] font-mono text-vscode-text">
      <div className="row-span-1">
        <FileExplorer
          files={workspaceFiles}
          activePath={activePath}
          onOpenFile={setActivePath}
          loading={loading}
        />
      </div>
      <div className="row-span-1">
        <EditorPane
          file={activeFile}
          onChange={updateActiveFile}
          onSave={saveActiveFile}
          saveState={saveState}
        />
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

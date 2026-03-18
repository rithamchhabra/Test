'use client';

import dynamic from 'next/dynamic';
import type { IDEFile } from '@/lib/sampleProject';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false
});

type EditorPaneProps = {
  file: IDEFile;
  onChange: (value: string) => void;
  onSave: () => void;
  saveState: 'idle' | 'saving' | 'saved' | 'error';
  readOnly?: boolean;
};

export function EditorPane({ file, onChange, onSave, saveState, readOnly = false }: EditorPaneProps) {
  return (
    <section className="h-full bg-vscode-bg p-4">
      <div className="mb-2 flex items-center justify-between border-b border-vscode-border pb-2 text-xs text-vscode-muted">
        <div className="flex items-center gap-3">
          <span>{file.path}</span>
          <span className="rounded bg-zinc-800 px-2 py-0.5 uppercase">{file.language}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] capitalize">{saveState}</span>
          <button
            type="button"
            onClick={onSave}
            disabled={readOnly || saveState === 'saving'}
            className="rounded bg-vscode-accent px-3 py-1 text-white disabled:opacity-60"
          >
            {saveState === 'saving' ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      <div className="h-[calc(100%-2rem)] overflow-hidden rounded border border-vscode-border">
        <MonacoEditor
          height="100%"
          defaultLanguage={file.language}
          language={file.language}
          theme="vs-dark"
          value={file.content}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            fontFamily: 'JetBrains Mono, monospace',
            automaticLayout: true,
            tabSize: 2,
            readOnly
          }}
          onChange={(value) => onChange(value ?? '')}
        />
      </div>
    </section>
  );
}

'use client';

import { useMemo } from 'react';

const starter = `// Gemini-powered AI Web IDE starter\n\nexport async function runPlanner(prompt: string) {\n  return {\n    plan: [\n      'Analyze request',\n      'Generate files',\n      'Run tests',\n      'Commit and push'\n    ],\n    prompt\n  };\n}`;

export function EditorPane() {
  const code = useMemo(() => starter, []);

  return (
    <section className="h-full bg-vscode-bg p-4">
      <div className="mb-2 border-b border-vscode-border pb-2 text-xs text-vscode-muted">main.ts</div>
      <pre className="h-[calc(100%-2rem)] overflow-auto rounded border border-vscode-border bg-[#1b1b1b] p-4 text-xs leading-6 text-vscode-text">
        <code>{code}</code>
      </pre>
    </section>
  );
}

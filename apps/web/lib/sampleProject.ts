export type IDEFile = {
  path: string;
  language: string;
  content: string;
};

export type WorkspaceFile = {
  path: string;
  type: 'file';
};

export function inferLanguage(filePath: string) {
  if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) return 'typescript';
  if (filePath.endsWith('.js') || filePath.endsWith('.jsx')) return 'javascript';
  if (filePath.endsWith('.json')) return 'json';
  if (filePath.endsWith('.md')) return 'markdown';
  if (filePath.endsWith('.css')) return 'css';
  if (filePath.endsWith('.html')) return 'html';
  if (filePath.endsWith('.py')) return 'python';
  return 'plaintext';
}

export const sampleProjectFiles: IDEFile[] = [
  {
    path: 'src/main.ts',
    language: 'typescript',
    content: `import { startAgents } from './agents';\n\nasync function bootstrap() {\n  const app = document.querySelector('#app');\n  if (app) app.textContent = 'Autonomous AI IDE is running';\n  await startAgents('Create project roadmap');\n}\n\nbootstrap();\n`
  },
  {
    path: 'src/agents.ts',
    language: 'typescript',
    content: `export async function startAgents(prompt: string) {\n  const response = await fetch('http://localhost:4000/api/ai/plan', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ prompt })\n  });\n\n  return response.json();\n}\n`
  },
  {
    path: 'README.md',
    language: 'markdown',
    content: `# Workspace\n\n- Planner agent ✅\n- Coder agent ✅\n- Debugger agent ✅\n- Tester agent ✅\n`
  }
];

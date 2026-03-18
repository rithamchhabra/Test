import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

export type WorkspaceFileEntry = {
  path: string;
  type: 'file';
};

const seedFiles: Record<string, string> = {
  'src/main.ts': `import { runPlanner } from './planner';\n\nasync function bootstrap() {\n  console.log('Autonomous AI Web IDE workspace running');\n  await runPlanner('Create implementation roadmap');\n}\n\nbootstrap();\n`,
  'src/planner.ts': `export async function runPlanner(prompt: string) {\n  const response = await fetch('http://localhost:4000/api/ai/plan', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ prompt })\n  });\n\n  return response.json();\n}\n`,
  'README.md': `# Workspace Files\n\nThis folder is now served by the backend workspace API.\nUse the IDE to open, edit, and save files.\n`
};

function normalizeToPosix(filePath: string) {
  return filePath.replace(/\\/g, '/');
}

export function getWorkspaceRoot() {
  return path.resolve(process.cwd(), process.env.WORKSPACE_ROOT || 'workspace-data');
}

function resolveSafePath(relativeFilePath: string) {
  const workspaceRoot = getWorkspaceRoot();
  const normalizedPath = relativeFilePath.replace(/^\/+/, '');
  const absolutePath = path.resolve(workspaceRoot, normalizedPath);

  if (!absolutePath.startsWith(workspaceRoot)) {
    throw new Error('Invalid workspace path');
  }

  return absolutePath;
}

async function seedWorkspace() {
  const workspaceRoot = getWorkspaceRoot();
  await mkdir(workspaceRoot, { recursive: true });

  await Promise.all(
    Object.entries(seedFiles).map(async ([filePath, content]) => {
      const absolutePath = resolveSafePath(filePath);
      await mkdir(path.dirname(absolutePath), { recursive: true });

      try {
        await stat(absolutePath);
      } catch {
        await writeFile(absolutePath, content, 'utf8');
      }
    })
  );
}

async function walkDirectory(directory: string, baseDirectory: string): Promise<WorkspaceFileEntry[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const absolutePath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        return walkDirectory(absolutePath, baseDirectory);
      }

      const relativePath = normalizeToPosix(path.relative(baseDirectory, absolutePath));
      return [{ path: relativePath, type: 'file' as const }];
    })
  );

  return files.flat().sort((left, right) => left.path.localeCompare(right.path));
}

export async function listWorkspaceFiles() {
  await seedWorkspace();
  return walkDirectory(getWorkspaceRoot(), getWorkspaceRoot());
}

export async function readWorkspaceFile(relativeFilePath: string) {
  await seedWorkspace();
  const absolutePath = resolveSafePath(relativeFilePath);
  return readFile(absolutePath, 'utf8');
}

export async function writeWorkspaceFile(relativeFilePath: string, content: string) {
  await seedWorkspace();
  const absolutePath = resolveSafePath(relativeFilePath);
  await mkdir(path.dirname(absolutePath), { recursive: true });
  await writeFile(absolutePath, content, 'utf8');
}

import { Router } from 'express';
import { z } from 'zod';
import {
  listWorkspaceFiles,
  readWorkspaceFile,
  writeWorkspaceFile
} from '../services/workspaceService.js';

export const workspaceRouter = Router();

const readQuerySchema = z.object({
  path: z.string().min(1)
});

const writeBodySchema = z.object({
  path: z.string().min(1),
  content: z.string()
});

workspaceRouter.get('/tree', async (_req, res) => {
  const files = await listWorkspaceFiles();
  res.json({ files });
});

workspaceRouter.get('/file', async (req, res) => {
  const parsed = readQuerySchema.safeParse(req.query);

  if (!parsed.success) {
    return res.status(400).json({ error: 'Missing or invalid file path' });
  }

  try {
    const content = await readWorkspaceFile(parsed.data.path);
    return res.json({ path: parsed.data.path, content });
  } catch (error) {
    return res.status(404).json({ error: error instanceof Error ? error.message : 'Unable to read file' });
  }
});

workspaceRouter.put('/file', async (req, res) => {
  const parsed = writeBodySchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid file payload' });
  }

  try {
    await writeWorkspaceFile(parsed.data.path, parsed.data.content);
    return res.json({ ok: true, path: parsed.data.path });
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : 'Unable to save file' });
  }
});

import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { aiRouter } from './routes/ai.js';
import { healthRouter } from './routes/health.js';
import { metaRouter } from './routes/meta.js';
import { workspaceRouter } from './routes/workspace.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);
const allowedOrigin = process.env.ALLOWED_ORIGIN || 'http://localhost:3000';
const workspaceRoot = process.env.WORKSPACE_ROOT || 'workspace-data';

app.use(
  cors({
    origin: allowedOrigin
  })
);
app.use(express.json());

app.use('/api/health', healthRouter);
app.use('/api/ai', aiRouter);
app.use('/api/meta', metaRouter);
app.use('/api/workspace', workspaceRouter);

app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
  console.log(`CORS origin set to ${allowedOrigin}`);
  console.log(`Workspace root set to ${workspaceRoot}`);
});

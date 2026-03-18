import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { aiRouter } from './routes/ai.js';
import { healthRouter } from './routes/health.js';
import { metaRouter } from './routes/meta.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

app.use('/api/health', healthRouter);
app.use('/api/ai', aiRouter);
app.use('/api/meta', metaRouter);

app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
});

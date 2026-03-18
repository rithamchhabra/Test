import { Router } from 'express';
import { z } from 'zod';
import { createPlan } from '../agents/plannerAgent.js';

export const aiRouter = Router();

const promptSchema = z.object({
  prompt: z.string().min(1)
});

aiRouter.post('/plan', (req, res) => {
  const parsed = promptSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid prompt body' });
  }

  const plan = createPlan(parsed.data.prompt);
  return res.json(plan);
});

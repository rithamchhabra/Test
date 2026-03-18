import { Router } from 'express';
import { getGithubFeatures } from '../services/githubService.js';

export const metaRouter = Router();

metaRouter.get('/capabilities', (_req, res) => {
  res.json({
    project: 'Autonomous AI Web IDE',
    aiModel: 'Google Gemini API',
    editor: 'Monaco Editor',
    terminal: 'xterm.js',
    browserAutomation: 'Playwright',
    github: getGithubFeatures()
  });
});

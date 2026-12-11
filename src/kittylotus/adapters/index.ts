import { claudeAdapter } from './claude.ts';
import { geminiAdapter } from './gemini.ts';
import { glmAdapter } from './glm.ts';
import { grokAdapter } from './grok.ts';
import { kimiAdapter } from './kimi.ts';
import { deepseekAdapter } from './deepseek.ts';

export {
  claudeAdapter,
  geminiAdapter,
  glmAdapter,
  grokAdapter,
  kimiAdapter,
  deepseekAdapter,
};

export const defaultModelAdapters = [
  claudeAdapter,
  geminiAdapter,
  glmAdapter,
  grokAdapter,
  kimiAdapter,
  deepseekAdapter,
];

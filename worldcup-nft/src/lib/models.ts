export type ChatMode = 'daily' | 'analysis';

export interface ModelConfig {
  id: string;
  name: string;
  apiUrlEnv: string;
  apiKeyEnv: string;
}

// All available models — env var names point to .env.local entries
export const MODELS: Record<string, ModelConfig> = {
  'claude-sonnet-4-6': { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6', apiUrlEnv: 'CLAUDE_API_URL', apiKeyEnv: 'CLAUDE_API_KEY' },
  'MiniMax-M3': { id: 'MiniMax-M3', name: 'MiniMax M3', apiUrlEnv: 'MINIMAX_API_URL', apiKeyEnv: 'MINIMAX_API_KEY' },
  'mimo-v2.5': { id: 'mimo-v2.5', name: 'Mimo v2.5', apiUrlEnv: 'MIMO_API_URL', apiKeyEnv: 'MIMO_API_KEY' },
  'gpt-5.5': { id: 'gpt-5.5', name: 'GPT-5.5', apiUrlEnv: 'OPENAI_API_URL', apiKeyEnv: 'OPENAI_API_KEY' },
  'deepseek-v4-pro': { id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro', apiUrlEnv: 'DEEPSEEK_API_URL', apiKeyEnv: 'DEEPSEEK_API_KEY' },
  'claude-opus-4-8': { id: 'claude-opus-4-8', name: 'Claude Opus 4.8', apiUrlEnv: 'CLAUDE_API_URL', apiKeyEnv: 'CLAUDE_API_KEY' },
  'gemini-3.1-pro': { id: 'gemini-3.1-pro', name: 'Gemini 3.1 Pro', apiUrlEnv: 'GEMINI_API_URL', apiKeyEnv: 'GEMINI_API_KEY' },
  'kimi-k2.7': { id: 'kimi-k2.7', name: 'Kimi K2.7', apiUrlEnv: 'KIMI_API_URL', apiKeyEnv: 'KIMI_API_KEY' },
};

// Pipeline stage model assignments per mode (primary + 2 fallbacks)
export const PIPELINE: Record<ChatMode, {
  select: string[];   // Content selection
  generate: string[]; // Answer generation
  verify: string[];   // Answer verification
}> = {
  daily: {
    select: ['claude-sonnet-4-6', 'MiniMax-M3', 'mimo-v2.5'],
    generate: ['claude-sonnet-4-6', 'MiniMax-M3', 'mimo-v2.5'],
    verify: ['MiniMax-M3', 'mimo-v2.5', 'claude-sonnet-4-6'],
  },
  analysis: {
    select: ['MiniMax-M3', 'gemini-3.1-pro', 'kimi-k2.7'],
    generate: ['gpt-5.5', 'deepseek-v4-pro', 'claude-opus-4-8'],
    verify: ['deepseek-v4-pro', 'claude-opus-4-8', 'gpt-5.5'],
  },
};

// Resolve a model config to actual URL + key from env
export function resolveModel(modelId: string): { url: string; key: string; model: string } | null {
  const cfg = MODELS[modelId];
  if (!cfg) return null;
  const url = process.env[cfg.apiUrlEnv];
  const key = process.env[cfg.apiKeyEnv];
  if (!url || !key) return null;
  return { url, key, model: modelId };
}

// Try models in order, return first available
export function resolveFirstAvailable(modelIds: string[]): { url: string; key: string; model: string } | null {
  for (const id of modelIds) {
    const resolved = resolveModel(id);
    if (resolved) return resolved;
  }
  return null;
}

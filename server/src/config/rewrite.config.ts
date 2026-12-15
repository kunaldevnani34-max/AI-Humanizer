const numberSetting = (name: string, fallback: number, min: number, max: number): number => {
  const value = Number(process.env[name]);
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
};

const legacyModel = process.env.GEMINI_MODEL?.trim();

export const rewriteConfig = {
  models: {
    restructure:
      process.env.GEMINI_RESTRUCTURE_MODEL?.trim() ||
      legacyModel ||
      "gemini-3.1-flash-lite-preview",
    voice:
      process.env.GEMINI_VOICE_MODEL?.trim() ||
      legacyModel ||
      "gemini-3-flash-preview",
    meaning:
      process.env.GEMINI_MEANING_MODEL?.trim() || "gemini-3.5-flash-lite",
  },
  sampling: {
    restructure: { temperature: 0.25, topP: 0.9, topK: 40 },
    voice: {
      temperature: numberSetting("GEMINI_TEMPERATURE", 0.8, 0, 1.2),
      topP: numberSetting("GEMINI_TOP_P", 0.95, 0, 1),
      topK: numberSetting("GEMINI_TOP_K", 48, 1, 128),
    },
    meaning: { temperature: 0.1, topP: 0.8, topK: 32 },
  },
  requestTimeoutMs: numberSetting("GEMINI_REQUEST_TIMEOUT_MS", 8_000, 1_000, 15_000),
  pipelineTimeoutMs: numberSetting("HUMANIZE_PIPELINE_TIMEOUT_MS", 26_000, 5_000, 28_000),
  retryAttempts: 3,
  maxVoiceRetries: 2,
} as const;

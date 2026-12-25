const numberSetting = (name: string, fallback: number, min: number, max: number): number => {
  const value = Number(process.env[name]);
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
};

export const rewriteConfig = {
  models: {
    restructure:
      process.env.GEMINI_RESTRUCTURE_MODEL?.trim() || "gemini-3.5-flash-lite",
    voice:
      process.env.GEMINI_VOICE_MODEL?.trim() || "gemini-3-flash-preview",
    meaning:
      process.env.GEMINI_MEANING_MODEL?.trim() ||
      process.env.GEMINI_MODEL?.trim() ||
      "gemini-3.5-flash-lite",
  },
  fallbackModels: {
    restructure: ["gemini-3.5-flash-lite", "gemini-flash-lite-latest"],
    voice: ["gemini-3-flash-preview", "gemini-3.5-flash-lite", "gemini-flash-lite-latest"],
    meaning: ["gemini-3.5-flash-lite", "gemini-flash-lite-latest"],
  },
  sampling: {
    restructure: {
      temperature: numberSetting("GEMINI_RESTRUCTURE_TEMPERATURE", 0.55, 0, 1.5),
      topP: 0.92,
      topK: 40,
    },
    voice: {
      temperature: numberSetting("GEMINI_TEMPERATURE", 1.12, 0, 1.5),
      topP: numberSetting("GEMINI_TOP_P", 0.96, 0, 1),
      topK: numberSetting("GEMINI_TOP_K", 64, 1, 128),
    },
    meaning: { temperature: 0.1, topP: 0.85, topK: 32 },
  },
  requestTimeoutMs: numberSetting("GEMINI_REQUEST_TIMEOUT_MS", 14_000, 3_000, 25_000),
  pipelineTimeoutMs: numberSetting("HUMANIZE_PIPELINE_TIMEOUT_MS", 28_000, 8_000, 45_000),
  retryAttempts: 3,
  maxVoiceRetries: 2,
} as const;

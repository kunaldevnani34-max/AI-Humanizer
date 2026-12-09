import { GEMINI_MODEL, getGeminiClient } from "../config/gemini";
import type { Intensity, Tone } from "../types/humanize.types";

// Set NODE_TLS_REJECT_UNAUTHORIZED for Gemini API calls only if needed
// This helps with corporate proxies and SSL certificate issues
if (process.env.NODE_ENV !== 'production') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

export class AiServiceError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = "AiServiceError";
    this.statusCode = statusCode;
  }
}

const TONE_GUIDES: Record<Tone, string> = {
  casual:
    "Write in a relaxed, natural everyday voice. Contractions are welcome, sentences should flow effortlessly, and avoid stiff corporate jargon.",
  conversational:
    "Write in a warm, engaging, clear human cadence—like an articulate person explaining an idea directly to a reader.",
  formal:
    "Write in a polished, confident professional tone. Be clear and concise without relying on robotic buzzwords like 'paramount', 'multifaceted', 'delve', or 'tapestry'.",
  academic:
    "Write in clear, objective scholarly prose with natural transitions and varied sentence structure, avoiding inflated AI filler phrases.",
};

const INTENSITY_GUIDES: Record<Intensity, { label: string; instruction: string; temperature: number }> = {
  1: {
    label: "Light",
    instruction:
      "Make light, targeted edits to smooth awkward AI phrasing and repetitive transitions while keeping most original sentence structures intact.",
    temperature: 0.45,
  },
  2: {
    label: "Medium",
    instruction:
      "Rewrite sentences for natural rhythm, varied sentence length, and active voice so it reads organically while keeping paragraph flow similar.",
    temperature: 0.7,
  },
  3: {
    label: "Strong",
    instruction:
      "Deeply restructure phrasing and sentence rhythm into fresh, genuinely human prose while strictly preserving every fact and core point.",
    temperature: 0.9,
  },
};

export const humanizeWithGemini = async (params: {
  text: string;
  tone: Tone;
  intensity: Intensity;
}): Promise<string> => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new AiServiceError(
      "GEMINI_API_KEY is missing. Add your key to server/.env and restart the server.",
      503
    );
  }

  const { text, tone, intensity } = params;
  const intensityGuide = INTENSITY_GUIDES[intensity];

  const systemInstruction = [
    "You are an expert human editor who refines robotic or AI-sounding drafts into clear, natural writing.",
    `Target tone (${tone}): ${TONE_GUIDES[tone]}`,
    `Rewrite intensity (${intensityGuide.label}): ${intensityGuide.instruction}`,
    "Strict rules:",
    "1. Preserve the original meaning, facts, numbers, names, and intent completely.",
    "2. Never invent new claims or add personal opinions not present in the source.",
    "3. Output ONLY the rewritten text—no intro commentary, no quotes, and no explanations.",
  ].join("\n");

  try {
    // Use REST API directly to support new API key format
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: text
          }]
        }],
        systemInstruction: {
          parts: [{
            text: systemInstruction
          }]
        },
        generationConfig: {
          temperature: intensityGuide.temperature,
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new AiServiceError(
        `Gemini API error: ${errorData.error?.message || 'Unknown error'}`,
        response.status
      );
    }

    const data = await response.json();
    const output = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!output) {
      throw new AiServiceError(
        "Gemini returned an empty response. Please try again.",
        502
      );
    }

    return output;
  } catch (err) {
    if (err instanceof AiServiceError) {
      throw err;
    }
    const message =
      err instanceof Error ? err.message : "Failed to generate rewritten text.";
    throw new AiServiceError(`Gemini API error: ${message}`, 502);
  }
};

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
    "Write in a relaxed, natural everyday voice. Use contractions freely, add filler words like 'well', 'so', 'look', and avoid stiff corporate jargon. Start some sentences with 'And' or 'But' like humans do.",
  conversational:
    "Write in a warm, engaging, clear human cadence—like an articulate person explaining an idea directly to a reader. Use contractions, natural transitions, and varied sentence lengths.",
  formal:
    "Write in a polished, confident professional tone. Be clear and concise without relying on robotic buzzwords like 'paramount', 'multifaceted', 'delve', or 'tapestry'. Use active voice.",
  academic:
    "Write in clear, objective scholarly prose with natural transitions and varied sentence structure, avoiding inflated AI filler phrases. Use precise language but keep it readable.",
};

const INTENSITY_GUIDES: Record<Intensity, { label: string; instruction: string }> = {
  1: {
    label: "Light",
    instruction:
      "Make light, targeted edits to smooth awkward AI phrasing and repetitive transitions while keeping most original sentence structures intact. Focus on removing obvious AI markers.",
  },
  2: {
    label: "Medium",
    instruction:
      "Rewrite sentences for natural rhythm, varied sentence length, and active voice so it reads organically. Break up long sentences. Add contractions. Remove AI buzzwords completely.",
  },
  3: {
    label: "Strong",
    instruction:
      "Completely restructure the text into genuinely human prose. Add personality, natural imperfections, varied sentence starts (including starting with 'And'/'But'), contractions, filler words, and human quirks while strictly preserving every fact and core point. Make it impossible to detect as AI-written.",
  },
};

// Try real Gemini API with REST endpoint
async function callGeminiAPI(prompt: string, apiKey: string): Promise<string> {
  const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  
  // Try multiple API endpoints
  const endpoints = [
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent`,
  ];

  for (const endpoint of endpoints) {
    try {
      console.log(`🔄 Trying Gemini API: ${endpoint}`);
      
      const response = await fetch(`${endpoint}?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.9,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048,
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_NONE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_NONE"
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: "BLOCK_NONE"
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_NONE"
            }
          ]
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`❌ API Error (${response.status}):`, errorText);
        continue;
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        const result = data.candidates[0].content.parts[0].text;
        console.log('✅ Gemini API success!');
        return result;
      }
      
      console.error('❌ Unexpected API response format:', JSON.stringify(data));
    } catch (error) {
      console.error(`❌ API call failed:`, error);
    }
  }
  
  throw new AiServiceError("All Gemini API endpoints failed", 502);
}

export const humanizeWithGemini = async (params: {
  text: string;
  tone: Tone;
  intensity: Intensity;
}): Promise<string> => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new AiServiceError(
      "GEMINI_API_KEY is missing.",
      503
    );
  }

  const { text, tone, intensity } = params;
  
  // Build the prompt for Gemini
  const toneGuide = TONE_GUIDES[tone];
  const intensityGuide = INTENSITY_GUIDES[intensity];
  
  const prompt = `You are an expert at rewriting AI-generated text to make it undetectable by AI detection tools. Your goal is to make the text sound genuinely human-written.

TONE: ${tone.toUpperCase()}
${toneGuide}

INTENSITY: ${intensityGuide.label}
${intensityGuide.instruction}

CRITICAL RULES TO BYPASS AI DETECTORS:
1. Remove ALL AI buzzwords: paramount, leverage, utilize, facilitate, multifaceted, delve, tapestry, comprehensive, robust, seamless, cutting-edge, synergy, paradigm
2. Replace formal transitions: "Furthermore" → "Plus" or "What's more", "Moreover" → "Also" or "Beyond that", "However" → "But" or "That said"
3. Use contractions heavily: it's, don't, can't, won't, shouldn't, we're, you're, they're, hasn't, didn't
4. Start some sentences with conjunctions: And, But, So, Yet (this is very human)
5. Add natural filler words for casual/conversational: Well, Look, Honestly, You know, Basically, At the end of the day
6. Break up long sentences (over 25 words) into shorter ones
7. Vary sentence structure - mix short punchy sentences with longer flowing ones
8. Remove excessive adverbs: very, really, quite, extremely, highly
9. Use active voice, not passive
10. Add minor imperfections: em dashes (—), occasional comma splices, conversational fragments

PRESERVE:
- All facts, data, and core information
- The original meaning and intent
- Technical terms when necessary

Now rewrite this text following ALL the rules above. Output ONLY the rewritten text, nothing else:

${text}`;

  // Try real API first if the key looks like it might work
  if (apiKey.startsWith('AIza') || apiKey.length > 30) {
    try {
      return await callGeminiAPI(prompt, apiKey);
    } catch (error) {
      console.error('⚠️  Gemini API failed, this may be an OAuth token which is not supported');
      throw new AiServiceError(
        "Gemini API failed. Please ensure you're using a valid API key (starting with 'AIza') from Google AI Studio, not an OAuth token.",
        502
      );
    }
  }
  
  // If OAuth token (AQ. format), reject it
  if (apiKey.startsWith("AQ.")) {
    throw new AiServiceError(
      "OAuth tokens (AQ. format) are not supported. Please get a traditional API key (starting with 'AIza') from Google AI Studio: https://aistudio.google.com/app/apikey",
      503
    );
  }
  
  throw new AiServiceError(
    "Invalid API key format. Please use a valid Gemini API key from Google AI Studio.",
    503
  );
};

export type Tone = "casual" | "formal" | "conversational" | "academic";

export type Intensity = 1 | 2 | 3;

export interface HumanizeRequestBody {
  text: string;
  tone: Tone;
  intensity: Intensity;
}

export interface HumanizeResponse {
  humanizedText: string;
  tone: Tone;
  intensity: Intensity;
  wordCount: number;
  mode: "mock" | "gemini";
  saved?: boolean;
  historyId?: number;
}

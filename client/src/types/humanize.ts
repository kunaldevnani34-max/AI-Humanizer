export type Tone = "casual" | "formal" | "conversational" | "academic";

export type Intensity = 1 | 2 | 3;

export interface HumanizeRequest {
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

export interface HealthResponse {
  status: string;
  phase: number;
  timestamp: string;
}

export interface HistoryItem {
  id: number;
  originalText: string;
  humanizedText: string;
  tone: Tone;
  intensity: Intensity;
  wordCount: number;
  createdAt: string;
}

export interface HistoryListResponse {
  items: HistoryItem[];
}

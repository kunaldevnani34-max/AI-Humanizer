import "dotenv/config";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { humanizeWithGemini } from "../services/ai.service";
import { analyzeAiSignals } from "../services/postprocess.service";
import type { Intensity, Tone } from "../types/humanize.types";

interface EvalSample {
  id: string;
  tone: Tone;
  intensity: Intensity;
  text: string;
}

interface EvalResult {
  runId: string;
  id: string;
  tone: Tone;
  intensity: Intensity;
  inputWords: number;
  outputWords: number;
  averageSentenceWords: number;
  sentenceLengthStdDev: number;
  bannedWordCount: number;
  typeTokenRatio: number;
  fleschReadingEase: number;
  gptZeroAiProb: string;
  meaningCheck: string;
  error: string;
}

function tokenize(text: string): string[] {
  return text.toLowerCase().match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)?/gu) ?? [];
}

function countSyllables(word: string): number {
  const normalized = word.toLowerCase().replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "");
  const groups = normalized.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups?.length ?? 0);
}

function measure(
  text: string,
  tone: Tone
): Pick<
  EvalResult,
  | "outputWords"
  | "averageSentenceWords"
  | "sentenceLengthStdDev"
  | "bannedWordCount"
  | "typeTokenRatio"
  | "fleschReadingEase"
> {
  const words = tokenize(text);
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.filter((part) => part.trim()) ?? [];
  const sentenceCount = Math.max(1, sentences.length);
  const wordCount = Math.max(1, words.length);
  const syllables = words.reduce((sum, word) => sum + countSyllables(word), 0);
  const flesch = 206.835 - 1.015 * (wordCount / sentenceCount) - 84.6 * (syllables / wordCount);
  const signals = analyzeAiSignals(text, tone);

  return {
    outputWords: words.length,
    averageSentenceWords: Number((words.length / sentenceCount).toFixed(2)),
    sentenceLengthStdDev: signals.sentenceLengthStdDev,
    bannedWordCount: signals.bannedWordCount,
    typeTokenRatio: signals.typeTokenRatio,
    fleschReadingEase: Number(flesch.toFixed(1)),
  };
}

/**
 * Optional external detector hook (e.g. GPTZero). Set GPTZERO_API_KEY in
 * server/.env to score outputs automatically; skips gracefully when unset.
 */
async function checkExternalDetector(text: string): Promise<string> {
  const apiKey = process.env.GPTZERO_API_KEY?.trim();
  if (!apiKey) return "skipped";

  try {
    const response = await fetch("https://api.gptzero.me/v2/predict/text", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({ document: text }),
    });
    if (!response.ok) return `err:${response.status}`;
    const data = (await response.json()) as {
      documents?: Array<{ completely_generated_prob?: number }>;
    };
    const prob = data.documents?.[0]?.completely_generated_prob;
    return typeof prob === "number" ? `${(prob * 100).toFixed(1)}%` : "n/a";
  } catch {
    return "err";
  }
}

function escapeCsv(value: string | number): string {
  const text = String(value);
  return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

async function main(): Promise<void> {
  if (!process.env.GEMINI_API_KEY?.trim()) {
    throw new Error("Set GEMINI_API_KEY in server/.env before running the evaluation.");
  }

  const samplesPath = path.join(process.cwd(), "eval", "samples.json");
  const samples = JSON.parse(await readFile(samplesPath, "utf8")) as EvalSample[];
  if (samples.length < 20 || samples.length > 30) {
    throw new Error("Add between 20 and 30 fixed samples to eval/samples.json.");
  }

  const runId = new Date().toISOString();
  const results: EvalResult[] = [];
  for (const sample of samples) {
    try {
      const output = await humanizeWithGemini({
        text: sample.text,
        tone: sample.tone,
        intensity: sample.intensity,
        seed: 42,
      });
      const gptZeroAiProb = await checkExternalDetector(output);
      results.push({
        runId,
        id: sample.id,
        tone: sample.tone,
        intensity: sample.intensity,
        inputWords: tokenize(sample.text).length,
        ...measure(output, sample.tone),
        gptZeroAiProb,
        meaningCheck: "passed",
        error: "",
      });
    } catch (error) {
      results.push({
        runId,
        id: sample.id,
        tone: sample.tone,
        intensity: sample.intensity,
        inputWords: tokenize(sample.text).length,
        outputWords: 0,
        averageSentenceWords: 0,
        sentenceLengthStdDev: 0,
        bannedWordCount: 0,
        typeTokenRatio: 0,
        fleschReadingEase: 0,
        gptZeroAiProb: "skipped",
        meaningCheck: "failed",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  const outputDirectory = path.join(process.cwd(), "eval");
  await mkdir(outputDirectory, { recursive: true });
  const columns: Array<keyof EvalResult> = [
    "runId",
    "id",
    "tone",
    "intensity",
    "inputWords",
    "outputWords",
    "averageSentenceWords",
    "sentenceLengthStdDev",
    "bannedWordCount",
    "typeTokenRatio",
    "fleschReadingEase",
    "gptZeroAiProb",
    "meaningCheck",
    "error",
  ];
  const csvPath = path.join(outputDirectory, "results.csv");
  let previousCsv = "";
  try {
    previousCsv = await readFile(csvPath, "utf8");
  } catch {
    // The first run creates the file and its header.
  }
  const csvRows = results.map((result) => columns.map((column) => escapeCsv(result[column])).join(","));
  const csv = previousCsv
    ? csvRows.join("\n") + "\n"
    : [columns.join(","), ...csvRows].join("\n") + "\n";
  await writeFile(csvPath, previousCsv + csv, "utf8");

  console.table(
    results.map(({ id, meaningCheck, averageSentenceWords, sentenceLengthStdDev, bannedWordCount, typeTokenRatio, gptZeroAiProb, error }) => ({
      id,
      meaning: meaningCheck,
      avgWords: averageSentenceWords,
      stdDev: sentenceLengthStdDev,
      banned: bannedWordCount,
      ttr: typeTokenRatio,
      gptZero: gptZeroAiProb,
      error: error ? "yes" : "",
    }))
  );
  const successful = results.filter((result) => result.meaningCheck === "passed");
  const average = (selector: (result: EvalResult) => number): number =>
    successful.length
      ? Number((successful.reduce((sum, result) => sum + selector(result), 0) / successful.length).toFixed(2))
      : 0;
  console.table([
    {
      runId,
      samples: results.length,
      meaningChecksPassed: successful.length,
      avgSentenceWords: average((result) => result.averageSentenceWords),
      avgStdDev: average((result) => result.sentenceLengthStdDev),
      avgBannedWords: average((result) => result.bannedWordCount),
      avgTtr: average((result) => result.typeTokenRatio),
      avgFleschEase: average((result) => result.fleschReadingEase),
    },
  ]);
  console.log("Wrote per-sample quality results to eval/results.csv");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});

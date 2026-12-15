import "dotenv/config";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { humanizeWithGemini } from "../services/ai.service";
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
  fleschReadingEase: number;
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

function measure(text: string): Pick<
  EvalResult,
  "outputWords" | "averageSentenceWords" | "fleschReadingEase"
> {
  const words = tokenize(text);
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.filter((part) => part.trim()) ?? [];
  const sentenceCount = Math.max(1, sentences.length);
  const wordCount = Math.max(1, words.length);
  const syllables = words.reduce((sum, word) => sum + countSyllables(word), 0);
  const flesch = 206.835 - 1.015 * (wordCount / sentenceCount) - 84.6 * (syllables / wordCount);

  return {
    outputWords: words.length,
    averageSentenceWords: Number((words.length / sentenceCount).toFixed(2)),
    fleschReadingEase: Number(flesch.toFixed(1)),
  };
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
      });
      results.push({
        runId,
        id: sample.id,
        tone: sample.tone,
        intensity: sample.intensity,
        inputWords: tokenize(sample.text).length,
        ...measure(output),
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
        fleschReadingEase: 0,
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
    "fleschReadingEase",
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
    results.map(({ id, meaningCheck, averageSentenceWords, fleschReadingEase, error }) => ({
      id,
      meaning: meaningCheck,
      avgSentenceWords: averageSentenceWords,
      fleschEase: fleschReadingEase,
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
      averageSentenceWords: average((result) => result.averageSentenceWords),
      averageFleschEase: average((result) => result.fleschReadingEase),
    },
  ]);
  console.log("Wrote per-sample quality results to eval/results.csv");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});


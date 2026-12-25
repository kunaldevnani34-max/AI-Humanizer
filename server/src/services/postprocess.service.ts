import type { Intensity, Tone } from "../types/humanize.types";

export interface AiSignalReport {
  riskScore: number;
  sentenceCount: number;
  avgSentenceLength: number;
  sentenceLengthStdDev: number;
  sentenceLengths: number[];
  burstinessCv: number;
  typeTokenRatio: number;
  bannedWordCount: number;
  aiPhraseHits: string[];
  participialTails: string[];
  repeatedOpeners: string[];
  symmetricTemplates: string[];
  stackedListsCount: number;
  textbookPatterns: string[];
  emDashCount: number;
  structuralMirroring: boolean;
  issues: string[];
}

export interface PostProcessOptions {
  tone?: Tone;
  intensity?: Intensity;
  seed?: number;
}

const AI_PHRASE_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: "delve", regex: /\bdelve(?:s|d|ing)?\b/gi },
  { label: "tapestry", regex: /\btapestry\b/gi },
  { label: "paramount", regex: /\bparamount\b/gi },
  { label: "multifaceted", regex: /\bmultifaceted\b/gi },
  { label: "leverage", regex: /\bleverag(?:e|es|ed|ing)\b/gi },
  { label: "utilize", regex: /\butiliz(?:e|es|ed|ing|ation)\b/gi },
  { label: "facilitate", regex: /\bfacilitat(?:e|es|ed|ing)\b/gi },
  { label: "seamless", regex: /\bseamless(?:ly)?\b/gi },
  { label: "cutting-edge", regex: /\bcutting[- ]edge\b/gi },
  { label: "robust", regex: /\brobust(?:ly|ness)?\b/gi },
  { label: "comprehensive", regex: /\bcomprehensive(?:ly)?\b/gi },
  { label: "foster", regex: /\bfoster(?:s|ed|ing)?\b/gi },
  { label: "underscore", regex: /\bunderscor(?:e|es|ed|ing)\b/gi },
  { label: "pivotal", regex: /\bpivotal\b/gi },
  { label: "landscape", regex: /\b(?:digital|evolving|modern|current)\s+landscape\b/gi },
  { label: "realm", regex: /\brealm\b/gi },
  { label: "testament", regex: /\btestament\b/gi },
  { label: "intricate", regex: /\bintricate(?:ly)?\b/gi },
  { label: "nuanced", regex: /\bnuanced\b/gi },
  { label: "elevate", regex: /\belevat(?:e|es|ed|ing)\b/gi },
  { label: "streamline", regex: /\bstreamlin(?:e|es|ed|ing)\b/gi },
  { label: "harness", regex: /\bharness(?:es|ed|ing)?\b/gi },
  { label: "synergy", regex: /\bsynerg(?:y|ies|istic)\b/gi },
  { label: "paradigm", regex: /\bparadigm(?:s)?\b/gi },
  { label: "holistic", regex: /\bholistic(?:ally)?\b/gi },
  { label: "transformative", regex: /\btransformative\b/gi },
  { label: "groundbreaking", regex: /\bgroundbreaking\b/gi },
  { label: "ever-evolving", regex: /\bever[- ]evolving\b/gi },
  { label: "rapidly evolving", regex: /\brapidly\s+(?:evolving|changing)\b/gi },
  { label: "fast-changing", regex: /\bfast[- ]changing\b/gi },
  { label: "cornerstone", regex: /\bcornerstone\b/gi },
  { label: "myriad", regex: /\bmyriad\b/gi },
  { label: "plethora", regex: /\bplethora\b/gi },
  { label: "endeavor", regex: /\bendeavor(?:s|ed|ing)?\b/gi },
  { label: "meticulous", regex: /\bmeticulous(?:ly)?\b/gi },
  { label: "unwavering", regex: /\bunwavering\b/gi },
  { label: "spearhead", regex: /\bspearhead(?:s|ed|ing)?\b/gi },
  { label: "bolster", regex: /\bbolster(?:s|ed|ing)?\b/gi },
  { label: "in today's", regex: /\bin\s+today['’]s\s+(?:world|era|landscape|society)\b/gi },
  { label: "in the modern era", regex: /\bin\s+the\s+modern\s+(?:era|world|age)\b/gi },
  { label: "furthermore", regex: /\bfurthermore\b/gi },
  { label: "moreover", regex: /\bmoreover\b/gi },
  { label: "additionally", regex: /\badditionally\b/gi },
  { label: "consequently", regex: /\bconsequently\b/gi },
  { label: "importantly", regex: /(?:^|[.!?]\s+)importantly,?/gim },
  { label: "notably", regex: /(?:^|[.!?]\s+)notably,?/gim },
  { label: "ultimately", regex: /(?:^|[.!?]\s+)ultimately,?/gim },
  { label: "in conclusion", regex: /\bin\s+conclusion\b/gi },
  { label: "it is important to note", regex: /\bit\s+(?:is|'s)\s+(?:important|imperative|worth|crucial|essential)\s+to\s+note\b/gi },
  { label: "plays a crucial role", regex: /\bplays?\s+a\s+(?:crucial|vital|key|pivotal|significant)\s+role\b/gi },
  { label: "living beings", regex: /\bliving\s+beings\b/gi },
  { label: "countless", regex: /\bcountless\b/gi },
  { label: "sustenance", regex: /\bsustenance\b/gi },
  { label: "whereas", regex: /,\s+whereas\b/gi },
  { label: "mitigate", regex: /\bmitigat(?:e|es|ed|ing)\b/gi },
];

const PARTICIPIAL_TAIL_REGEX =
  /,\s+(?:ensuring|highlighting|underscoring|demonstrating|fostering|enabling|creating|making|allowing|giving|shifting|boosting|helping|improving|reducing|increasing|offering|providing|bringing|leaving|turning|forcing|preventing|stopping|cutting|slowing|supporting|maintaining|protecting|absorbing|releasing|producing|causing|affecting|shaping|guiding|driving|holding|binding|supplying|fighting|clearing|keeping|pulling|anchoring|leading\s+to|resulting\s+in|thereby\s+\w+)\b/gi;

const SYMMETRIC_TEMPLATE_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: "not only ... but also", regex: /\bnot\s+only\b[\s\S]{1,80}\bbut\s+also\b/gi },
  { label: "serves as a", regex: /\bserves\s+as\s+a\b/gi },
  { label: "when it comes to", regex: /\bwhen\s+it\s+comes\s+to\b/gi },
];

const THREE_ITEM_LIST_REGEX =
  /\b[a-z-]+(?:\s+[a-z-]+)?,\s+[a-z-]+(?:\s+[a-z-]+)?,\s+(?:and|or)\s+[a-z-]+(?:\s+[a-z-]+)?\b/gi;

const TEXTBOOK_OPENER_REGEX =
  /^(?:[A-Z][a-z]+(?:\s+[a-z]+){0,2}\s+(?:are|is)\s+(?:[a-z]+,\s*)*[a-z]+\s+(?:that|which)\b|(?:Through|By|With|Using|During|Without)\s+[a-z]+(?:\s+[a-z]+){0,3},)/;

/**
 * Deterministic PRNG (Mulberry32) so post-processing is reproducible in tests.
 */
function createRng(seed?: number): () => number {
  let state = (seed ?? Date.now()) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function splitSentences(text: string): string[] {
  const normalized = text
    .replace(/\r\n/g, "\n")
    .replace(/\n+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return [];

  const protectedText = normalized
    .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|vs|etc|e\.g|i\.e|U\.S|U\.K|a\.m|p\.m)\./gi, "$1<DOT>")
    .replace(/(\d)\.(\d)/g, "$1<DOT>$2");

  return protectedText
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“‘'(])/)
    .map((s) => s.replace(/<DOT>/g, ".").trim())
    .filter(Boolean);
}

function getWordTokens(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9']+/g) ?? [];
}

function computeNgramOverlap(a: string, b: string, n = 3): number {
  const tokensA = getWordTokens(a);
  const tokensB = getWordTokens(b);
  if (tokensA.length < n || tokensB.length < n) return 0;

  const setA = new Set<string>();
  for (let i = 0; i <= tokensA.length - n; i++) {
    setA.add(tokensA.slice(i, i + n).join(" "));
  }

  let hits = 0;
  let total = 0;
  for (let i = 0; i <= tokensB.length - n; i++) {
    total++;
    if (setA.has(tokensB.slice(i, i + n).join(" "))) {
      hits++;
    }
  }
  return total === 0 ? 0 : hits / total;
}

export function analyzeAiSignals(
  text: string,
  tone: Tone,
  sourceText?: string
): AiSignalReport {
  const sentences = splitSentences(text);
  const sentenceLengths = sentences.map((s) => s.split(/\s+/).filter(Boolean).length);
  const sentenceCount = sentenceLengths.length;

  const avgSentenceLength =
    sentenceCount > 0
      ? sentenceLengths.reduce((sum, len) => sum + len, 0) / sentenceCount
      : 0;

  let sentenceLengthStdDev = 0;
  let burstinessCv = 0;
  if (sentenceCount >= 2 && avgSentenceLength > 0) {
    const variance =
      sentenceLengths.reduce((sum, len) => sum + (len - avgSentenceLength) ** 2, 0) /
      sentenceCount;
    sentenceLengthStdDev = Math.sqrt(variance);
    burstinessCv = sentenceLengthStdDev / avgSentenceLength;
  }

  const tokens = getWordTokens(text);
  const typeTokenRatio = tokens.length ? new Set(tokens).size / tokens.length : 0;

  const aiPhraseHits: string[] = [];
  for (const pattern of AI_PHRASE_PATTERNS) {
    if (pattern.regex.test(text)) {
      aiPhraseHits.push(pattern.label);
    }
    pattern.regex.lastIndex = 0;
  }

  const participialTails = Array.from(text.matchAll(PARTICIPIAL_TAIL_REGEX)).map((m) =>
    m[0].trim()
  );

  const symmetricTemplates: string[] = [];
  for (const tpl of SYMMETRIC_TEMPLATE_PATTERNS) {
    if (tpl.regex.test(text)) {
      symmetricTemplates.push(tpl.label);
    }
    tpl.regex.lastIndex = 0;
  }

  const textbookPatterns: string[] = [];
  for (const sentence of sentences) {
    if (TEXTBOOK_OPENER_REGEX.test(sentence)) {
      textbookPatterns.push(`textbook opener: "${sentence.split(/\s+/).slice(0, 5).join(" ")}..."`);
    }
  }

  const stackedLists = text.match(THREE_ITEM_LIST_REGEX) || [];
  const stackedListsCount = stackedLists.length;

  const openers = sentences.map((s) => {
    const first = s.replace(/^["'“(]+/, "").split(/\s+/)[0] || "";
    return first.toLowerCase().replace(/[^a-z]/g, "");
  });
  const openerCounts = new Map<string, number>();
  for (const opener of openers) {
    if (!opener) continue;
    openerCounts.set(opener, (openerCounts.get(opener) || 0) + 1);
  }
  const repeatedOpeners: string[] = [];
  for (let i = 1; i < openers.length; i++) {
    if (openers[i] && openers[i] === openers[i - 1]) {
      repeatedOpeners.push(`consecutive "${openers[i]}"`);
    }
  }
  for (const [opener, count] of openerCounts.entries()) {
    if (sentenceCount >= 4 && count / sentenceCount >= 0.4) {
      repeatedOpeners.push(`overused "${opener}" (${count}/${sentenceCount})`);
    }
  }

  const emDashCount = (text.match(/—|--/g) || []).length;

  let structuralMirroring = false;
  if (sourceText) {
    const sourceSentences = splitSentences(sourceText);
    const trigramOverlap = computeNgramOverlap(sourceText, text, 3);
    if (
      sourceSentences.length >= 2 &&
      sentenceCount === sourceSentences.length &&
      trigramOverlap > 0.28
    ) {
      structuralMirroring = true;
    }
  }

  const issues: string[] = [];
  let riskScore = 0;

  if (aiPhraseHits.length > 0) {
    riskScore += Math.min(60, aiPhraseHits.length * 14);
    issues.push(`Replace AI-flagged phrases: ${aiPhraseHits.join(", ")}`);
  }

  if (textbookPatterns.length > 0) {
    riskScore += Math.min(28, textbookPatterns.length * 14);
    issues.push(
      `Reword textbook openings (${textbookPatterns.join("; ")}) into direct everyday observations`
    );
  }

  if (stackedListsCount >= 2) {
    riskScore += 15;
    issues.push(`Break up repeated 3-item comma lists (${stackedLists.join(" | ")})`);
  }

  if (participialTails.length > 0) {
    riskScore += Math.min(24, participialTails.length * 12);
    issues.push(`Split participial tail clauses (${participialTails.join(" | ")}) into direct statements`);
  }

  if (symmetricTemplates.length > 0) {
    riskScore += symmetricTemplates.length * 12;
    issues.push(`Replace templated phrasing: ${symmetricTemplates.join(", ")}`);
  }

  if (sentenceCount >= 3 && burstinessCv < 0.34) {
    riskScore += 20;
    issues.push(
      `Sentence lengths are too uniform (${sentenceLengths.join(", ")} words; stdDev=${sentenceLengthStdDev.toFixed(
        1
      )}). Mix short 3-7 word lines with longer 18-26 word multi-clause sentences.`
    );
  } else if (sentenceCount === 2 && Math.abs(sentenceLengths[0] - sentenceLengths[1]) <= 4) {
    riskScore += 14;
    issues.push(
      `Both sentences have nearly equal length (${sentenceLengths.join(", ")} words). Contrast a short sentence with a fuller one.`
    );
  }

  if (repeatedOpeners.length > 0) {
    riskScore += 12;
    issues.push(`Vary sentence openings (${repeatedOpeners.join(", ")})`);
  }

  if (emDashCount > 1) {
    riskScore += 10;
    issues.push(`Reduce em-dashes (${emDashCount} found)`);
  }

  if (structuralMirroring) {
    riskScore += 18;
    issues.push("Restructure sentence order and clause flow so it does not mirror the source");
  }

  if ((tone === "casual" || tone === "conversational") && /\b(it is|do not|cannot|they are|we are)\b/i.test(text)) {
    riskScore += 6;
  }

  return {
    riskScore: Math.min(100, riskScore),
    sentenceCount,
    avgSentenceLength: Number(avgSentenceLength.toFixed(1)),
    sentenceLengthStdDev: Number(sentenceLengthStdDev.toFixed(2)),
    sentenceLengths,
    burstinessCv: Number(burstinessCv.toFixed(2)),
    typeTokenRatio: Number(typeTokenRatio.toFixed(3)),
    bannedWordCount: aiPhraseHits.length,
    aiPhraseHits,
    participialTails,
    repeatedOpeners,
    symmetricTemplates,
    stackedListsCount,
    textbookPatterns,
    emDashCount,
    structuralMirroring,
    issues,
  };
}

/**
 * Masks protected segments (code blocks, inline code, URLs, and quoted spans)
 * so deterministic substitutions never touch citations, numbers inside quotes,
 * URLs, or code.
 */
function maskProtectedSegments(text: string): {
  masked: string;
  restore: (input: string) => string;
} {
  const placeholders: string[] = [];
  const tokenFor = (value: string): string => {
    const id = placeholders.push(value) - 1;
    return `\uE000PROT_${id}\uE001`;
  };

  const masked = text
    .replace(/```[\s\S]*?```/g, (m) => tokenFor(m))
    .replace(/`[^`\n]+`/g, (m) => tokenFor(m))
    .replace(/https?:\/\/[^\s)>\]]+/gi, (m) => tokenFor(m))
    .replace(/("[^"\n]*"|“[^”\n]*”)/g, (m) => tokenFor(m));

  const restore = (input: string): string =>
    input.replace(/\uE000PROT_(\d+)\uE001/g, (_m, idx) => placeholders[Number(idx)] ?? "");

  return { masked, restore };
}

const CONTRACTION_MAP: Array<[RegExp, (match: string) => string]> = [
  [
    /\b(?<!what |where |when |how |who |which |why |whether )(it) (is)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "I" ? "It's" : "it's"),
  ],
  [
    /\b(?<!what |where |when |how |who |which |why |whether )(that) (is)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "T" ? "That's" : "that's"),
  ],
  [
    /\b(?<!what |where |when |how |who |which |why |whether )(there) (is)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "T" ? "There's" : "there's"),
  ],
  [/\b(do) (not)\b/gi, (m) => (m[0] === "D" ? "Don't" : "don't")],
  [/\b(does) (not)\b/gi, (m) => (m[0] === "D" ? "Doesn't" : "doesn't")],
  [/\b(did) (not)\b/gi, (m) => (m[0] === "D" ? "Didn't" : "didn't")],
  [/\bcannot\b/gi, (m) => (m[0] === "C" ? "Can't" : "can't")],
  [/\b(will) (not)\b/gi, (m) => (m[0] === "W" ? "Won't" : "won't")],
  [
    /\b(?<!what |where |when |how |who |which |why |whether )(they) (are)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "T" ? "They're" : "they're"),
  ],
  [
    /\b(?<!what |where |when |how |who |which |why |whether )(we) (are)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "W" ? "We're" : "we're"),
  ],
];

const BANNED_WORD_SUBSTITUTIONS: Array<{
  regex: RegExp;
  replace: (match: string, tone: Tone) => string;
}> = [
  {
    regex: /\bdelve(?:s)?\s+into\b/gi,
    replace: (m) => (/delves/i.test(m) ? "looks into" : "look into"),
  },
  { regex: /\butilize\b/gi, replace: (m) => (m[0] === "U" ? "Use" : "use") },
  { regex: /\butilizes\b/gi, replace: (m) => (m[0] === "U" ? "Uses" : "uses") },
  { regex: /\butilized\b/gi, replace: (m) => (m[0] === "U" ? "Used" : "used") },
  { regex: /\butilizing\b/gi, replace: (m) => (m[0] === "U" ? "Using" : "using") },
  {
    regex: /\bparamount\b/gi,
    replace: (m, tone) =>
      tone === "academic" || tone === "formal"
        ? m[0] === "P"
          ? "Essential"
          : "essential"
        : m[0] === "P"
          ? "Key"
          : "key",
  },
  {
    regex: /\bfurthermore,\s*/gi,
    replace: (_m, tone) => (tone === "academic" ? "In addition, " : "Also, "),
  },
  {
    regex: /\bmoreover,\s*/gi,
    replace: (_m, tone) =>
      tone === "casual" || tone === "conversational" ? "Plus, " : "Beyond that, ",
  },
  { regex: /\badditionally,\s*/gi, replace: () => "Also, " },
  { regex: /,\s+whereas\b/gi, replace: () => ", while" },
  {
    regex: /\bstreamlines\b/gi,
    replace: (m) => (m[0] === "S" ? "Simplifies" : "simplifies"),
  },
  {
    regex: /\bstreamline\b/gi,
    replace: (m) => (m[0] === "S" ? "Simplify" : "simplify"),
  },
  {
    regex: /\bsustenance\b/gi,
    replace: (m) => (m[0] === "S" ? "Food" : "food"),
  },
  {
    regex: /\bcountless\b/gi,
    replace: (m) => (m[0] === "C" ? "Many" : "many"),
  },
  {
    regex: /\bmitigate\b/gi,
    replace: (m) => (m[0] === "M" ? "Reduce" : "reduce"),
  },
];

const CONNECTOR_SWAPS: Array<{
  regex: RegExp;
  plain: (match: string) => string;
}> = [
  { regex: /(?:^|[.!?]\s+)However,\s+/g, plain: (m) => m.replace(/However,\s+/, "But ") },
  { regex: /(?:^|[.!?]\s+)Therefore,\s+/g, plain: (m) => m.replace(/Therefore,\s+/, "So ") },
  { regex: /(?:^|[.!?]\s+)Consequently,\s+/g, plain: (m) => m.replace(/Consequently,\s+/, "So ") },
  { regex: /(?:^|[.!?]\s+)Nevertheless,\s+/g, plain: (m) => m.replace(/Nevertheless,\s+/, "Still, ") },
];

function varySentenceBurstiness(text: string, rng: () => number): string {
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim());
  if (!paragraphs.length) return text;

  const adjustedParagraphs = paragraphs.map((paragraph) => {
    const sentences = splitSentences(paragraph);
    if (sentences.length < 3) return paragraph;

    const lengths = sentences.map((s) => s.split(/\s+/).filter(Boolean).length);
    const mean = lengths.reduce((a, b) => a + b, 0) / lengths.length;
    const stdDev = Math.sqrt(
      lengths.reduce((a, b) => a + (b - mean) ** 2, 0) / lengths.length
    );
    const cv = mean > 0 ? stdDev / mean : 1;

    if (cv >= 0.34) return paragraph;

    // Pick one long sentence (>18 words) with a clean ", and " / ", but " / "; " boundary to split
    const nextSentences = [...sentences];
    const longIdx = nextSentences.findIndex(
      (s) => s.split(/\s+/).length >= 19 && /,\s+(?:and|but)\s+[a-z]|;\s+[a-z]/i.test(s)
    );
    if (longIdx !== -1) {
      const candidate = nextSentences[longIdx];
      const match = candidate.match(/^(.{25,}?)(?:,\s+(and|but)\s+|;\s+)([a-z].+)$/i);
      if (match) {
        const firstPart = match[1].trim().replace(/[,;]$/, "") + ".";
        const conj = match[2] ? `${match[2][0].toUpperCase()}${match[2].slice(1).toLowerCase()} ` : "";
        const rest = match[3].trim();
        const secondPart = conj
          ? `${conj}${rest}`
          : `${rest[0].toUpperCase()}${rest.slice(1)}`;
        nextSentences.splice(longIdx, 1, firstPart, secondPart);
        return nextSentences.join(" ");
      }
    }

    // Or merge two adjacent short sentences if all are uniform and short/medium
    if (nextSentences.length >= 4) {
      const idx = Math.floor(rng() * (nextSentences.length - 1));
      const a = nextSentences[idx];
      const b = nextSentences[idx + 1];
      if (a.split(/\s+/).length <= 12 && b.split(/\s+/).length <= 12 && !/[?!]$/.test(a)) {
        const merged = `${a.replace(/\.$/, "")}, and ${b[0].toLowerCase()}${b.slice(1)}`;
        nextSentences.splice(idx, 2, merged);
        return nextSentences.join(" ");
      }
    }

    return paragraph;
  });

  // Ensure uneven paragraph sizes if there is one long uniform wall of >= 5 sentences
  if (adjustedParagraphs.length === 1) {
    const sentences = splitSentences(adjustedParagraphs[0]);
    if (sentences.length >= 5) {
      const splitPoint = Math.max(2, Math.min(sentences.length - 2, Math.floor(sentences.length * (0.35 + rng() * 0.25))));
      return [
        sentences.slice(0, splitPoint).join(" "),
        sentences.slice(splitPoint).join(" "),
      ].join("\n\n");
    }
  }

  return adjustedParagraphs.join("\n\n");
}

/**
 * Probabilistic, capped, seedable post-processor that cleans LLM wrappers,
 * substitutes residual banned words, softens formal connectors, and nudges
 * uniform sentence/paragraph cadence without touching protected tokens.
 */
export function postProcessHumanizedText(
  rawText: string,
  options: PostProcessOptions = {}
): string {
  const tone: Tone = options.tone ?? "conversational";
  const intensity: Intensity = options.intensity ?? 2;
  const rng = createRng(options.seed);

  let text = rawText.trim();

  // Strip wrapper tags or leaked prefaces
  text = text
    .replace(/<\/?(?:source_text|reorganized_text|fact_sheet|draft|rewritten_text|output)>/gi, "")
    .replace(
      /^(?:here(?:'s| is)\s+(?:the\s+)?(?:rewritten|humanized|revised|edited)\s+(?:text|version)\s*:\s*)/i,
      ""
    )
    .trim();

  if (
    (text.startsWith('"') && text.endsWith('"') && text.indexOf('"', 1) === text.length - 1) ||
    (text.startsWith("```") && text.endsWith("```") && !text.slice(3, -3).includes("```"))
  ) {
    text = text.replace(/^```[a-z]*\n?/i, "").replace(/```$/, "").replace(/^"|"$/g, "").trim();
  }

  const { masked, restore } = maskProtectedSegments(text);
  let working = masked;

  // Normalize excess em-dashes (cap at 1 on light, convert others to commas)
  let emDashCount = 0;
  working = working.replace(/\s*—\s*/g, () => {
    emDashCount += 1;
    return emDashCount <= 1 && intensity === 1 ? " — " : ", ";
  });

  // Deterministic banned-word substitutions
  for (const rule of BANNED_WORD_SUBSTITUTIONS) {
    working = working.replace(rule.regex, (m) => rule.replace(m, tone));
  }

  // Probabilistic (~22%) formal-to-plain connector swaps on non-academic text
  if (tone !== "academic") {
    for (const swap of CONNECTOR_SWAPS) {
      working = working.replace(swap.regex, (m) => (rng() < 0.25 ? swap.plain(m) : m));
    }
  }

  // Natural contractions in casual/conversational tones
  if ((tone === "casual" || tone === "conversational") && intensity >= 2) {
    for (const [pattern, replacer] of CONTRACTION_MAP) {
      working = working.replace(pattern, replacer);
    }
  }

  // Nudge uniform sentence/paragraph variance when needed
  if (intensity >= 2) {
    working = varySentenceBurstiness(working, rng);
  }

  // Clean spacing before punctuation while preserving paragraph breaks
  working = working
    .replace(/[ \t]+([.,!?;:])/g, "$1")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return restore(working);
}

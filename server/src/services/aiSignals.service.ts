import type { Intensity, Tone } from "../types/humanize.types";

export interface AiSignalReport {
  riskScore: number;
  sentenceCount: number;
  avgSentenceLength: number;
  sentenceLengths: number[];
  burstinessCv: number;
  aiPhraseHits: string[];
  participialTails: string[];
  repeatedOpeners: string[];
  symmetricTemplates: string[];
  stackedListsCount: number;
  textbookPatterns: string[];
  emDashCount: number;
  uncontractedCount: number;
  structuralMirroring: boolean;
  issues: string[];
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
  { label: "navigate complexities", regex: /\bnavigat(?:e|ing)\s+the\s+complexit(?:y|ies)\b/gi },
  { label: "in today's", regex: /\bin\s+today['’]s\b/gi },
  { label: "in the modern era", regex: /\bin\s+the\s+modern\s+(?:era|world|age)\b/gi },
  { label: "digital world", regex: /\bdigital\s+world\b/gi },
  { label: "furthermore", regex: /\bfurthermore\b/gi },
  { label: "moreover", regex: /\bmoreover\b/gi },
  { label: "additionally", regex: /\badditionally\b/gi },
  { label: "consequently", regex: /\bconsequently\b/gi },
  { label: "importantly", regex: /(?:^|[.!?]\s+)importantly,?/gim },
  { label: "notably", regex: /(?:^|[.!?]\s+)notably,?/gim },
  { label: "ultimately", regex: /(?:^|[.!?]\s+)ultimately,?/gim },
  { label: "in conclusion", regex: /\bin\s+conclusion\b/gi },
  { label: "it is important to note", regex: /\bit\s+is\s+(?:important|imperative|worth|crucial|essential)\s+to\s+note\b/gi },
  { label: "plays a crucial role", regex: /\bplays?\s+a\s+(?:crucial|vital|key|pivotal|significant)\s+role\b/gi },
  { label: "boost productivity", regex: /\bboost(?:s|ing)?\s+productivity\b/gi },
  { label: "enhance productivity", regex: /\benhanc(?:e|es|ed|ing)\s+productivity\b/gi },
  { label: "optimize efficiency", regex: /\boptimiz(?:e|ing)\s+(?:operational\s+)?efficiency\b/gi },
  { label: "run more efficiently", regex: /\brun\s+more\s+efficiently\b/gi },
  { label: "all kinds of different", regex: /\ball\s+kinds\s+of\s+different\b/gi },
  { label: "wide range of", regex: /\bwide\s+range\s+of\b/gi },
  { label: "unprecedented", regex: /\bunprecedented\b/gi },
  { label: "increasingly prevalent", regex: /\bincreasingly\s+prevalent\b/gi },
  { label: "embracing", regex: /\bembracing\b/gi },
  { label: "countless", regex: /\bcountless\b/gi },
  { label: "sustenance", regex: /\bsustenance\b/gi },
  { label: "combat", regex: /\bcombat(?:s|ed|ing)?\b/gi },
  { label: "actively", regex: /\bactively\s+(?:fight|support|help|work|engage|promote)\b/gi },
  { label: "living beings", regex: /\bliving\s+beings\b/gi },
  { label: "whereas", regex: /,\s+whereas\b/gi },
  { label: "mitigate", regex: /\bmitigat(?:e|es|ed|ing)\b/gi },
  { label: "every single day", regex: /\bevery\s+single\s+day\b/gi },
];

const PARTICIPIAL_TAIL_REGEX =
  /,\s+(?:ensuring|highlighting|underscoring|demonstrating|fostering|enabling|creating|making|allowing|giving|shifting|boosting|helping|improving|reducing|increasing|offering|providing|bringing|leaving|turning|forcing|preventing|stopping|cutting|slowing|supporting|maintaining|protecting|absorbing|releasing|producing|causing|affecting|shaping|guiding|driving|holding|binding|supplying|fighting|clearing|keeping|pulling|anchoring|leading\s+to|resulting\s+in|thereby\s+\w+|[a-z]{3,}ing\s+(?:the|a|an|that|to|in|on|out|up|down|off|away|more|less|local|global|their|its|us|people))\b/gi;

const SYMMETRIC_TEMPLATE_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: "not only ... but also", regex: /\bnot\s+only\b[\s\S]{1,80}\bbut\s+also\b/gi },
  { label: "serves as a", regex: /\bserves\s+as\s+a\b/gi },
  { label: "when it comes to", regex: /\bwhen\s+it\s+comes\s+to\b/gi },
  { label: "while they also", regex: /\bwhile\s+they\s+also\b/gi },
];

const THREE_ITEM_LIST_REGEX =
  /\b[a-z-]+(?:\s+[a-z-]+)?,\s+[a-z-]+(?:\s+[a-z-]+)?,\s+(?:and|or)\s+[a-z-]+(?:\s+[a-z-]+)?\b/gi;

const TEXTBOOK_OPENER_REGEX =
  /^(?:[A-Z][a-z]+(?:\s+[a-z]+){0,2}\s+(?:are|is)\s+(?:[a-z]+,\s*)*[a-z]+\s+(?:that|which|[a-z]+ing)\b|(?:Through|By|With|Using|During|Without)\s+[a-z]+(?:\s+[a-z]+){0,3},)/;

const UNCONTRACTED_PAIR_REGEX =
  /\b(?<!what |where |when |how |who |which |why |whether )(it is|do not|cannot|will not|is not|are not|does not|did not|was not|were not|have not|has not|would not|could not|should not|they are|we are|you are|that is|there is)\b(?![.,;!?]|$)/gi;

/**
 * Splits prose into approximate sentences while avoiding breaks on common abbreviations
 * and decimal numbers.
 */
export function splitSentences(text: string): string[] {
  const normalized = text
    .replace(/\r\n/g, "\n")
    .replace(/\n+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return [];

  const protectedText = normalized
    .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|vs|etc|e\.g|i\.e|U\.S|U\.K)\./gi, "$1<DOT>")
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

/**
 * Analyzes candidate output for statistical, lexical, and structural signals
 * targeted by neural AI detectors such as GPTZero.
 */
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

  let burstinessCv = 0;
  if (sentenceCount >= 2 && avgSentenceLength > 0) {
    const variance =
      sentenceLengths.reduce((sum, len) => sum + (len - avgSentenceLength) ** 2, 0) /
      sentenceCount;
    const stdDev = Math.sqrt(variance);
    burstinessCv = stdDev / avgSentenceLength;
  }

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

  const isCasualOrConversational = tone === "casual" || tone === "conversational";
  const uncontractedMatches = isCasualOrConversational
    ? text.match(UNCONTRACTED_PAIR_REGEX) || []
    : [];
  const uncontractedCount = uncontractedMatches.length;

  let structuralMirroring = false;
  if (sourceText) {
    const sourceSentences = splitSentences(sourceText);
    const trigramOverlap = computeNgramOverlap(sourceText, text, 3);
    if (
      sourceSentences.length >= 2 &&
      sentenceCount === sourceSentences.length &&
      trigramOverlap > 0.22
    ) {
      structuralMirroring = true;
    }
  }

  const issues: string[] = [];
  let riskScore = 0;

  if (aiPhraseHits.length > 0) {
    riskScore += Math.min(60, aiPhraseHits.length * 14);
    issues.push(`Remove AI-flagged wording: ${aiPhraseHits.join(", ")}`);
  }

  if (textbookPatterns.length > 0) {
    riskScore += Math.min(30, textbookPatterns.length * 16);
    issues.push(
      `Drop textbook/encyclopedic sentence openings (${textbookPatterns.join("; ")}); start directly with an everyday observation or concrete verb`
    );
  }

  if (stackedListsCount >= 2) {
    riskScore += 18;
    issues.push(
      `Break up multiple parallel 3-item comma lists (${stackedLists.join(
        " | "
      )})—split items into natural pairs or weave them across separate sentences`
    );
  }

  if (participialTails.length > 0) {
    riskScore += Math.min(25, participialTails.length * 12);
    issues.push(
      `Break up participial tail clauses (${participialTails.join(" | ")}) into direct statements or separate sentences`
    );
  }

  if (symmetricTemplates.length > 0) {
    riskScore += symmetricTemplates.length * 12;
    issues.push(`Replace templated phrasing: ${symmetricTemplates.join(", ")}`);
  }

  if (sentenceCount >= 3 && burstinessCv < 0.36) {
    riskScore += 22;
    const maxLen = Math.max(...sentenceLengths);
    if (avgSentenceLength < 11 && maxLen < 16) {
      issues.push(
        `All sentences are short and choppy (${sentenceLengths.join(
          ", "
        )} words; CV=${burstinessCv.toFixed(
          2
        )}). Merge two related sentences into one fuller 18-26 word sentence while keeping one or two short sentences (4-8 words) for real contrast.`
      );
    } else {
      issues.push(
        `Sentence lengths are too uniform (${sentenceLengths.join(
          ", "
        )} words; CV=${burstinessCv.toFixed(
          2
        )}). Mix at least one short sentence (4-8 words) with at least one longer multi-clause sentence (18-28 words).`
      );
    }
  } else if (
    sentenceCount === 2 &&
    Math.abs(sentenceLengths[0] - sentenceLengths[1]) <= 4
  ) {
    riskScore += 16;
    issues.push(
      `Both sentences are nearly the same length (${sentenceLengths.join(
        ", "
      )} words). Make one sentence crisp and short (5-8 words) and expand or combine clauses in the other (16-24 words).`
    );
  }

  if (repeatedOpeners.length > 0) {
    riskScore += 12;
    issues.push(`Vary sentence openings (${repeatedOpeners.join(", ")})`);
  }

  if (emDashCount > 1) {
    riskScore += 10;
    issues.push(`Reduce em-dashes (${emDashCount} found); use commas or periods instead`);
  }

  if (isCasualOrConversational && uncontractedCount > 0) {
    riskScore += Math.min(18, uncontractedCount * 6);
    issues.push(
      `Use natural contractions for ${tone} tone (found ${uncontractedCount} uncontracted forms like "${uncontractedMatches
        .slice(0, 3)
        .join('", "')}")`
    );
  }

  if (structuralMirroring) {
    riskScore += 20;
    issues.push(
      "Draft mirrors the source sentence structure and clause order too closely; reorder ideas and merge or split sentences"
    );
  }

  return {
    riskScore: Math.min(100, riskScore),
    sentenceCount,
    avgSentenceLength: Number(avgSentenceLength.toFixed(1)),
    sentenceLengths,
    burstinessCv: Number(burstinessCv.toFixed(2)),
    aiPhraseHits,
    participialTails,
    repeatedOpeners,
    symmetricTemplates,
    stackedListsCount,
    textbookPatterns,
    emDashCount,
    uncontractedCount,
    structuralMirroring,
    issues,
  };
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
    /\b(is) (not)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "I" ? "Isn't" : "isn't"),
  ],
  [
    /\b(are) (not)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "A" ? "Aren't" : "aren't"),
  ],
  [
    /\b(was) (not)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "W" ? "Wasn't" : "wasn't"),
  ],
  [
    /\b(were) (not)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "W" ? "Weren't" : "weren't"),
  ],
  [/\b(have) (not)\b/gi, (m) => (m[0] === "H" ? "Haven't" : "haven't")],
  [/\b(has) (not)\b/gi, (m) => (m[0] === "H" ? "Hasn't" : "hasn't")],
  [/\b(would) (not)\b/gi, (m) => (m[0] === "W" ? "Wouldn't" : "wouldn't")],
  [/\b(could) (not)\b/gi, (m) => (m[0] === "C" ? "Couldn't" : "couldn't")],
  [/\b(should) (not)\b/gi, (m) => (m[0] === "S" ? "Shouldn't" : "shouldn't")],
  [
    /\b(?<!what |where |when |how |who |which |why |whether )(they) (are)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "T" ? "They're" : "they're"),
  ],
  [
    /\b(?<!what |where |when |how |who |which |why |whether )(we) (are)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "W" ? "We're" : "we're"),
  ],
  [
    /\b(?<!what |where |when |how |who |which |why |whether )(you) (are)\b(?![.,;!?]|$)/gi,
    (m) => (m[0] === "Y" ? "You're" : "you're"),
  ],
];

const DETERMINISTIC_BUZZWORD_FALLBACKS: Array<{
  regex: RegExp;
  replace: (match: string, tone: Tone) => string;
}> = [
  {
    regex: /\bdelve(?:s)?\s+into\b/gi,
    replace: (m) => (/delves/i.test(m) ? "looks into" : "look into"),
  },
  {
    regex: /\butilize\b/gi,
    replace: (m) => (m[0] === "U" ? "Use" : "use"),
  },
  {
    regex: /\butilizes\b/gi,
    replace: (m) => (m[0] === "U" ? "Uses" : "uses"),
  },
  {
    regex: /\butilized\b/gi,
    replace: (m) => (m[0] === "U" ? "Used" : "used"),
  },
  {
    regex: /\butilizing\b/gi,
    replace: (m) => (m[0] === "U" ? "Using" : "using"),
  },
  {
    regex: /\bparamount\b/gi,
    replace: (m, tone) =>
      tone === "academic" || tone === "formal"
        ? m[0] === "P"
          ? "Essential"
          : "essential"
        : m[0] === "P"
          ? "Critical"
          : "critical",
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
  {
    regex: /\badditionally,\s*/gi,
    replace: () => "Also, ",
  },
  {
    regex: /\bembracing\b/gi,
    replace: (m, tone) =>
      tone === "academic" || tone === "formal"
        ? m[0] === "E"
          ? "Adopting"
          : "adopting"
        : m[0] === "E"
          ? "Using"
          : "using",
  },
  {
    regex: /,\s+whereas\b/gi,
    replace: () => ", while",
  },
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
];

function applyOutsideQuotes(
  text: string,
  transform: (segment: string) => string
): string {
  const parts = text.split(/("[^"\n]*"|“[^”\n]*”)/g);
  return parts
    .map((part, idx) => (idx % 2 === 1 ? part : transform(part)))
    .join("");
}

/**
 * Cleans up residual LLM formatting artifacts, overused em-dashes, and
 * tone-mismatched contractions after generation.
 */
export function postProcessHumanizedText(
  rawText: string,
  tone: Tone,
  intensity: Intensity
): string {
  let text = rawText.trim();

  text = text
    .replace(/<\/?(?:source_text|fact_sheet|draft|rewritten_text|output)>/gi, "")
    .replace(
      /^(?:here(?:'s| is)\s+(?:the\s+)?(?:rewritten|humanized|revised|edited)\s+(?:text|version)\s*:\s*)/i,
      ""
    )
    .trim();

  if (
    (text.startsWith('"') && text.endsWith('"') && text.indexOf('"', 1) === text.length - 1) ||
    (text.startsWith("```") && text.endsWith("```"))
  ) {
    text = text.replace(/^```[a-z]*\n?/i, "").replace(/```$/, "").replace(/^"|"$/g, "").trim();
  }

  let emDashSeen = 0;
  text = text.replace(/\s*—\s*/g, () => {
    emDashSeen += 1;
    return emDashSeen <= 1 && intensity === 1 ? " — " : ", ";
  });

  text = applyOutsideQuotes(text, (segment) => {
    let updated = segment;
    for (const rule of DETERMINISTIC_BUZZWORD_FALLBACKS) {
      updated = updated.replace(rule.regex, (m) => rule.replace(m, tone));
    }

    if ((tone === "casual" || tone === "conversational") && intensity >= 2) {
      for (const [pattern, replacer] of CONTRACTION_MAP) {
        updated = updated.replace(pattern, replacer);
      }
    }

    return updated;
  });

  text = text
    .replace(/[ \t]+([.,!?;:])/g, "$1")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return text;
}

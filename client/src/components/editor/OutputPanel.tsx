import { diffWords } from "diff";
import { Check, Copy, Download, GitCompare, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import toast from "react-hot-toast";
import type { HumanizeResponse } from "../../types/humanize";

const PROTECTED_TOKEN_PATTERN =
  /https?:\/\/[^\s<>"'“”]+|www\.[^\s<>"'“”]+|\[[^\]\n]{1,80}\]|\([A-Z][^()\n]{1,80}\b(?:19|20)\d{2}[a-z]?\)|"(?:[^"\n]|\\")+"|'(?:[^'\n]|\\')+'|“[^”\n]{1,160}”|‘[^’\n]{1,160}’|\b\d+(?:[.,]\d+)*(?:%|[a-zA-Z]{1,4})?/g;

function findProtectedTokens(text: string) {
  return new Set(text.match(PROTECTED_TOKEN_PATTERN) ?? []);
}

function renderVerifiedText(
  text: string,
  preservedTokens: Set<string>,
  keyPrefix: string,
): ReactNode[] {
  const matcher = new RegExp(PROTECTED_TOKEN_PATTERN.source, "g");
  const parts: ReactNode[] = [];
  let cursor = 0;
  let tokenIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = matcher.exec(text)) !== null) {
    const token = match[0];
    if (match.index > cursor) {
      parts.push(text.slice(cursor, match.index));
    }

    if (preservedTokens.has(token)) {
      parts.push(
        <mark
          key={`${keyPrefix}-verified-${tokenIndex}`}
          className="rounded-sm bg-amber-100/80 px-0.5 text-inherit ring-1 ring-inset ring-amber-300/60 dark:bg-amber-400/15 dark:ring-amber-300/30"
          title="Also present in your original text"
        >
          {token}
        </mark>,
      );
    } else {
      parts.push(token);
    }
    cursor = match.index + token.length;
    tokenIndex += 1;
  }

  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }

  return parts;
}

interface OutputPanelProps {
  originalText: string;
  result: HumanizeResponse | null;
  isLoading: boolean;
}

export function OutputPanel({
  originalText,
  result,
  isLoading,
}: OutputPanelProps) {
  const [copied, setCopied] = useState(false);
  const [showDiff, setShowDiff] = useState(false);
  const [verifyFacts, setVerifyFacts] = useState(false);

  const outputText = result?.humanizedText ?? "";
  const outputWords = outputText.trim()
    ? outputText.trim().split(/\s+/).filter(Boolean).length
    : 0;

  const wordChanges = useMemo(() => {
    if (!showDiff || !outputText || !originalText.trim()) return [];
    return diffWords(originalText.trim(), outputText);
  }, [showDiff, originalText, outputText]);

  const preservedTokens = useMemo(
    () => findProtectedTokens(originalText),
    [originalText],
  );
  const preservedCount = useMemo(
    () =>
      (outputText.match(PROTECTED_TOKEN_PATTERN) ?? []).filter((token) =>
        preservedTokens.has(token),
      ).length,
    [outputText, preservedTokens],
  );

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      toast.error("Failed to copy text");
    }
  };

  const handleDownload = () => {
    if (!outputText) return;
    try {
      const blob = new Blob([outputText], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `humanized-${result?.tone ?? "text"}.txt`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success("Downloaded successfully!");
    } catch (err) {
      toast.error("Failed to download file");
    }
  };

  return (
    <div className="flex min-h-[380px] flex-col rounded-2xl border border-stone-200 bg-white shadow-xs lg:min-h-[460px]">
      <div className="flex items-center justify-between border-b border-stone-100 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
            Humanized Text
          </h2>
          {result && (
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
              {result.tone}
            </span>
          )}
        </div>

        {outputText && (
          <div className="flex flex-wrap items-center justify-end gap-1">
            <button
              type="button"
              onClick={() => setShowDiff(!showDiff)}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
                showDiff
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-zinc-500 hover:bg-stone-100 hover:text-zinc-800"
              }`}
            >
              <GitCompare className="h-3.5 w-3.5" />
              {showDiff ? "Hide diff" : "Show diff"}
            </button>
            <button
              type="button"
              onClick={() => setVerifyFacts(!verifyFacts)}
              aria-pressed={verifyFacts}
              title="Highlight numbers, quotes, citations, and URLs carried over from the original"
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
                verifyFacts
                  ? "bg-amber-100 text-amber-900"
                  : "text-zinc-500 hover:bg-stone-100 hover:text-zinc-800"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Verify facts
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-stone-100 hover:text-zinc-800"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              title="Download as .txt"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-stone-100 hover:text-zinc-800"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-5">
        {isLoading ? (
          <div className="space-y-3">
            <div className="h-4 w-11/12 animate-pulse rounded bg-stone-200" />
            <div className="h-4 w-full animate-pulse rounded bg-stone-200" />
            <div className="h-4 w-10/12 animate-pulse rounded bg-stone-200" />
            <div className="h-4 w-9/12 animate-pulse rounded bg-stone-200" />
          </div>
        ) : outputText ? (
          showDiff ? (
            <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-800">
              {wordChanges.map((part, idx) => {
                if (part.added) {
                  return (
                    <span
                      key={idx}
                      className="rounded bg-emerald-100 px-0.5 font-medium text-emerald-700"
                    >
                      {verifyFacts
                        ? renderVerifiedText(
                            part.value,
                            preservedTokens,
                            `diff-added-${idx}`,
                          )
                        : part.value}
                    </span>
                  );
                }
                if (part.removed) {
                  return (
                    <span
                      key={idx}
                      className="rounded bg-red-100 px-0.5 text-red-600 line-through opacity-70"
                    >
                      {part.value}
                    </span>
                  );
                }
                return (
                  <span key={idx}>
                    {verifyFacts
                      ? renderVerifiedText(
                          part.value,
                          preservedTokens,
                          `diff-unchanged-${idx}`,
                        )
                      : part.value}
                  </span>
                );
              })}
            </p>
          ) : (
            <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-800">
              {verifyFacts
                ? renderVerifiedText(outputText, preservedTokens, "output")
                : outputText}
            </p>
          )
        ) : (
          <div className="flex h-full flex-col justify-center gap-4 opacity-60" aria-label="Example output preview">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Diff preview
              </p>
              <span className="font-mono text-[11px] text-zinc-400">before → after</span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-500">
              The <span className="rounded bg-rose-100 px-0.5 text-rose-700 line-through">implementation of the system allows for</span>{" "}
              <span className="rounded bg-emerald-100 px-0.5 font-medium text-emerald-700">system helps</span>{" "}
              teams to <span className="rounded bg-rose-100 px-0.5 text-rose-700 line-through">achieve improved efficiency</span>{" "}
              <span className="rounded bg-emerald-100 px-0.5 font-medium text-emerald-700">work more efficiently</span>.
            </p>
            <div className="flex flex-wrap items-center gap-2 border-t border-stone-200 pt-3 text-[11px] text-zinc-500">
              <span className="rounded-md bg-stone-100 px-2 py-1">Cadence varied</span>
              <span className="rounded-md bg-stone-100 px-2 py-1">18 → 10 words</span>
              <span className="rounded-md bg-amber-50 px-2 py-1 text-amber-700">Facts preserved</span>
            </div>
          </div>
        )}
        {outputText && verifyFacts && (
          <p className="mt-4 border-t border-stone-100 pt-3 text-xs text-zinc-500" role="status">
            {preservedCount
              ? `${preservedCount} preserved ${preservedCount === 1 ? "detail" : "details"} highlighted from your original text.`
              : "No matching numbers, quotes, citations, or URLs found in the output."}
          </p>
        )}
      </div>

      {outputText && (
        <div className="border-t border-stone-100 px-4 py-2.5 text-xs text-zinc-500">
          <div className="flex items-center gap-3 font-mono">
            <span>{outputWords} words</span>
          </div>
        </div>
      )}
    </div>
  );
}

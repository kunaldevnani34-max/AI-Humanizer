import { diffWords } from "diff";
import { Check, Copy, Download, GitCompare, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import type { HumanizeResponse } from "../../types/humanize";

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

  const outputText = result?.humanizedText ?? "";
  const outputWords = outputText.trim()
    ? outputText.trim().split(/\s+/).filter(Boolean).length
    : 0;

  const wordChanges = useMemo(() => {
    if (!showDiff || !outputText || !originalText.trim()) return [];
    return diffWords(originalText.trim(), outputText);
  }, [showDiff, originalText, outputText]);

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
          <div className="flex items-center gap-2">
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
                      {part.value}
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
                return <span key={idx}>{part.value}</span>;
              })}
            </p>
          ) : (
            <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-zinc-800">
              {outputText}
            </p>
          )
        ) : (
          <div className="flex h-full items-center justify-center text-center">
            <div className="space-y-2">
              <Sparkles className="mx-auto h-8 w-8 text-zinc-300" />
              <p className="text-sm text-zinc-400">
                Your humanized content will appear here...
              </p>
            </div>
          </div>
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

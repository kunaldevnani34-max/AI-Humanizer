import { ArrowDown, ArrowRight, CheckCircle2, Sparkles, Wand2 } from "lucide-react";
import { useState } from "react";
import type { Tone } from "../../types/humanize";

interface HeroSectionProps {
  onJumpToStudio: () => void;
  onTrySampleInStudio: () => void;
}

const PREVIEW_EXAMPLES: Record<
  Tone,
  {
    label: string;
    output: string;
    cadenceNote: string;
    sentenceRange: string;
  }
> = {
  conversational: {
    label: "Conversational",
    output:
      "Organizations need smart AI tools right now. When those systems actually talk to each other without friction, teams get far more done across everyday work—without having to babysit every handoff.",
    cadenceNote: "Removed 7 AI clichés • Asymmetric rhythm",
    sentenceRange: "7 → 24 words",
  },
  casual: {
    label: "Casual",
    output:
      "Companies really need decent AI tools these days. Get those systems talking to each other properly and suddenly everyone's getting way more done on regular daily tasks.",
    cadenceNote: "Natural contractions • Everyday verbs",
    sentenceRange: "8 → 19 words",
  },
  formal: {
    label: "Formal",
    output:
      "Modern organizations rely on practical AI tools to keep operations efficient. Once those systems connect cleanly across daily workflows, teams deliver noticeably stronger output.",
    cadenceNote: "Direct active voice • Zero fluff",
    sentenceRange: "12 → 14 words",
  },
  academic: {
    label: "Academic",
    output:
      "Applied AI tools play a direct role in improving operational efficiency. When software components integrate cleanly across workflows, teams sustain higher output with fewer bottlenecks.",
    cadenceNote: "Preserves precision • Cuts boilerplate",
    sentenceRange: "11 → 14 words",
  },
};

const SOURCE_PREVIEW =
  "In today's rapidly evolving digital landscape, leveraging cutting-edge artificial intelligence solutions is paramount for organizations seeking to optimize operational efficiency. Furthermore, it is imperative to note that seamless integration facilitates enhanced productivity across multifaceted workflows.";

export function HeroSection({
  onJumpToStudio,
  onTrySampleInStudio,
}: HeroSectionProps) {
  const [previewTone, setPreviewTone] = useState<Tone>("conversational");
  const activePreview = PREVIEW_EXAMPLES[previewTone];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-stone-200/80 bg-gradient-to-b from-white via-[#FAFAF8] to-[#F4F3EE]"
    >
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Value proposition & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>4-Stage Rewrite Engine • Meaning-Verified</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display mt-5 text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
            >
              Turn stiff AI drafts into{" "}
              <span className="font-serif-accent bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text font-normal italic text-transparent">
                natural human
              </span>{" "}
              writing.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Stop pasting robotic boilerplate full of{" "}
              <span className="font-mono text-xs text-zinc-700">delve</span>,{" "}
              <span className="font-mono text-xs text-zinc-700">paramount</span>, and flat
              sentence cadence. Our multi-stage pipeline restructures ideas, rewrites in a
              real human voice, varies rhythm, and verifies meaning.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onJumpToStudio}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <Wand2 className="h-4 w-4" />
                Open Humanizer Studio
                <ArrowDown className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onTrySampleInStudio}
                className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 shadow-xs transition-colors hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700"
              >
                Load Sample &amp; Test
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-stone-200/80 pt-6 text-xs text-zinc-600 sm:grid-cols-4">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>4 Voice Personas</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>3 Rewrite Depths</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>Quotes &amp; URLs Safe</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>Live Diff View</span>
              </div>
            </dl>
          </div>

          {/* Right column: Interactive Before/After Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xl shadow-stone-900/5 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-1 text-xs font-semibold text-zinc-600">
                    Interactive Example
                  </span>
                </div>

                <div className="flex flex-wrap gap-1 rounded-lg bg-stone-100 p-1">
                  {(Object.keys(PREVIEW_EXAMPLES) as Tone[]).map((toneKey) => {
                    const selected = previewTone === toneKey;
                    return (
                      <button
                        key={toneKey}
                        type="button"
                        onClick={() => setPreviewTone(toneKey)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          selected
                            ? "bg-white text-indigo-700 shadow-2xs"
                            : "text-zinc-600 hover:text-zinc-900"
                        }`}
                      >
                        {PREVIEW_EXAMPLES[toneKey].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 space-y-3.5">
                {/* Before block */}
                <div className="rounded-xl border border-rose-200/70 bg-rose-50/50 p-3.5">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-rose-700">
                    <span>Before • Robotic AI Draft</span>
                    <span className="rounded bg-rose-100 px-1.5 py-0.5 font-mono text-[10px]">
                      Flat rhythm • 9 clichés
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                    {SOURCE_PREVIEW}
                  </p>
                </div>

                {/* After block */}
                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    <span>After • {activePreview.label} Human Voice</span>
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px]">
                      {activePreview.sentenceRange}
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-zinc-800">
                    {activePreview.output}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between border-t border-emerald-200/60 pt-2 text-[11px] text-emerald-800">
                    <span>{activePreview.cadenceNote}</span>
                    <span className="font-mono font-medium">Meaning: Preserved</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import {
  Activity,
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  Feather,
  GitCompare,
  GraduationCap,
  History,
  Layers,
  ShieldCheck,
  Sliders,
  Sparkles,
} from "lucide-react";

interface LandingSectionsProps {
  onJumpToStudio: () => void;
}

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Structural Reordering",
    description:
      "Breaks dictionary-style openers, splits tidy three-item lists, and reorders ideas so the output stops mirroring AI sentence skeletons.",
    icon: Layers,
    accent: "bg-indigo-50 text-indigo-600 border-indigo-100",
  },
  {
    step: "02",
    title: "Persona Voice Rewrite",
    description:
      "Rewrites from the reorganized outline in your chosen tone using high-diversity sampling, human cadence samples, and a strict banned-cliché list.",
    icon: Feather,
    accent: "bg-violet-50 text-violet-600 border-violet-100",
  },
  {
    step: "03",
    title: "Rhythm & Signal Pass",
    description:
      "Runs deterministic post-processing to smooth connectors, add natural contractions, vary sentence length, and keep quotes, numbers, and URLs untouched.",
    icon: Activity,
    accent: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    step: "04",
    title: "Meaning Verification",
    description:
      "Cross-checks the final draft against your original text. If any fact, number, or qualifier drifted, it automatically retries before returning.",
    icon: ShieldCheck,
    accent: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
];

const FEATURES = [
  {
    title: "Sentence Burstiness Control",
    description:
      "Mixes crisp 4–7 word lines with fuller multi-clause sentences so your prose avoids flat, metronomic pacing.",
    icon: Activity,
  },
  {
    title: "Cliché & Filler Scrubbing",
    description:
      "Actively blocks overused LLM tell-words like delve, paramount, tapestry, furthermore, and participial tail clauses.",
    icon: Sparkles,
  },
  {
    title: "Protected Facts, Quotes & URLs",
    description:
      "Code blocks, inline snippets, links, citations, numbers, and quoted spans are masked before post-processing.",
    icon: ShieldCheck,
  },
  {
    title: "4 Tones × 3 Intensities",
    description:
      "Switch cleanly between Casual, Conversational, Formal, and Academic voices with Light, Medium, or Strong depth.",
    icon: Sliders,
  },
  {
    title: "Word-by-Word Diff View",
    description:
      "Toggle Show diff right inside the output panel to inspect every added and removed phrase before copying.",
    icon: GitCompare,
  },
  {
    title: "Saved Rewrite History",
    description:
      "Sign in to store your original and humanized drafts with tone, intensity, and word count for instant reload.",
    icon: History,
  },
];

const USE_CASES = [
  {
    role: "Bloggers & Creators",
    tone: "Conversational / Casual",
    description:
      "Turn stiff outlines into articles and newsletters that carry natural rhythm and readable transitions.",
    icon: BookOpen,
  },
  {
    role: "Professionals & Teams",
    tone: "Formal / Conversational",
    description:
      "Clean up proposals, memos, and client emails so they read direct and confident without corporate buzzwords.",
    icon: Briefcase,
  },
  {
    role: "Researchers & Students",
    tone: "Academic",
    description:
      "Polish clarity and flow while preserving technical terms, numbers, caveats, and exact citations.",
    icon: GraduationCap,
  },
];

const FAQS = [
  {
    question: "How is this different from a simple synonym spinner?",
    answer:
      "Synonym spinners swap words in place and leave identical sentence cadence, which readers and detectors recognize immediately. This pipeline first reorganizes structure, rewrites in a distinct human persona, applies a deterministic rhythm and cliché pass, and finally verifies that facts and meaning stayed intact.",
  },
  {
    question: "Will it change my quotes, numbers, citations, or links?",
    answer:
      "No. Both the LLM prompt rules and the deterministic post-processor protect URLs, code blocks, quoted text, numbers, names, and citations, and the final meaning-check step rejects drafts that drop or alter factual details.",
  },
  {
    question: "Which tone and intensity should I choose?",
    answer:
      "Use Conversational + Medium for most everyday drafts, blogs, and emails. Choose Casual + Strong when you want maximum structural variety and contractions, or Academic / Formal + Light–Medium when preserving technical wording and formal register matters most.",
  },
  {
    question: "Why do I need to sign in to humanize text?",
    answer:
      "Signing in protects the backend Gemini quota from abuse and automatically saves your before/after rewrites to your personal History drawer so you can reload or compare past drafts anytime.",
  },
  {
    question: "What are my responsibilities when using AI rewriting tools?",
    answer:
      "You are responsible for reviewing every generated output for accuracy and following your school's, publisher's, or employer's AI-use and disclosure policies.",
  },
];

export function LandingSections({ onJumpToStudio }: LandingSectionsProps) {
  return (
    <>
      {/* How It Works */}
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className="border-t border-stone-200/80 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
              How It Works
            </span>
            <h2
              id="how-it-works-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
            >
              Four focused stages, not one generic prompt
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Each stage handles a single job—separating structure, voice, statistical
              rhythm, and factual accuracy.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PIPELINE_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.step}
                  className="group relative flex flex-col rounded-2xl border border-stone-200 bg-[#FAFAF8] p-6 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:shadow-lg hover:shadow-stone-900/5"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-zinc-400">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-lg font-bold text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Bento */}
      <section
        id="features"
        aria-labelledby="features-heading"
        className="border-t border-stone-200/80 bg-[#FAFAF8] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Capabilities
              </span>
              <h2
                id="features-heading"
                className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
              >
                Built for natural cadence and factual trust
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-600">
              Designed to remove robotic patterns without turning your text into slang-heavy
              gibberish or altering what you meant to say.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs transition-shadow hover:shadow-md"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-4 text-base font-bold text-zinc-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section
        id="use-cases"
        aria-labelledby="use-cases-heading"
        className="border-t border-stone-200/80 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Who It&apos;s For
            </span>
            <h2
              id="use-cases-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
            >
              Tailored voices for real workflows
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.role}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAFAF8] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-2xs">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700">
                        {item.tone}
                      </span>
                    </div>
                    <h3 className="font-display mt-4 text-lg font-bold text-zinc-900">
                      {item.role}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <Check className="h-3.5 w-3.5" />
                    <span>Meaning &amp; formatting preserved</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-stone-200/80 bg-[#FAFAF8] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
              FAQ
            </span>
            <h2
              id="faq-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-900"
            >
              Common questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-2xs open:border-indigo-200 open:ring-2 open:ring-indigo-100/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-zinc-900 sm:text-base">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-180 group-open:text-indigo-600" />
                </summary>
                <p className="mt-3 border-t border-stone-100 pt-3 text-sm leading-relaxed text-zinc-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-600 to-violet-700 p-8 text-center text-white shadow-lg shadow-indigo-600/15 sm:p-10">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Ready to clean up your next draft?
            </h3>
            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-indigo-100">
              Paste your text into the studio, pick a voice and rewrite depth, and compare
              every change word by word.
            </p>
            <button
              type="button"
              onClick={onJumpToStudio}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-indigo-50"
            >
              Start Humanizing Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

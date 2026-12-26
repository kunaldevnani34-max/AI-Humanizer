import { Loader2, Sparkles, Lock } from "lucide-react";
import type { Intensity, Tone } from "../../types/humanize";

interface ControlsBarProps {
  tone: Tone;
  onToneChange: (tone: Tone) => void;
  intensity: Intensity;
  onIntensityChange: (intensity: Intensity) => void;
  onHumanize: () => void;
  isLoading: boolean;
  canSubmit: boolean;
  isLoggedIn?: boolean;
}

const TONE_OPTIONS: { value: Tone; label: string; hint: string }[] = [
  { value: "casual", label: "Casual", hint: "“Here’s the simple version.”" },
  { value: "conversational", label: "Conversational", hint: "“Let’s make this easier to follow.”" },
  { value: "formal", label: "Formal", hint: "“This approach is more effective.”" },
  { value: "academic", label: "Academic", hint: "“The findings support this approach.”" },
];

const DEPTH_OPTIONS: { value: Intensity; label: string; hint: string }[] = [
  { value: 1, label: "Tidy", hint: "Keep the structure; smooth the wording" },
  { value: 2, label: "Rewrite", hint: "Reshape sentences while keeping the point" },
  { value: 3, label: "Rebuild", hint: "Rework the flow from the ground up" },
];

export function ControlsBar({
  tone,
  onToneChange,
  intensity,
  onIntensityChange,
  onHumanize,
  isLoading,
  canSubmit,
  isLoggedIn = false,
}: ControlsBarProps) {
  const activeDepth = DEPTH_OPTIONS[intensity - 1];

  return (
    <section
      aria-label="Rewriting controls"
      className="flex flex-col gap-4 rounded-xl border border-stone-200 bg-white p-4 shadow-xs"
    >
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-600">
          Voice
        </h3>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {TONE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onToneChange(option.value)}
              aria-pressed={tone === option.value}
              className={`rounded-lg border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                tone === option.value
                  ? "border-indigo-300 bg-indigo-50 text-indigo-800"
                  : "border-stone-200 bg-white text-zinc-700 hover:border-stone-300 hover:bg-stone-50"
              }`}
            >
              <span className="block text-sm font-semibold">{option.label}</span>
              <span className="mt-0.5 block truncate text-[11px] text-zinc-500">
                {option.hint}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-stone-100 pt-4 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <label htmlFor="rewrite-depth" className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
              Depth
            </label>
            <span className="text-xs text-zinc-500">{activeDepth.hint}</span>
          </div>
          <input
            id="rewrite-depth"
            type="range"
            min={1}
            max={3}
            step={1}
            value={intensity}
            aria-label="Rewrite depth"
            aria-valuetext={activeDepth.label}
            onChange={(event) => {
              const nextValue = Number(event.currentTarget.value);
              if (nextValue === 1 || nextValue === 2 || nextValue === 3) {
                onIntensityChange(nextValue);
              }
            }}
            className="h-2 w-full cursor-pointer accent-indigo-600"
          />
          <div className="mt-1 flex justify-between text-[11px] font-medium text-zinc-500">
            {DEPTH_OPTIONS.map((option) => (
              <span key={option.value} className={intensity === option.value ? "text-indigo-700" : ""}>
                {option.label}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onHumanize}
          disabled={!canSubmit || isLoading}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Humanizing...
            </>
          ) : !isLoggedIn ? (
            <>
              <Lock className="h-4 w-4" />
              Login to Humanize
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Humanize
            </>
          )}
        </button>
      </div>
    </section>
  );
}

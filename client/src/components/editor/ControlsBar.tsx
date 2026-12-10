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
  { value: "casual", label: "Casual", hint: "Relaxed, everyday phrasing" },
  { value: "conversational", label: "Conversational", hint: "Warm and engaging flow" },
  { value: "formal", label: "Formal", hint: "Polished business tone" },
  { value: "academic", label: "Academic", hint: "Clear, scholarly structure" },
];

const INTENSITY_OPTIONS: { value: Intensity; label: string }[] = [
  { value: 1, label: "Light" },
  { value: 2, label: "Medium" },
  { value: 3, label: "Strong" },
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
  const activeToneHint =
    TONE_OPTIONS.find((option) => option.value === tone)?.hint ?? "";

  return (
    <section
      aria-label="Rewriting controls"
      className="flex flex-wrap items-center gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-xs"
    >
      {/* Tone picker */}
      <div className="flex items-center gap-2">
        <label
          htmlFor="tone-select"
          className="text-xs font-medium uppercase tracking-wide text-zinc-600"
        >
          Tone:
        </label>
        <select
          id="tone-select"
          value={tone}
          onChange={(e) => onToneChange(e.target.value as Tone)}
          className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm text-zinc-700 transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
        >
          {TONE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="hidden text-xs text-zinc-400 sm:inline">
          {activeToneHint}
        </span>
      </div>

      <span className="hidden h-5 w-px bg-stone-200 sm:inline" />

      {/* Intensity picker */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-zinc-600">
          Intensity:
        </span>
        <div className="flex gap-1.5">
          {INTENSITY_OPTIONS.map((option) => {
            const selected = intensity === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onIntensityChange(option.value)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-indigo-600 text-white"
                    : "border border-stone-200 bg-white text-zinc-600 hover:border-indigo-200 hover:bg-indigo-50"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="ml-auto flex gap-2">
        <button
          type="button"
          onClick={onHumanize}
          disabled={!canSubmit || isLoading}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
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

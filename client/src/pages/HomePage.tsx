import axios from "axios";
import { AlertCircle } from "lucide-react";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { deleteHistoryItem, fetchHistory } from "../api/historyApi";
import { checkHealth, humanizeText } from "../api/humanizeApi";
import { AuthModal } from "../components/auth/AuthModal";
import { ControlsBar } from "../components/editor/ControlsBar";
import { OutputPanel } from "../components/editor/OutputPanel";
import { HistoryDrawer } from "../components/history/HistoryDrawer";
import { HeroSection } from "../components/landing/HeroSection";
import { LandingSections } from "../components/landing/LandingSections";
import { Footer } from "../components/layout/Footer";
import { KeyboardShortcuts } from "../components/layout/KeyboardShortcuts";
import { Navbar } from "../components/layout/Navbar";
import { ScrollToTop } from "../components/layout/ScrollToTop";
import { useAuth } from "../context/AuthContext";
import type {
  HistoryItem,
  HumanizeResponse,
  Intensity,
  Tone,
} from "../types/humanize";

const InputPanel = lazy(() =>
  import("../components/editor/InputPanel").then(({ InputPanel: Editor }) => ({
    default: Editor,
  })),
);

const SAMPLE_AI_TEXT =
  "In today's rapidly evolving digital landscape, leveraging cutting-edge artificial intelligence solutions is paramount for organizations seeking to optimize operational efficiency. Furthermore, it is imperative to note that seamless integration facilitates enhanced productivity across multifaceted workflows.";

export function HomePage() {
  const { user } = useAuth();
  const studioRef = useRef<HTMLElement | null>(null);

  const [inputText, setInputText] = useState("");
  const [tone, setTone] = useState<Tone>("conversational");
  const [intensity, setIntensity] = useState<Intensity>(2);
  const [result, setResult] = useState<HumanizeResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);

  const scrollToStudio = useCallback(() => {
    studioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleTrySampleFromHero = useCallback(() => {
    setInputText(SAMPLE_AI_TEXT);
    setError(null);
    studioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    toast.success("Sample AI text loaded into studio");
  }, []);

  useEffect(() => {
    let active = true;
    checkHealth()
      .then(() => {
        if (active) setApiOnline(true);
      })
      .catch(() => {
        if (active) setApiOnline(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ctrl+K to clear input
      if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault();
        setInputText("");
        setError(null);
        toast.success("Input cleared");
      }

      // Escape to close modals
      if (event.key === "Escape") {
        if (helpOpen) setHelpOpen(false);
        else if (authModalOpen) setAuthModalOpen(false);
        else if (historyOpen) setHistoryOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [helpOpen, authModalOpen, historyOpen]);

  const loadHistory = useCallback(async () => {
    if (!user) {
      setHistoryItems([]);
      return;
    }

    setHistoryLoading(true);
    setHistoryError(null);

    try {
      const data = await fetchHistory();
      setHistoryItems(data.items);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const msg =
          (err.response?.data as { error?: string } | undefined)?.error ||
          "Could not load history.";
        setHistoryError(msg);
      } else {
        setHistoryError("Could not load history.");
      }
    } finally {
      setHistoryLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (historyOpen && user) {
      void loadHistory();
    }
  }, [historyOpen, user, loadHistory]);

  const handleOpenHistory = () => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    setHistoryOpen(true);
  };

  const handleHumanize = async () => {
    if (!user) {
      setError("Please sign in to humanize text.");
      toast.error("Please sign in first");
      setAuthModalOpen(true);
      return;
    }

    const trimmed = inputText.trim();
    if (!trimmed) {
      setError("Please paste or enter some text first.");
      toast.error("Please enter some text first");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const data = await humanizeText({
        text: trimmed,
        tone,
        intensity,
      });
      setResult(data);
      setApiOnline(true);
      toast.success("Text humanized successfully!");

      if (data.saved && historyOpen) {
        void loadHistory();
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        const errorData = err.response?.data as { error?: string } | undefined;
        let message = errorData?.error || "An error occurred";

        if (status === 429) {
          message = "Rate limit reached. Please wait a moment and try again.";
          toast.error(message, { duration: 4000 });
        } else if (status === 400) {
          message = "Validation failed: " + (errorData?.error || "Invalid input");
          toast.error(message);
        } else if (status === 401) {
          message = "Please sign in to continue.";
          toast.error(message);
        } else if (status === 500) {
          message = "Server error. Please try again later.";
          toast.error(message);
        } else if (!err.response) {
          message =
            "Could not reach the backend server. Make sure the backend is running and reachable.";
          setApiOnline(false);
          toast.error("Backend server offline");
        } else {
          toast.error(message);
        }

        setError(message);
      } else {
        const message = "An unexpected error occurred.";
        setError(message);
        toast.error(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setInputText(item.originalText);
    setTone(item.tone);
    setIntensity(item.intensity);
    setResult({
      humanizedText: item.humanizedText,
      tone: item.tone,
      intensity: item.intensity,
      wordCount: item.wordCount,
      mode: "gemini",
      saved: true,
      historyId: item.id,
    });
    setHistoryOpen(false);
    scrollToStudio();
    toast.success("History item loaded");
  };

  const handleDeleteHistory = async (id: number) => {
    try {
      await deleteHistoryItem(id);
      setHistoryItems((prev) => prev.filter((item) => item.id !== id));
      toast.success("History item deleted");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const msg =
          (err.response?.data as { error?: string } | undefined)?.error ||
          "Failed to delete item.";
        setHistoryError(msg);
        toast.error(msg);
      }
    }
  };

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#FAFAF8] text-zinc-900">
      <Navbar
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenHistory={handleOpenHistory}
        onOpenHelp={() => setHelpOpen(true)}
      />

      <main className="flex-1">
        {apiOnline === false && (
          <div
            role="status"
            className="border-b border-amber-200 bg-amber-50/80 px-4 py-2 text-center text-sm text-amber-800"
          >
            We can’t reach the service right now. Your text is still here; please try again shortly.
          </div>
        )}
        <HeroSection
          onJumpToStudio={scrollToStudio}
          onTrySampleInStudio={handleTrySampleFromHero}
        />

        {/* Interactive Humanizer Studio */}
        <section
          id="studio"
          ref={studioRef}
          aria-labelledby="studio-heading"
          className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Interactive Studio
              </span>
              <h2
                id="studio-heading"
                className="font-display mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl"
              >
                Rewrite &amp; compare side by side
              </h2>
            </div>
            <p className="text-xs text-zinc-500">
              Up to 5,000 characters per pass • Press{" "}
              <kbd className="rounded border border-stone-300 bg-white px-1.5 py-0.5 font-mono text-[11px] text-zinc-700">
                Ctrl+Enter
              </kbd>{" "}
              to run
            </p>
          </div>

          <ControlsBar
            tone={tone}
            onToneChange={setTone}
            intensity={intensity}
            onIntensityChange={setIntensity}
            onHumanize={handleHumanize}
            isLoading={isLoading}
            canSubmit={Boolean(inputText.trim())}
            isLoggedIn={Boolean(user)}
          />

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Suspense
              fallback={
                <div
                  aria-label="Loading text editor"
                  className="min-h-[380px] rounded-2xl border border-stone-200 bg-white p-5 shadow-xs lg:min-h-[460px]"
                >
                  <div className="mb-5 h-4 w-28 animate-pulse rounded bg-stone-200" />
                  <div className="space-y-3">
                    <div className="h-4 w-full animate-pulse rounded bg-stone-100" />
                    <div className="h-4 w-11/12 animate-pulse rounded bg-stone-100" />
                    <div className="h-4 w-9/12 animate-pulse rounded bg-stone-100" />
                  </div>
                </div>
              }
            >
              <InputPanel
                value={inputText}
                onChange={setInputText}
                onClear={() => {
                  setInputText("");
                  setError(null);
                }}
                onUseSample={() => {
                  setInputText(SAMPLE_AI_TEXT);
                  setError(null);
                }}
                onSubmitShortcut={handleHumanize}
              />
            </Suspense>

            <OutputPanel
              originalText={inputText}
              result={result}
              isLoading={isLoading}
            />
          </div>

          <p className="text-center text-xs leading-relaxed text-zinc-500">
            Review generated text before using it, and follow your institution&apos;s or
            employer&apos;s policies for AI-assisted work.
          </p>
        </section>

        <LandingSections onJumpToStudio={scrollToStudio} />
      </main>

      <Footer />

      <ScrollToTop />

      <KeyboardShortcuts
        isOpen={helpOpen}
        onClose={() => setHelpOpen(false)}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      <HistoryDrawer
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        items={historyItems}
        isLoading={historyLoading}
        error={historyError}
        onSelectItem={handleSelectHistoryItem}
        onDeleteItem={handleDeleteHistory}
      />
    </div>
  );
}

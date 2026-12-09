import { Clock, Loader2, Trash2, X } from "lucide-react";
import type { HistoryItem } from "../../types/humanize";

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: HistoryItem[];
  isLoading: boolean;
  error: string | null;
  onSelectItem: (item: HistoryItem) => void;
  onDeleteItem: (id: number) => void;
}

export function HistoryDrawer({
  isOpen,
  onClose,
  items,
  isLoading,
  error,
  onSelectItem,
  onDeleteItem,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-zinc-900/35 backdrop-blur-xs">
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-stone-200 bg-[#FAFAF8] shadow-2xl"
        aria-label="Rewriting history"
      >
        <div className="flex items-center justify-between border-b border-stone-200 bg-white px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-zinc-900">
              Rewriting History
            </h2>
            <p className="text-xs text-zinc-500">
              Click any saved rewrite to load it into the editor
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-stone-100 hover:text-zinc-700"
            aria-label="Close history"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {isLoading ? (
            <div className="flex items-center justify-center py-12 text-zinc-500">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          ) : error ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
              {error}
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <Clock className="mb-2 h-7 w-7 text-zinc-300" />
              <p className="text-sm font-medium text-zinc-700">
                No saved rewrites yet
              </p>
              <p className="mt-1 max-w-xs text-xs text-zinc-400">
                Every time you humanize text while signed in, it is saved here automatically.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="group rounded-xl border border-stone-200 bg-white p-3.5 shadow-2xs transition-colors hover:border-indigo-300"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-medium capitalize text-indigo-700">
                      {item.tone}
                    </span>
                    <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] text-zinc-600">
                      Level {item.intensity}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {item.wordCount}w
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteItem(item.id)}
                    title="Delete item"
                    className="rounded-md p-1 text-zinc-400 opacity-70 transition-colors hover:bg-rose-50 hover:text-rose-600 group-hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectItem(item)}
                  className="w-full text-left"
                >
                  <p className="line-clamp-2 text-xs leading-relaxed text-zinc-700">
                    {item.humanizedText}
                  </p>
                  <p className="mt-2 text-[11px] text-zinc-400">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </button>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

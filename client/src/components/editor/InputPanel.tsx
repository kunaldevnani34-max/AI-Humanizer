import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  FileText,
  Italic,
  List,
  ListOrdered,
  Redo2,
  Trash2,
  Undo2,
} from "lucide-react";
import { useEffect, useRef } from "react";

interface InputPanelProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  onUseSample: () => void;
  onSubmitShortcut: () => void;
  maxChars?: number;
}

export function InputPanel({
  value,
  onChange,
  onClear,
  onUseSample,
  onSubmitShortcut,
  maxChars = 5000,
}: InputPanelProps) {
  const submitRef = useRef(onSubmitShortcut);
  submitRef.current = onSubmitShortcut;

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder:
          "Paste AI-generated or overly robotic text here to rewrite it into a more natural voice...",
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class: "tiptap text-[15px] leading-relaxed text-zinc-800",
        "aria-label": "Original text input",
      },
      handleKeyDown: (_view, event) => {
        if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
          event.preventDefault();
          submitRef.current();
          return true;
        }
        return false;
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      const plainText = currentEditor.getText({ blockSeparator: "\n\n" });
      if (plainText.length <= maxChars) {
        onChange(plainText);
      } else {
        const clipped = plainText.slice(0, maxChars);
        currentEditor.commands.setContent(clipped);
        onChange(clipped);
      }
    },
  });

  // Sync external updates (e.g., Clear or "Try sample text") into TipTap
  useEffect(() => {
    if (!editor) return;
    const currentText = editor.getText({ blockSeparator: "\n\n" });
    if (value !== currentText) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [value, editor]);

  const wordCount = value.trim() ? value.trim().split(/\s+/).filter(Boolean).length : 0;
  const charCount = value.length;
  const isNearLimit = charCount > maxChars * 0.9;

  return (
    <div className="flex min-h-[380px] flex-col rounded-2xl border border-stone-200 bg-white shadow-xs transition-shadow focus-within:border-indigo-300 focus-within:ring-3 focus-within:ring-indigo-100/70 lg:min-h-[460px]">
      <div className="flex items-center justify-between border-b border-stone-100 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-zinc-400" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
            Original Text
          </h2>
          <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
            TipTap
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!value && (
            <button
              type="button"
              onClick={onUseSample}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/70 px-2.5 py-1 text-xs font-medium text-indigo-700 transition-colors hover:bg-indigo-100"
            >
              <FileText className="h-3.5 w-3.5" />
              Try sample text
            </button>
          )}
          {value && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-stone-100 hover:text-zinc-800"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* TipTap Formatting Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-stone-100 bg-stone-50/60 px-3 py-1.5">
        <button
          type="button"
          onClick={() => editor?.chain().focus().toggleBold().run()}
          disabled={!editor}
          title="Bold"
          className={`rounded-md p-1.5 transition-colors ${
            editor?.isActive("bold")
              ? "bg-indigo-100 text-indigo-700"
              : "text-zinc-500 hover:bg-stone-200/70 hover:text-zinc-800"
          }`}
        >
          <Bold className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor?.chain().focus().toggleItalic().run()}
          disabled={!editor}
          title="Italic"
          className={`rounded-md p-1.5 transition-colors ${
            editor?.isActive("italic")
              ? "bg-indigo-100 text-indigo-700"
              : "text-zinc-500 hover:bg-stone-200/70 hover:text-zinc-800"
          }`}
        >
          <Italic className="h-3.5 w-3.5" />
        </button>
        <span className="mx-1 h-4 w-px bg-stone-200" />
        <button
          type="button"
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
          disabled={!editor}
          title="Bullet list"
          className={`rounded-md p-1.5 transition-colors ${
            editor?.isActive("bulletList")
              ? "bg-indigo-100 text-indigo-700"
              : "text-zinc-500 hover:bg-stone-200/70 hover:text-zinc-800"
          }`}
        >
          <List className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          disabled={!editor}
          title="Numbered list"
          className={`rounded-md p-1.5 transition-colors ${
            editor?.isActive("orderedList")
              ? "bg-indigo-100 text-indigo-700"
              : "text-zinc-500 hover:bg-stone-200/70 hover:text-zinc-800"
          }`}
        >
          <ListOrdered className="h-3.5 w-3.5" />
        </button>
        <span className="mx-1 h-4 w-px bg-stone-200" />
        <button
          type="button"
          onClick={() => editor?.chain().focus().undo().run()}
          disabled={!editor?.can().undo()}
          title="Undo"
          className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-stone-200/70 hover:text-zinc-800 disabled:opacity-35"
        >
          <Undo2 className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => editor?.chain().focus().redo().run()}
          disabled={!editor?.can().redo()}
          title="Redo"
          className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-stone-200/70 hover:text-zinc-800 disabled:opacity-35"
        >
          <Redo2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div
        onClick={() => editor?.commands.focus()}
        className="flex-1 cursor-text overflow-y-auto p-4 sm:p-5"
      >
        <EditorContent editor={editor} />
      </div>

      <div className="flex items-center justify-between border-t border-stone-100 px-4 py-2.5 text-xs text-zinc-500">
        <div className="flex items-center gap-3 font-mono">
          <span>{wordCount} words</span>
          <span className="text-stone-300">•</span>
          <span className={isNearLimit ? "font-medium text-amber-600" : ""}>
            {charCount}/{maxChars} chars
          </span>
        </div>
        <span className="hidden text-[11px] text-zinc-400 sm:inline">
          Press Ctrl+Enter to humanize
        </span>
      </div>
    </div>
  );
}

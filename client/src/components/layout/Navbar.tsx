import { Feather, HelpCircle, History, LogIn, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

interface NavbarProps {
  apiOnline: boolean | null;
  onOpenAuth: () => void;
  onOpenHistory: () => void;
  onOpenHelp?: () => void;
}

const NAV_LINKS = [
  { href: "#studio", label: "Studio" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#features", label: "Features" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar({ apiOnline, onOpenAuth, onOpenHistory, onOpenHelp }: NavbarProps) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 focus-visible:outline-indigo-600">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-sm">
            <Feather className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-zinc-900">
            AI Text Humanizer
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-indigo-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {apiOnline !== null && (
            <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs">
              <span
                className={`h-2 w-2 rounded-full ${
                  apiOnline ? "bg-emerald-500" : "bg-rose-500"
                }`}
              />
              <span className="hidden text-zinc-600 sm:inline">
                {apiOnline ? "API Online" : "API Offline"}
              </span>
            </div>
          )}

          {onOpenHelp && (
            <button
              type="button"
              onClick={onOpenHelp}
              className="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-stone-100"
              title="Keyboard shortcuts"
              aria-label="Keyboard shortcuts"
            >
              <HelpCircle className="h-5 w-5" />
            </button>
          )}

          {user ? (
            <>
              <button
                type="button"
                onClick={onOpenHistory}
                className="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-stone-100"
                title="History"
                aria-label="History"
              >
                <History className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-stone-100"
                title="Logout"
                aria-label="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
            >
              <LogIn className="h-4 w-4" />
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

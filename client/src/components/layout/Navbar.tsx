import { Feather, History, LogIn, LogOut, User as UserIcon, HelpCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

interface NavbarProps {
  apiOnline: boolean | null;
  onOpenAuth: () => void;
  onOpenHistory: () => void;
  onOpenHelp?: () => void;
}

export function Navbar({ apiOnline, onOpenAuth, onOpenHistory, onOpenHelp }: NavbarProps) {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-stone-200 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-sm">
            <Feather className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-zinc-900">
            AI Text Humanizer
          </span>
        </div>

        <div className="flex items-center gap-3">
          {apiOnline !== null && (
            <div className="flex items-center gap-2 text-xs">
              <span
                className={`h-2 w-2 rounded-full ${
                  apiOnline ? "bg-emerald-500" : "bg-red-500"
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
              >
                <History className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-stone-100"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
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

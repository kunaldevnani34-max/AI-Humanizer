import { Feather, HelpCircle, History, LogIn, LogOut, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

interface NavbarProps {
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

export function Navbar({ onOpenAuth, onOpenHistory, onOpenHelp }: NavbarProps) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState(NAV_LINKS[0].href);

  useEffect(() => {
    const updateActiveSection = () => {
      const activationPoint =
        (document.querySelector("header")?.getBoundingClientRect().bottom ?? 0) + 1;
      let currentSection = NAV_LINKS[0].href;

      for (const link of NAV_LINKS) {
        const section = document.querySelector(link.href);
        if (section && section.getBoundingClientRect().top <= activationPoint) {
          currentSection = link.href;
        }
      }

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 focus-visible:outline-indigo-600">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-sm">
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
              aria-current={activeSection === link.href ? "location" : undefined}
              className={`relative py-2 text-sm font-medium transition-colors hover:text-indigo-600 ${
                activeSection === link.href
                  ? "text-indigo-600 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-indigo-600"
                  : "text-zinc-600"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-stone-100 hover:text-indigo-600"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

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

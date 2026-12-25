import { Heart, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* About Section */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-900">
              About
            </h3>
            <p className="text-sm leading-relaxed text-zinc-600">
              AI Text Humanizer transforms stiff AI-generated drafts into clear,
              natural prose using structural reordering, persona rewriting, and
              meaning verification.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-900">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-zinc-600">
              <li>
                <a href="#studio" className="transition-colors hover:text-indigo-600">
                  Humanizer Studio
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition-colors hover:text-indigo-600">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#features" className="transition-colors hover:text-indigo-600">
                  Features
                </a>
              </li>
              <li>
                <a href="#use-cases" className="transition-colors hover:text-indigo-600">
                  Use Cases
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-indigo-600">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-900">
              Connect
            </h3>
            <p className="mb-3 text-sm text-zinc-600">
              Have questions or feedback? Get in touch!
            </p>
            <div className="flex items-center gap-3">
              <a
                href="mailto:kunaldevnani34@gmail.com"
                className="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-stone-100 hover:text-indigo-600"
                title="Email: kunaldevnani34@gmail.com"
                aria-label="Email Kunal Devnani"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/kunal-devnani-2725273a6/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-stone-100 hover:text-indigo-600"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-stone-200 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-zinc-500">
              © {currentYear} Kunal Devnani. All rights reserved.
            </p>
            <p className="flex items-center gap-1 text-xs text-zinc-500">
              Made with <Heart className="h-3 w-3 fill-red-500 text-red-500" />{" "}
              by{" "}
              <a
                href="https://www.linkedin.com/in/kunal-devnani-2725273a6/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-600 transition-colors hover:text-indigo-700"
              >
                Kunal Devnani
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

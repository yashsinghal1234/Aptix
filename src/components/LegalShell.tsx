import Link from "next/link";
import React from "react";

interface LegalShellProps {
  active: "terms" | "privacy";
  children: React.ReactNode;
}

export function LegalShell({ active, children }: LegalShellProps) {
  return (
    <div className="min-h-[100dvh] bg-black text-neutral-200 font-sans flex flex-col overflow-x-hidden max-w-full">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 h-16 shrink-0 border-b border-white/10 bg-[#060607]/95 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 min-w-0 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="Aptix Logo"
            className="w-8 h-8 rounded-lg object-cover border border-white/10 shrink-0"
          />
          <div className="min-w-0">
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-white uppercase block leading-none">
              APTIX
            </span>
            <span className="hidden sm:block text-[10px] text-neutral-500 font-medium tracking-wide mt-0.5">
              Assessment Platform
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Link
            href="/terms"
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              active === "terms"
                ? "bg-white/10 text-white border border-white/15"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Terms
          </Link>
          <Link
            href="/privacy"
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              active === "privacy"
                ? "bg-white/10 text-white border border-white/15"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Privacy
          </Link>
          <Link
            href="/"
            className="ml-1 px-3.5 py-1.5 rounded-full bg-white hover:bg-neutral-200 text-black text-xs font-bold transition-all shadow-xs whitespace-nowrap"
          >
            Portal
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        {children}
      </main>

      {/* Footer Strip */}
      <footer className="sm:sticky sm:bottom-0 z-40 shrink-0 border-t border-white/10 bg-[#060607] h-11 sm:h-10 px-3 sm:px-6 flex flex-row items-center justify-between gap-2 text-[10.5px] font-medium text-zinc-500">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <Link href="/terms" className="hover:text-zinc-300 transition-colors">
            Terms
          </Link>
          <span className="text-zinc-700">·</span>
          <Link href="/privacy" className="hover:text-zinc-300 transition-colors">
            Privacy
          </Link>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://github.com/yashsinghal1234"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-750 hover:border-zinc-600 transition-all shadow-xs"
            title="View Yash Singhal on GitHub"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/yash-avatar.jpg"
              alt="Yash Singhal"
              className="w-4 h-4 rounded-full object-cover ring-1 ring-white/20 shrink-0"
            />
            <span className="text-[10.5px] text-zinc-300">
              Made by <span className="text-white font-bold group-hover:text-lime-300 transition-colors">Yash Singhal</span>
            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/yash-singhal-94894b317/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-7 h-7 rounded-full bg-white/[0.12] hover:bg-sky-500/20 border border-white/20 hover:border-sky-400/50 flex items-center justify-center text-white transition-all shadow-xs"
            title="LinkedIn Profile"
            aria-label="LinkedIn Profile"
          >
            <svg className="w-3.5 h-3.5 fill-white text-white" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.9 0-1.63.73-1.63 1.63 0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63Z" />
            </svg>
          </a>

          <a
            href="mailto:singhalyash307@gmail.com"
            className="w-7 h-7 rounded-full bg-white/[0.12] hover:bg-lime-400/20 border border-white/20 hover:border-lime-400/50 flex items-center justify-center text-white hover:text-lime-300 transition-all shadow-xs group"
            title="Send Email"
            aria-label="Email Yash Singhal"
          >
            <svg className="w-3.5 h-3.5 text-neutral-300 group-hover:text-lime-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
}

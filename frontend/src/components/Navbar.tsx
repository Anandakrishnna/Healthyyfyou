"use client";

import { useState } from "react";
import { Type } from "lucide-react";
import { AlohaLogo } from "@/components/AlohaLogo";

export function Navbar() {
  const [largeText, setLargeText] = useState(false);

  const toggleLargeText = () => {
    const next = !largeText;
    setLargeText(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("aloha-large-text", next);
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-10">
        <a href="#" aria-label="ALOHA home">
          <AlohaLogo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-medium md:flex"
        >
          <a href="#plans" className="hover:text-[var(--teal)] transition-colors">
            Health Plans
          </a>
          <a
            href="#arogya-facts"
            className="hover:text-[var(--teal)] transition-colors"
          >
            Arogya Sanjeevani
          </a>
          <a
            href="#how-it-works"
            className="hover:text-[var(--teal)] transition-colors"
          >
            How It Works
          </a>
          <a
            href="#disclosures"
            className="hover:text-[var(--teal)] transition-colors"
          >
            Policy Guide
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLargeText}
            aria-pressed={largeText}
            title="Toggle larger readable text"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium hover:border-[var(--teal)] transition-colors"
          >
            <Type className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{largeText ? "Standard text" : "Larger text"}</span>
          </button>

          <a
            href="#plans"
            className="rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
          >
            Compare Plans
          </a>
        </div>
      </div>
    </header>
  );
}

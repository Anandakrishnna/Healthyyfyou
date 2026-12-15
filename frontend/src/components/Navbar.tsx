"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, PhoneCall, X } from "lucide-react";
import { AlohaLogo } from "@/components/AlohaLogo";
import type { CategoryFilter } from "@/components/PolicyGrid";
import type { PolicySummary } from "@/types/aloha";

interface NavbarProps {
  onSelectPolicy?: (policy: PolicySummary) => void;
  onSelectCategory?: (category: CategoryFilter) => void;
  onOpenAdvisor: () => void;
}

export function Navbar({ onSelectCategory, onOpenAdvisor }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navLinkClass =
    "relative py-2 text-sm font-semibold whitespace-nowrap text-[var(--ink)] hover:text-[var(--teal)] transition-colors xl:text-[15px]";

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[var(--line)] bg-white/95 backdrop-blur">
      <div ref={navRef}>
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8 xl:px-10">
          <Link
            href="/#home"
            aria-label="Healthyyfyou home"
            className="min-w-0 shrink"
            onClick={() => setMobileMenuOpen(false)}
          >
            <AlohaLogo />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-8"
          >
            <Link href="/#home" className={navLinkClass}>
              Home
            </Link>
            <Link href="/#plans" className={navLinkClass}>
              Age Plans
            </Link>
            <Link
              href="/plans"
              onClick={() => onSelectCategory?.(null)}
              className={navLinkClass}
            >
              Plans &amp; PDFs
            </Link>
            <Link href="/#policy-guidelines" className={navLinkClass}>
              Guidelines
            </Link>
            <Link href="/#contacts" className={navLinkClass}>
              Support
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdvisor();
              }}
              aria-label="Talk to Advisor"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[var(--teal)] px-3 py-2 text-sm font-semibold whitespace-nowrap text-white shadow-xs hover:opacity-95 transition-opacity sm:min-h-[44px] sm:gap-2 sm:px-5"
            >
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Talk to Advisor</span>
              <span className="sm:hidden">Advisor</span>
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2 text-[var(--ink)] hover:border-[var(--teal)] hover:text-[var(--teal)] transition-colors lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[var(--line)] bg-white px-4 py-3 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col divide-y divide-[var(--line)] text-base font-medium">
              <Link
                href="/#home"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-[var(--ink)] hover:text-[var(--teal)]"
              >
                Home
              </Link>
              <Link
                href="/#plans"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-[var(--ink)] hover:text-[var(--teal)]"
              >
                Age Plans
              </Link>
              <Link
                href="/plans"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectCategory?.(null);
                }}
                className="py-3 font-semibold text-[var(--teal)]"
              >
                Plans &amp; PDFs
              </Link>
              <Link
                href="/#policy-guidelines"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-[var(--ink)] hover:text-[var(--teal)]"
              >
                Guidelines
              </Link>
              <Link
                href="/#contacts"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-[var(--ink)] hover:text-[var(--teal)]"
              >
                Support
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

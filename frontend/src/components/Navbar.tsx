"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AlohaLogo } from "@/components/AlohaLogo";

interface NavbarProps {
  onOpenAdvisor: () => void;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/policy-info", label: "Policy Info" },
  { href: "/inquiry", label: "Service Inquiry" },
] as const;

export function Navbar({ onOpenAdvisor }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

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

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[var(--line)]/60 bg-[var(--paper)]/95 backdrop-blur">
      <div ref={navRef}>
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-3.5 sm:gap-4 sm:px-6 lg:px-8 xl:px-10">
          <Link
            href="/"
            aria-label="Healthyyfyou home"
            className="min-w-0 shrink"
            onClick={() => setMobileMenuOpen(false)}
          >
            <AlohaLogo />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex lg:gap-11"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`py-1.5 text-[15px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "text-[var(--ink)] underline decoration-[var(--ink)] decoration-1 underline-offset-4"
                      : "text-[var(--ink)]/85 hover:text-[var(--teal)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdvisor();
              }}
              aria-label="Get a Quote"
              className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[var(--teal)] px-5 py-2 text-sm font-medium whitespace-nowrap text-[var(--paper)] transition-colors hover:bg-[#2b2b2b] sm:min-h-[44px] sm:px-7 sm:text-[15px]"
            >
              Get a Quote
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-full border border-[var(--line)] bg-white p-2 text-[var(--ink)] hover:border-[var(--teal)] hover:text-[var(--teal)] transition-colors md:hidden"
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
            className="border-t border-[var(--line)] bg-[var(--paper)] px-4 py-3 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col divide-y divide-[var(--line)]/60 text-base font-medium">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-3 transition-colors ${
                      active
                        ? "font-semibold text-[var(--teal)] underline underline-offset-4"
                        : "text-[var(--ink)] hover:text-[var(--teal)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

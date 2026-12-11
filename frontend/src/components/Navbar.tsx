"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, ExternalLink, Menu, PhoneCall, X } from "lucide-react";
import { AlohaLogo } from "@/components/AlohaLogo";
import type { CategoryFilter } from "@/components/PolicyGrid";
import { INSURANCE_CATEGORIES, NEW_INDIA_POLICIES } from "@/data/phase1Policies";
import type { PolicySummary } from "@/types/aloha";

type MenuKey = "plans" | "guidelines" | "contacts" | null;

interface NavbarProps {
  onSelectPolicy: (policy: PolicySummary) => void;
  onSelectCategory?: (category: CategoryFilter) => void;
  onOpenAdvisor: () => void;
}

export function Navbar({
  onSelectPolicy,
  onSelectCategory,
  onOpenAdvisor,
}: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const featuredPolicies = NEW_INDIA_POLICIES.filter((p) => p.isFeatured);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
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

  const toggleMenu = (key: Exclude<MenuKey, null>) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[var(--line)] bg-white/95 shadow-2xs backdrop-blur">
      <div ref={navRef}>
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-8 sm:py-3.5 lg:px-10">
          <Link
            href="/#home"
            aria-label="Healthyyfyou home"
            className="min-w-0 shrink-0"
            onClick={() => {
              setOpenMenu(null);
              setMobileMenuOpen(false);
            }}
          >
            <AlohaLogo />
          </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-2.5 text-sm font-medium lg:flex"
        >
          <Link
            href="/#home"
            onClick={() => setOpenMenu(null)}
            className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-1.5 hover:border-[var(--teal)] hover:text-[var(--teal)] transition-colors"
          >
            Home
          </Link>

          {/* Plans dropdown (scrollable on smaller screens) */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "plans"}
              onClick={() => toggleMenu("plans")}
              className={`inline-flex items-center gap-1 rounded-full border px-4 py-1.5 transition-colors ${
                openMenu === "plans"
                  ? "border-[var(--teal)] bg-[var(--surface)] text-[var(--teal)]"
                  : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
              }`}
            >
              <span>Plans</span>
              <ChevronDown
                className={`h-4 w-4 text-[var(--teal)] transition-transform ${
                  openMenu === "plans" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === "plans" && (
              <div className="absolute left-0 top-full mt-2 max-h-[75vh] w-80 overflow-y-auto rounded-xl border border-[var(--line)] bg-white p-2.5 shadow-lg">
                <p className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[var(--teal)]">
                  Insurance Categories &amp; PDFs
                </p>
                <div className="space-y-1 pb-2">
                  <Link
                    href="/plans"
                    onClick={() => {
                      setOpenMenu(null);
                      onSelectCategory?.(null);
                    }}
                    className="block rounded-lg px-3 py-1.5 text-xs font-semibold text-[var(--teal)] hover:bg-[var(--surface)]"
                  >
                    All Categories &amp; PDFs →
                  </Link>
                  {INSURANCE_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/plans?category=${cat.id}`}
                      onClick={() => {
                        setOpenMenu(null);
                        onSelectCategory?.(cat.id);
                      }}
                      className="block rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-[var(--surface)]"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>

                <div className="border-t border-[var(--line)] pt-2">
                  <p className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wide opacity-60">
                    Popular Plans (Quick Terms)
                  </p>
                  {featuredPolicies.map((policy) => (
                    <button
                      key={policy.slug}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onSelectPolicy(policy);
                      }}
                      className="flex w-full flex-col rounded-lg px-3 py-2 text-left hover:bg-[var(--surface)] transition-colors"
                    >
                      <span className="text-sm font-semibold">{policy.name}</span>
                      <span className="text-xs opacity-70">
                        {policy.keyHighlights.slice(0, 2).join(" · ")}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Policy Guidelines dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "guidelines"}
              onClick={() => toggleMenu("guidelines")}
              className={`inline-flex items-center gap-1 rounded-full border px-4 py-1.5 transition-colors ${
                openMenu === "guidelines"
                  ? "border-[var(--teal)] bg-[var(--surface)] text-[var(--teal)]"
                  : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
              }`}
            >
              <span>Policy Guidelines</span>
              <ChevronDown
                className={`h-4 w-4 text-[var(--teal)] transition-transform ${
                  openMenu === "guidelines" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === "guidelines" && (
              <div className="absolute left-0 top-full mt-2 max-h-[75vh] w-64 overflow-y-auto rounded-xl border border-[var(--line)] bg-white p-2 shadow-lg">
                <Link
                  href="/#policy-guidelines"
                  onClick={() => setOpenMenu(null)}
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--surface)]"
                >
                  Pre-Purchase Policy Checklist
                </Link>
                <Link
                  href="/#arogya-facts"
                  onClick={() => setOpenMenu(null)}
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--surface)]"
                >
                  Arogya Sanjeevani Terms
                </Link>
                <Link
                  href="/plans"
                  onClick={() => setOpenMenu(null)}
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--surface)]"
                >
                  Categories &amp; PDF Library
                </Link>
              </div>
            )}
          </div>

          {/* Contacts dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "contacts"}
              onClick={() => toggleMenu("contacts")}
              className={`inline-flex items-center gap-1 rounded-full border px-4 py-1.5 transition-colors ${
                openMenu === "contacts"
                  ? "border-[var(--teal)] bg-[var(--surface)] text-[var(--teal)]"
                  : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
              }`}
            >
              <span>Contacts</span>
              <ChevronDown
                className={`h-4 w-4 text-[var(--teal)] transition-transform ${
                  openMenu === "contacts" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {openMenu === "contacts" && (
              <div className="absolute left-0 top-full mt-2 max-h-[75vh] w-64 overflow-y-auto rounded-xl border border-[var(--line)] bg-white p-2 shadow-lg">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onOpenAdvisor();
                  }}
                  className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-[var(--surface)]"
                >
                  Speak with Licensed Advisor
                </button>
                <Link
                  href="/#contacts"
                  onClick={() => setOpenMenu(null)}
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--surface)]"
                >
                  Contact &amp; Regulatory Info
                </Link>
                <a
                  href="https://www.newindia.co.in/health/all-products"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpenMenu(null)}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-[var(--surface)]"
                >
                  <span>Official NIA Portal</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              setMobileMenuOpen(false);
              onOpenAdvisor();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--teal)] bg-transparent px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-[var(--teal)] hover:bg-[var(--teal)]/8 transition-colors sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm"
          >
            <PhoneCall className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>Talk to Advisor</span>
          </button>

          <Link
            href="/plans"
            onClick={() => {
              setOpenMenu(null);
              setMobileMenuOpen(false);
            }}
            className="hidden rounded-lg border border-[var(--teal)] bg-transparent px-4 py-2 text-sm font-semibold whitespace-nowrap text-[var(--teal)] hover:bg-[var(--teal)] hover:text-white transition-colors sm:inline-flex"
          >
            Compare Plans
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] p-1.5 text-[var(--ink)] hover:border-[var(--teal)] hover:text-[var(--teal)] transition-colors lg:hidden"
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
            <div className="mx-auto flex max-w-7xl flex-col gap-2 text-sm font-medium">
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/#home"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 hover:border-[var(--teal)] hover:text-[var(--teal)]"
                >
                  Home
                </Link>
                <Link
                  href="/plans"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectCategory?.(null);
                  }}
                  className="rounded-full border border-[var(--teal)] bg-[var(--surface)] px-3.5 py-1.5 font-semibold text-[var(--teal)]"
                >
                  Plans &amp; PDFs
                </Link>
                <Link
                  href="/#policy-guidelines"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 hover:border-[var(--teal)] hover:text-[var(--teal)]"
                >
                  Policy Guidelines
                </Link>
                <Link
                  href="/#contacts"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 hover:border-[var(--teal)] hover:text-[var(--teal)]"
                >
                  Contacts
                </Link>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

export function ScrollButtons() {
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(true);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setCanScrollUp(scrollTop > 120);
      setCanScrollDown(scrollTop < maxScroll - 40);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollDown = () => {
    window.scrollBy({
      top: Math.round(window.innerHeight * 0.8),
      behavior: "smooth",
    });
  };

  return (
    <div
      aria-label="Page scroll controls"
      className="fixed right-3 bottom-20 z-40 flex flex-col gap-2 sm:right-4 sm:bottom-22"
    >
      {canScrollUp && (
        <button
          type="button"
          onClick={scrollUp}
          aria-label="Scroll back to top"
          title="Back to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--teal)] bg-white text-[var(--teal)] shadow-lg hover:bg-[var(--teal)] hover:text-white transition-colors"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
      {canScrollDown && (
        <button
          type="button"
          onClick={scrollDown}
          aria-label="Scroll down"
          title="Scroll down"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--teal)] text-white shadow-lg hover:opacity-95 transition-opacity"
        >
          <ArrowDown className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

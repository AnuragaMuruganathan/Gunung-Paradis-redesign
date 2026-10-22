"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

// Previous/next controls for a horizontal snap track, so touch and keyboard users can see there is more.
export default function ScrollButtons({ track, label, tone = "dark", className = "" }: {
  track: React.RefObject<HTMLElement | null>;
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const scroll = (dir: number) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
  };
  const cls = `grid size-11 cursor-pointer place-items-center rounded-full border transition-colors ${
    tone === "dark" ? "border-white/30 text-white hover:bg-white hover:text-indigo" : "border-indigo/25 text-indigo hover:bg-indigo hover:text-white"
  }`;
  return (
    <div className={`flex gap-2 ${className}`}>
      <button type="button" onClick={() => scroll(-1)} aria-label={`Previous ${label}`} className={cls}>
        <ChevronLeft aria-hidden className="size-5" />
      </button>
      <button type="button" onClick={() => scroll(1)} aria-label={`Next ${label}`} className={cls}>
        <ChevronRight aria-hidden className="size-5" />
      </button>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { gallery, video } from "@/content/site";
import { lockScroll } from "@/lib/scroll";
import { trapTab } from "@/lib/focus";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Gallery() {
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), []);
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    lockScroll(true);
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      trapTab(e, dialog.current);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      lastTrigger.current?.focus();
    };
  }, [isOpen, step]);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-pad bg-stone">
      <div className="container-x">
        <SectionHeading
          id="gallery-title"
          title="Feel the bliss"
          tagline="the film & impressions"
          aside="Gardens, villas and the North Bali coast — all photographed at Gunung Paradis and nearby."
        />

        {/* 4 columns × 3 rows on desktop: the film takes a 2×2 block, eight photos fill the rest. */}
        <ul className="grid auto-rows-[42vw] grid-cols-2 gap-4 sm:auto-rows-[220px] lg:auto-rows-[240px] lg:grid-cols-4 lg:gap-5">
          <li data-reveal className="relative col-span-2 row-span-2 overflow-hidden rounded-card bg-indigo-night">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                title="Gunung Paradis — Feel the bliss"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 cursor-pointer" aria-label="Play the Gunung Paradis film">
                <Image src={video.poster} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/15" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-20 place-items-center rounded-full bg-white/20 ring-1 ring-white/50 backdrop-blur-md transition-transform duration-500 ease-out-expo group-hover:scale-110 md:size-24">
                    <Play aria-hidden className="ml-1 size-8 fill-white text-white" />
                  </span>
                </span>
                <span className="display absolute bottom-6 left-6 text-left text-[clamp(1.6rem,2.6vw,2.2rem)] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.45)]">
                  Watch the film
                </span>
              </button>
            )}
          </li>

          {gallery.map((g, i) => (
            <li key={g.alt} data-reveal className="relative overflow-hidden rounded-card bg-ivory">
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={`Open photo: ${g.alt}`}
                className="group absolute inset-0 cursor-zoom-in"
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.05]"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null && (
        <div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={gallery[open].alt}
          data-lenis-prevent
          className="fixed inset-0 z-[60] flex animate-[fade-in_0.3s_ease-out] items-center justify-center overscroll-contain bg-indigo-night/95 p-4 backdrop-blur-sm md:p-10"
          onClick={() => setOpen(null)}
        >
          <div key={open} className="relative h-full w-full animate-[fade-in_0.35s_var(--ease-out-expo)]" onClick={(e) => e.stopPropagation()}>
            <Image src={gallery[open].src} alt={gallery[open].alt} fill sizes="95vw" className="object-contain" />
          </div>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center text-white/85">
            {gallery[open].alt} · {open + 1}/{gallery.length}
          </p>
          <button ref={closeBtn} type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute top-4 right-4 grid size-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X aria-hidden className="size-6" />
          </button>
          {[
            { d: -1, Icon: ChevronLeft, label: "Previous photo", pos: "left-3" },
            { d: 1, Icon: ChevronRight, label: "Next photo", pos: "right-3" },
          ].map(({ d, Icon, label, pos }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={(e) => {
                e.stopPropagation();
                step(d);
              }}
              className={`absolute top-1/2 ${pos} grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20`}
            >
              <Icon aria-hidden className="size-6" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

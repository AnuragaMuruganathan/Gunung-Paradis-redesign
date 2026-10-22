"use client";

import { useRef } from "react";
import Image from "next/image";
import mark from "@img/mark.png";
import { bookingUrl, units } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { useEnquiry } from "@/components/EnquiryContext";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollButtons from "@/components/ui/ScrollButtons";
import Button from "@/components/ui/Button";

const edge = "max(clamp(1rem, 4vw, 3.5rem), calc((100vw - 90rem) / 2 + 3.5rem))";

export default function Stays() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const { enquire } = useEnquiry();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - el.clientWidth;
        const tween = gsap.to(el.firstElementChild, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => bar.current && (bar.current.style.transform = `scaleX(${self.progress})`),
          },
        });

        // Keyboard focus on an off-screen card scrolls the page to bring that card into the pinned view.
        const onFocus = (e: FocusEvent) => {
          const card = (e.target as HTMLElement).closest("ul > li") as HTMLElement | null;
          const st = tween.scrollTrigger;
          if (!card || !st) return;
          el.scrollLeft = 0;
          const progress = gsap.utils.clamp(0, 1, (card.offsetLeft - 56) / distance());
          window.scrollTo({ top: st.start + progress * (st.end - st.start) });
        };
        el.addEventListener("focusin", onFocus);
        return () => el.removeEventListener("focusin", onFocus);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="stay" aria-labelledby="stay-title" className="section-pad flex flex-col justify-center overflow-hidden bg-indigo-deep lg:min-h-svh lg:scroll-mt-0 lg:pt-24 lg:pb-12">
      <div className="container-x">
        <SectionHeading
          id="stay-title"
          tone="dark"
          size="lg"
          title="Six ways to stay"
          tagline="from a garden suite to the whole estate"
          aside="Every unit comes with its own butler for housekeeping and room service."
        />
      </div>

      <div
        ref={track}
        className="no-scrollbar snap-x snap-mandatory overflow-x-auto lg:snap-none motion-safe:lg:overflow-x-hidden"
        style={{ scrollPaddingInline: edge }}
      >
        <ul className="flex w-max gap-4" style={{ paddingInline: edge }}>
          {units.map((u, i) => (
            <li
              key={u.name}
              className="group relative isolate h-[min(128vw,560px)] w-[min(84vw,420px)] shrink-0 snap-start overflow-hidden rounded-card bg-indigo-night lg:h-[min(52vh,520px)] lg:w-[clamp(380px,31vw,480px)]"
            >
              <Image
                src={u.image}
                alt={u.name}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 32vw, 84vw"
                className="-z-10 object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[62%] bg-gradient-to-t from-indigo-night/95 via-indigo-night/60 to-transparent" />
              <span aria-hidden className="display absolute top-5 left-5 rounded-full bg-indigo-night/45 px-2.5 py-1 text-[0.95rem] text-white backdrop-blur-sm">
                0{i + 1}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="display text-[clamp(1.8rem,2.4vw,2.2rem)] text-white">{u.name}</h3>
                <p className="mt-2 line-clamp-2 max-w-[34ch] text-white/85">{u.line}</p>
                <p className="mt-3 text-[0.95rem] font-bold tracking-wide text-sky-soft">{u.facts.join(" · ")}</p>
                <div className="mt-5">
                  {u.code ? (
                    <Button href={bookingUrl(u.code)} external className="min-h-11 px-5 text-[0.85rem]">
                      Book now
                    </Button>
                  ) : (
                    <Button onClick={() => enquire(u.name)} className="min-h-11 px-5 text-[0.85rem]">
                      Request a tailored offer
                    </Button>
                  )}
                </div>
              </div>
            </li>
          ))}

          <li className="flex h-[min(128vw,560px)] w-[min(84vw,380px)] shrink-0 snap-start flex-col justify-between rounded-card bg-sky p-6 lg:p-7 text-indigo-night lg:h-[min(52vh,520px)] lg:w-[clamp(320px,26vw,400px)]">
            <div>
              <p className="display text-[clamp(2rem,3vw,2.8rem)]">Not sure which one?</p>
              <p className="mt-3 text-[1.08rem] text-indigo-night/80">Tell us who is coming and we suggest the right unit.</p>
            </div>
            <Image src={mark} alt="" sizes="96px" className="my-4 size-20 self-center opacity-90 lg:size-24 [@media(max-height:820px)]:lg:hidden" />
            <div>
              <dl className="space-y-2 border-t border-indigo-night/20 pt-4 text-[1rem]">
                <div className="flex justify-between gap-4">
                  <dt className="font-bold">Peak</dt>
                  <dd>10 Jul – 20 Aug</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-bold">High</dt>
                  <dd>Jun – Sep · Christmas</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-bold">Minimum stay</dt>
                  <dd>2–3 nights on some units</dd>
                </div>
              </dl>
              <div className="mt-5 flex items-center gap-4">
                <Button href={bookingUrl()} external variant="indigo" className="min-h-11 px-5 text-[0.85rem]">
                  Check availability
                </Button>
                <button
                  type="button"
                  onClick={() => enquire("Help choosing a villa")}
                  className="min-h-11 cursor-pointer font-bold tracking-wider uppercase underline decoration-indigo-night/40 underline-offset-4 hover:decoration-indigo-night"
                >
                  Ask us
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>

      <ScrollButtons track={track} label="stay" className="container-x mt-6 justify-end motion-safe:lg:hidden" />

      <div className="container-x mt-8 hidden motion-safe:lg:block">
        <div className="h-px w-full bg-white/15">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-gold" />
        </div>
      </div>
    </section>
  );
}

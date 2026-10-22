"use client";

import { useRef } from "react";
import Image from "next/image";
import { BedDouble, ConciergeBell, Users } from "lucide-react";
import mark from "@img/mark.png";
import { bookingUrl, images } from "@/content/site";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { scrollToId } from "@/lib/scroll";
import Button from "@/components/ui/Button";

const highlights = [
  { icon: BedDouble, text: "6 villas & suites" },
  { icon: Users, text: "From 2 to 20 guests" },
  { icon: ConciergeBell, text: "Private butler service" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo("[data-hero-img]", { scale: 1.18 }, { scale: 1, duration: 2.4 }, 0)
          .fromTo("[data-hero-line]", { opacity: 1, yPercent: 110 }, { yPercent: 0, duration: 1.3, stagger: 0.12 }, 0.25)
          .fromTo("[data-hero-fade]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.75);

        gsap.to("[data-hero-parallax]", {
          yPercent: 16,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-content]", {
          yPercent: -18,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative isolate flex h-[100svh] min-h-[620px] overflow-hidden bg-indigo-night">
      <div data-hero-parallax className="absolute inset-0 -z-10">
        <div data-hero-img className="absolute inset-0">
          <Image
            src={images.hero}
            alt="Tropical front garden opening onto the Mayong–Munduk valley and North Bali's volcanoes"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[50%_40%]"
          />
        </div>
      </div>
      {/* Neutral scrims keep the greens true: one behind the headline, one behind the nav. */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[75%] bg-gradient-to-t from-black/80 via-black/45 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-black/50 to-transparent" />

      <div data-hero-content className="container-x mt-auto pb-[clamp(2rem,6vh,4rem)]">
        <h1 className="display text-[clamp(3rem,8.4vw,8.25rem)] text-white [text-shadow:0_2px_30px_rgba(0,0,0,0.3)]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-hero data-hero-line className="block">
                Authentic Bali
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-hero data-hero-line className="block">
                Mountain Retreat
              </span>
            </span>
        </h1>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p data-hero data-hero-fade className="tagline text-[clamp(1.3rem,2.6vw,2.1rem)] text-gold [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]">
              between Munduk and Lovina · North Bali
            </p>
            <div data-hero data-hero-fade className="mt-7 flex flex-wrap gap-3">
              <Button href={bookingUrl()} external>
                Book your stay
              </Button>
              <Button variant="outline-light" icon={false} onClick={() => scrollToId("stay")}>
                Explore the villas
              </Button>
            </div>
          </div>

        <aside
          data-hero
          data-hero-fade
          className="hidden w-[300px] rounded-card border border-white/20 bg-white/10 p-5 text-white shadow-[0_20px_60px_rgba(18,12,61,0.35)] backdrop-blur-xl md:block"
        >
          <div className="flex items-center gap-3 border-b border-white/15 pb-4">
            <Image src={mark} alt="" aria-hidden className="size-10" sizes="40px" />
            <div className="leading-tight">
              <p className="font-bold tracking-wider uppercase">Rangdu</p>
              <p className="tagline text-sky-soft">a little paradise on a hill</p>
            </div>
          </div>
          <ul className="mt-3 space-y-2.5">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-[1.02rem] text-white/90">
                <Icon aria-hidden className="size-4.5 text-gold" />
                {text}
              </li>
            ))}
          </ul>
        </aside>
        </div>
      </div>
    </section>
  );
}

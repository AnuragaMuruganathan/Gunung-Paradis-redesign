"use client";

import { useRef } from "react";
import Image from "next/image";
import { facts, images } from "@/content/site";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

export default function Panorama() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-pano-img]",
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const obj = { v: 0 };
          el.textContent = "0";
          gsap.to(obj, {
            v: target,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onUpdate: () => {
              el.textContent = Math.round(obj.v).toLocaleString("en-US");
            },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="pano-title" className="section-pad bg-ivory">
      <div className="container-x grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-card lg:col-span-7 lg:aspect-auto lg:min-h-[560px]">
          <div data-pano-img className="absolute -inset-y-[10%] inset-x-0">
            <Image
              src={images.valleyMayong}
              alt="Morning mist over the Mayong–Munduk valley seen from the garden"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <div data-reveal>
            <h2 id="pano-title" className="display text-[clamp(2.1rem,4vw,3.4rem)] text-indigo">
              A little paradise
            </h2>
            <p className="tagline mt-3 text-[clamp(1.25rem,2vw,1.6rem)] text-gold-ink">relax in nature & discover North Bali</p>
            <p className="mt-5 max-w-[34rem] text-[1.1rem] text-muted">
              On a hill in Rangdu: the Bali Sea to the north, rice terraces to the east, the Mayong–Munduk valley and volcanic peaks to
              the south.
            </p>
          </div>

          <dl className="mt-auto grid grid-cols-2 gap-3">
            {facts.map((f) => (
              <div key={f.label} data-reveal className="rounded-card border border-line bg-white p-5 md:p-6">
                <dt className="sr-only">{f.label}</dt>
                <dd className="display text-[clamp(1.9rem,3vw,2.75rem)] text-indigo">
                  <span data-count={f.value} className="tabular-nums">{f.value.toLocaleString("en-US")}</span>
                  <span className="text-[0.6em] tracking-normal text-gold-ink normal-case">{f.suffix}</span>
                </dd>
                <dd aria-hidden className="mt-2 text-[0.98rem] leading-snug text-muted">
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { offers } from "@/content/site";
import { useEnquiry } from "@/components/EnquiryContext";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollButtons from "@/components/ui/ScrollButtons";

export default function Offers() {
  const { enquire } = useEnquiry();
  const track = useRef<HTMLUListElement>(null);

  return (
    <section id="offers" aria-labelledby="offers-title" className="section-pad overflow-hidden bg-indigo-deep">
      <div className="container-x">
        <SectionHeading
          id="offers-title"
          tone="dark"
          title="Retreat packages"
          tagline="tailored to what you love"
          aside="Each package is built around you — choose one and we reply with a proposal within 24 hours."
        />
      </div>

      {/* Desktop: two feature cards, then three. Below lg: a swipeable row. */}
      <ul
        ref={track}
        className="container-x no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible"
      >
        {offers.map((o, i) => (
          <li key={o.name} data-reveal className={`w-[min(80vw,360px)] shrink-0 snap-start lg:w-auto ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
            <button
              type="button"
              onClick={() => enquire(`${o.name} package`)}
              className={`group relative isolate block h-[440px] w-full cursor-pointer overflow-hidden rounded-card bg-indigo-night text-left ${
                i < 2 ? "lg:h-[400px]" : "lg:h-[360px]"
              }`}
            >
              <Image
                src={o.image}
                alt=""
                fill
                placeholder="blur"
                sizes={i < 2 ? "(min-width: 1024px) 50vw, 80vw" : "(min-width: 1024px) 33vw, 80vw"}
                className="-z-10 object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.05]"
              />
              <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[65%] bg-gradient-to-t from-indigo-night via-indigo-night/55 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex flex-col p-6">
                <span className="display text-[clamp(1.6rem,2.2vw,2rem)] text-white">{o.name}</span>
                <span className="mt-1.5 text-[1.05rem] text-white/85">{o.line}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.95rem] font-bold tracking-wider text-gold uppercase">
                  Enquire about this package
                  <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <ScrollButtons track={track} label="package" className="container-x mt-6 justify-end lg:hidden" />
    </section>
  );
}

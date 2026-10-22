"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { activities } from "@/content/site";
import { useEnquiry } from "@/components/EnquiryContext";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function Activities() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { enquire } = useEnquiry();
  const group = activities[index];

  const onKey = (e: React.KeyboardEvent) => {
    const last = activities.length - 1;
    const next =
      e.key === "ArrowRight" ? (index + 1) % activities.length
      : e.key === "ArrowLeft" ? (index + last) % activities.length
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="activities" aria-labelledby="activities-title" className="section-pad bg-ivory">
      <div className="container-x">
        <SectionHeading
          id="activities-title"
          title="North Bali, your way"
          tagline="sea, waterfalls, temples & villages"
          aside="Our team books every outing and takes you there. Order a few days ahead."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <div data-reveal className="relative isolate aspect-[4/3] overflow-hidden rounded-card bg-indigo-night lg:col-span-7 lg:aspect-auto lg:min-h-[540px]">
            {/* All five photos stay mounted so switching tabs is a pure opacity cross-fade. */}
            {activities.map((a, i) => (
              <Image
                key={a.id}
                src={a.image}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className={`-z-10 object-cover transition-[opacity,transform] duration-700 ease-out-expo ${
                  i === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                }`}
              />
            ))}
            <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-indigo-night/80 to-transparent" />
            <p
              key={group.id}
              aria-hidden
              className="display absolute bottom-6 left-6 animate-[rise_0.5s_var(--ease-out-expo)] text-[clamp(2.4rem,5vw,4.5rem)] text-white md:bottom-8 md:left-8"
            >
              {group.label}
            </p>
          </div>

          <div data-reveal className="flex flex-col rounded-card border border-line bg-white p-5 md:p-7 lg:col-span-5">
            <div role="tablist" aria-label="Activity types" onKeyDown={onKey} className="flex flex-wrap gap-1.5">
              {activities.map((a, i) => {
                const selected = i === index;
                return (
                  <button
                    key={a.id}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    role="tab"
                    id={`tab-${a.id}`}
                    aria-selected={selected}
                    aria-controls="activity-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setIndex(i)}
                    className={`min-h-11 cursor-pointer rounded-full px-4 text-[0.95rem] font-bold tracking-wide uppercase transition-colors duration-300 ${
                      selected ? "bg-indigo text-white" : "text-indigo/70 hover:bg-indigo/5 hover:text-indigo"
                    }`}
                  >
                    {a.label}
                  </button>
                );
              })}
            </div>

            <div id="activity-panel" role="tabpanel" aria-labelledby={`tab-${group.id}`} className="mt-5 flex-1">
              <ul key={group.id} className="divide-y divide-line">
                {group.items.map((item, i) => (
                  <li
                    key={item.name}
                    style={{ animationDelay: `${i * 40}ms` }}
                    className="flex animate-[rise_0.45s_var(--ease-out-expo)_both] items-baseline justify-between gap-4 py-3.5"
                  >
                    <span className="text-[1.1rem] text-ink">{item.name}</span>
                    {item.meta && <span className="tagline shrink-0 text-gold-ink">{item.meta}</span>}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
              <p className="text-muted">Drivers and local guides arranged by us.</p>
              <Button variant="indigo" onClick={() => enquire(`Activities — ${group.label}`)}>
                Plan my days
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

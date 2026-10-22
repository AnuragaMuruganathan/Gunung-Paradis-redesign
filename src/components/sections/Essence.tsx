import Image from "next/image";
import { pillars } from "@/content/site";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Essence() {
  return (
    <section id="essence" aria-labelledby="essence-title" className="section-pad bg-ivory">
      <div className="container-x">
        <SectionHeading
          id="essence-title"
          title="Holiday · Health · Happiness"
          tagline="an energising holiday retreat"
          aside={
            <>
              <p>Built as our own home in 2005 and shared with guests since 2007 — a place to slow down, eat well and feel good again.</p>
              <p className="tagline mt-3 text-[1.3rem] text-indigo">— Karien & Jack, owners</p>
            </>
          }
        />

        <ul className="grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <li
              key={p.title}
              data-reveal
              className="group relative isolate h-[280px] overflow-hidden rounded-card bg-indigo-night md:h-[460px] lg:h-[min(68vh,560px)]"
            >
              <Image
                src={p.image}
                alt={p.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 33vw, 100vw"
                className="-z-10 object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-indigo-night/90 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <h3 className="display text-[clamp(2rem,3vw,2.8rem)] text-white">{p.title}</h3>
                <p className="mt-2 max-w-[28ch] text-[1.08rem] text-white/90">{p.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

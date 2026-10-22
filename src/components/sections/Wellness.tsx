import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles, diets, images, mealPlans, treatments } from "@/content/site";
import SectionHeading from "@/components/ui/SectionHeading";
import EnquireLink from "@/components/ui/EnquireLink";

function StoryLink({ slug, light = false }: { slug: string; light?: boolean }) {
  const article = articles.find((a) => a.slug === slug);
  if (!article) return null;
  return (
    <Link
      href={`/journal/${slug}`}
      className={`group inline-flex min-h-11 items-center gap-1.5 font-bold tracking-wider uppercase ${light ? "text-white" : "text-indigo"}`}
    >
      Read the story
      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export default function Wellness() {
  return (
    <section id="wellness" aria-labelledby="wellness-title" className="section-pad bg-stone">
      <div className="container-x">
        <SectionHeading
          id="wellness-title"
          size="lg"
          title="Nourish & restore"
          tagline="healthy food, spring water, Balinese care"
          aside="Share your diet before arrival — vegetarian, vegan, coeliac or allergies — and the kitchen plans around you."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <article data-reveal className="relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden rounded-card bg-indigo-night p-6 md:p-8 lg:col-span-7 lg:min-h-[480px]">
            <Image
              src={images.rijsttafel}
              alt="Balinese rijsttafel served by candlelight"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="-z-10 object-cover"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[80%] bg-gradient-to-t from-indigo-night via-indigo-night/80 to-transparent" />
            <h3 className="display text-[clamp(2rem,3.4vw,3rem)] text-white">Healthy Balinese kitchen</h3>
            <p className="mt-2 max-w-[42ch] text-[1.08rem] text-white/90">Fresh, mostly organic produce — no MSG, cooked in coconut oil.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {diets.map((d) => (
                <li key={d} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[0.92rem] text-white backdrop-blur-md">
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <StoryLink slug="healthy-balinese-food" light />
            </div>
          </article>

          <article data-reveal className="flex flex-col rounded-card bg-indigo p-6 text-white md:p-8 lg:col-span-5">
            <h3 className="display text-[1.9rem]">Meal plans</h3>
            <p className="mt-1 text-white/75">Upgrades are arranged on arrival.</p>
            <ul className="mt-5 divide-y divide-white/15 border-y border-white/15">
              {mealPlans.map((m) => (
                <li key={m.name} className="flex items-baseline justify-between gap-3 py-3.5 text-[1.08rem]">
                  <span className="font-bold">{m.name}</span>
                  <span className="tagline text-right text-gold">{m.note}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center gap-4 pt-6">
              <p className="display shrink-0 text-[2.6rem] text-sky">
                135<span className="text-[0.55em] tracking-normal normal-case"> m</span>
              </p>
              <p className="leading-snug text-white/85">Our own deep spring well — drunk unfiltered, lab-tested every year.</p>
            </div>
          </article>

          <article data-reveal className="flex flex-col rounded-card border border-line bg-white p-6 md:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="display text-[1.9rem] text-indigo">Treatments</h3>
              <p className="tagline whitespace-nowrap text-gold-ink">book 24 h ahead</p>
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3">
              {treatments.map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-[1.05rem] text-ink">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line pt-5 max-lg:mt-6">
              <p className="text-muted">Yoga, massage and healing — at the villa</p>
              <div className="flex flex-wrap gap-x-6">
                <StoryLink slug="ultimate-relaxing" />
                <EnquireLink topic="Treatments" />
              </div>
            </div>
          </article>

          <article data-reveal className="relative isolate hidden min-h-[340px] flex-col sm:flex justify-end overflow-hidden rounded-card bg-indigo-night p-6 md:p-8 lg:col-span-5">
            <Image
              src={images.bathRelief}
              alt="Carved stone relief above a sunken bath"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="-z-10 object-cover"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-indigo-night/90 to-transparent" />
            <h3 className="display text-[1.9rem] text-white">Carved stone baths</h3>
            <p className="mt-1 text-white/90">Balinese stone carving in a villa bathroom</p>
          </article>
        </div>
      </div>
    </section>
  );
}

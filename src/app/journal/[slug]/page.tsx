import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import logoColor from "@img/logo-color-wordmark.png";
import { articles, bookingUrl } from "@/content/site";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  return article ? { title: `${article.title} — Gunung Paradis`, description: article.excerpt } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const other = articles.find((a) => a.slug !== slug);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-ivory/85 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center gap-4">
          <Link href="/" aria-label="Gunung Paradis home" className="relative block h-10 w-[140px]">
            <Image src={logoColor} alt="Gunung Paradis" fill sizes="140px" className="object-contain object-left" />
          </Link>
          <Link href="/#wellness" className="ml-auto inline-flex min-h-11 items-center gap-2 font-bold tracking-wider text-indigo uppercase hover:text-indigo-deep">
            <ArrowLeft aria-hidden className="size-4" /> Back
          </Link>
        </div>
      </header>

      <main>
        <section className="relative isolate flex h-[62svh] min-h-[420px] items-end overflow-hidden bg-indigo-night">
          <Image src={article.image} alt="" fill priority placeholder="blur" sizes="100vw" className="-z-10 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-indigo-night/90 via-indigo-night/30 to-transparent" />
          <div className="container-x pb-10">
            <h1 className="display max-w-[18ch] text-[clamp(2.6rem,6.5vw,6rem)] text-white">{article.title}</h1>
            <p className="tagline mt-3 text-[1.35rem] text-gold">
              {new Date(article.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
        </section>

        <section className="section-pad bg-ivory">
          <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 text-[1.2rem] leading-relaxed text-ink lg:col-span-7">
              <p className="tagline text-[1.6rem] text-indigo">{article.excerpt}</p>
              {article.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="flex flex-wrap gap-3 pt-3">
                <Button href={bookingUrl()} external>
                  Book your stay
                </Button>
                <Button href="/#contact" variant="outline-dark" icon={false}>
                  Ask a question
                </Button>
              </div>
            </div>
            <aside className="rounded-card bg-indigo p-7 text-white lg:col-span-5">
              <p className="display text-[1.9rem]">At a glance</p>
              <ul className="mt-4 divide-y divide-white/15">
                {article.points.map((pt) => (
                  <li key={pt} className="flex gap-3 py-3">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-gold" />
                    {pt}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {other && (
          <Link href={`/journal/${other.slug}`} className="group relative isolate block overflow-hidden bg-indigo-night">
            <Image src={other.image} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-45 transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105" />
            <div className="container-x py-16 md:py-20">
              <p className="display text-[clamp(2rem,4.5vw,4rem)] text-white">{other.title}</p>
              <p className="tagline mt-2 text-[1.3rem] text-gold">read the next story →</p>
            </div>
          </Link>
        )}
      </main>
      <Footer base="/" />
    </>
  );
}

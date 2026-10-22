type Props = {
  title: React.ReactNode;
  tagline?: string;
  aside?: React.ReactNode;
  tone?: "light" | "dark";
  // "lg" is kept for the anchor sections; the rest step down so the page has a hierarchy.
  size?: "lg" | "md";
  id?: string;
};

const sizes = {
  lg: "text-[clamp(2.5rem,6vw,5.5rem)]",
  md: "text-[clamp(2.1rem,4vw,3.4rem)]",
};

export default function SectionHeading({ title, tagline, aside, tone = "light", size = "md", id }: Props) {
  const dark = tone === "dark";
  return (
    <div className="mb-10 grid items-end gap-5 md:mb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] md:gap-10">
      <div data-reveal>
        <h2 id={id} className={`display ${sizes[size]} ${dark ? "text-white" : "text-indigo"}`}>
          {title}
        </h2>
        {tagline && (
          <p className={`tagline mt-3 text-[clamp(1.2rem,2vw,1.6rem)] ${dark ? "text-gold" : "text-gold-ink"}`}>
            {tagline}
          </p>
        )}
      </div>
      {aside && (
        <div data-reveal className={`text-[1.1rem] leading-relaxed md:pb-1 ${dark ? "text-white/75" : "text-muted"}`}>
          {aside}
        </div>
      )}
    </div>
  );
}

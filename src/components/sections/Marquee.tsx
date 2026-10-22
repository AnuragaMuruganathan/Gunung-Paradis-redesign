import Image from "next/image";
import mark from "@img/mark.png";

const places = ["Munduk", "Lovina", "Bali Sea", "Mount Batukaru", "Rice terraces", "Bale bengong", "Rangdu"];

export default function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {places.map((p) => (
        <span key={p} className="flex items-center">
          <span className="display px-6 text-[clamp(2.2rem,5vw,4.5rem)] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.8)]">
            {p}
          </span>
          <Image src={mark} alt="" sizes="40px" className="size-[clamp(1.5rem,3vw,2.5rem)] opacity-90" />
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden className="hidden overflow-hidden bg-indigo-deep pt-[clamp(2.5rem,5vw,4rem)] md:block">
      <div className="flex w-max animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  );
}

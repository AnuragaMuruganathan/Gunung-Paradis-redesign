import Image from "next/image";
import logoLight from "@img/logo-light.png";
import { bookingUrl, contact, nav } from "@/content/site";
import FacebookIcon from "@/components/ui/FacebookIcon";
import Year from "@/components/ui/Year";

const link = "inline-flex min-h-9 items-center transition-colors";

export default function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="bg-indigo-night text-white/75">
      <div className="container-x grid gap-6 py-8 text-[0.95rem] md:grid-cols-[1fr_1.5fr_1fr] md:items-center md:gap-8 md:py-5">
        <div>
          <Image src={logoLight} alt="Gunung Paradis — energising holiday retreat" sizes="200px" className="h-auto w-[180px]" />
          <p className="mt-2 max-w-[36ch] leading-snug">Authentic Bali mountain retreat between Munduk and Lovina, since 2007.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 xl:grid-cols-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={`${base}${n.href}`} className={`${link} font-bold tracking-wider uppercase hover:text-gold`}>
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href={bookingUrl()} target="_blank" rel="noopener noreferrer" className={`${link} font-bold tracking-wider text-gold uppercase hover:text-white`}>
                Book online
              </a>
            </li>
          </ul>
        </nav>

        <address className="flex flex-col items-start not-italic">
          <a href={contact.phoneHref} className={`${link} hover:text-white`}>
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className={`${link} hover:text-white`}>
            {contact.email}
          </a>
          <a href={contact.maps} target="_blank" rel="noopener noreferrer" className={`${link} leading-snug hover:text-white`}>
            {contact.address}
          </a>
        </address>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-[0.875rem]">
          <p>
            © <Year initial={new Date().getFullYear()} /> Gunung Paradis Retreat
          </p>
          <div className="flex items-center gap-5">
            <a href={contact.policies} target="_blank" rel="noopener noreferrer" className={`${link} hover:text-white`}>
              Hotel policies
            </a>
            <a
              href={contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gunung Paradis on Facebook"
              className="grid size-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-gold hover:text-indigo-night"
            >
              <FacebookIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import logoLight from "@img/logo-light-wordmark.png";
import logoColor from "@img/logo-color-wordmark.png";
import { bookingUrl, contact, nav } from "@/content/site";
import { lockScroll, scrollToId } from "@/lib/scroll";
import { trapTab } from "@/lib/focus";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef<HTMLElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav.map((n) => document.querySelector(n.href)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    lockScroll(open);
    // The open menu is modal: the page behind it leaves the tab order.
    const behind = document.querySelectorAll<HTMLElement>("main, footer, [data-skip-link]");
    behind.forEach((el) => (el.inert = open));
    if (open) firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (open) trapTab(e, header.current);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(href.slice(1)), 10);
  };

  const solid = scrolled && !open;

  return (
    <header
      ref={header}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        solid ? "bg-ivory/95 shadow-[0_1px_0_rgba(46,30,139,0.08)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className={`container-x flex items-center gap-6 transition-[height] duration-500 ${solid ? "h-16" : "h-20"}`}>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go("#top");
          }}
          aria-label="Gunung Paradis — back to top"
          className="relative block h-9 w-[172px] shrink-0 md:h-10 md:w-[194px]"
        >
          <Image
            src={logoLight}
            alt="Gunung Paradis"
            priority
            sizes="200px"
            className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 ${solid ? "opacity-0" : "opacity-100"}`}
          />
          <Image
            src={logoColor}
            alt=""
            aria-hidden
            sizes="200px"
            className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 ${solid ? "opacity-100" : "opacity-0"}`}
          />
        </a>

        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const current = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.href);
                    }}
                    aria-current={current ? "true" : undefined}
                    className={`relative inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.95rem] font-bold tracking-wider uppercase transition-colors duration-300 ${
                      solid ? "text-indigo/75 hover:text-indigo" : "text-white/90 hover:text-white"
                    } ${current ? (solid ? "!text-indigo" : "!text-white") : ""}`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-gold transition-[opacity,transform] duration-300 ${
                        current ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <a
            href={bookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center rounded-full bg-gold px-5 text-[0.9rem] font-bold tracking-wider text-indigo-night uppercase transition-colors duration-300 hover:bg-[#d0bf1c] sm:inline-flex"
          >
            Book now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid size-11 cursor-pointer place-items-center rounded-full transition-colors lg:hidden ${
              solid ? "text-indigo hover:bg-indigo/10" : "text-white hover:bg-white/15"
            }`}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Closed, the menu is clipped away visually and `inert` removes it from focus and the accessibility tree. */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-lenis-prevent
        inert={!open}
        className={`fixed inset-0 -z-10 flex flex-col overscroll-contain bg-indigo-deep pt-24 pb-8 transition-[clip-path] duration-500 ease-out-expo lg:hidden ${
          open ? "[clip-path:inset(0_0_0%_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul className="container-x flex flex-col">
          {nav.map((item, i) => (
            <li
              key={item.href}
              style={{ transitionDelay: open ? `${120 + i * 40}ms` : "0ms" }}
              className={`border-b border-white/10 transition-[opacity,transform] duration-500 ease-out-expo ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              <a
                ref={i === 0 ? firstLink : undefined}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.href);
                }}
                className="display block py-3.5 text-[2.1rem] text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="container-x mt-auto flex flex-col gap-3">
          <a
            href={bookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-13 items-center justify-center rounded-full bg-gold font-bold tracking-wider text-indigo-night uppercase"
          >
            Book now
          </a>
          <a
            href={contact.phoneHref}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 text-white"
          >
            <Phone className="size-4" aria-hidden /> {contact.phone}
          </a>
        </div>
      </div>
    </header>
  );
}

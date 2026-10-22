"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import FacebookIcon from "@/components/ui/FacebookIcon";
import { bookingUrl, contact } from "@/content/site";
import { useEnquiry } from "@/components/EnquiryContext";
import Button from "@/components/ui/Button";

const channels = [
  { icon: Phone, label: contact.phone, href: contact.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", href: `https://wa.me/${contact.whatsapp}`, external: true },
  { icon: Mail, label: contact.email, href: `mailto:${contact.email}` },
  { icon: Send, label: "Messenger", href: contact.messenger, external: true },
  { icon: MapPin, label: contact.address, href: contact.maps, external: true },
];

const field =
  "mt-1 block min-h-11 w-full rounded-control border border-line bg-white px-4 text-[1rem] text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-muted focus:border-indigo focus:ring-2 focus:ring-sky/50 focus:outline-none aria-[invalid=true]:border-red-700";
const label = "text-[0.85rem] font-bold tracking-wide text-indigo uppercase";

export default function Contact() {
  const { topic, setTopic } = useEnquiry();
  const [today, setToday] = useState<string>();
  const [arrival, setArrival] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [status, setStatus] = useState("");
  const emailInput = useRef<HTMLInputElement>(null);

  // Local date, set after hydration so the static HTML never disagrees with the browser.
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA")), []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");

    if (via === "email" && !get("email")) {
      setEmailError(true);
      emailInput.current?.focus();
      return;
    }
    setEmailError(false);

    const lines = [
      `Hello Gunung Paradis, I'm ${get("name")}.`,
      get("topic") && `Interested in: ${get("topic")}`,
      (get("arrival") || get("departure")) && `Dates: ${get("arrival") || "?"} → ${get("departure") || "?"}`,
      get("guests") && `Guests: ${get("guests")}`,
      get("message"),
      get("email") && `Email: ${get("email")}`,
    ].filter(Boolean);
    const text = lines.join("\n");

    if (via === "email") {
      const subject = `Enquiry${get("topic") ? ` — ${get("topic")}` : ""}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      setStatus(`Opening your email app… If nothing opens, write to ${contact.email}.`);
    } else {
      window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setStatus(`Opening WhatsApp in a new tab… If nothing opens, message us on ${contact.phone}.`);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-indigo-night py-[clamp(2rem,3vw,2.25rem)]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(89,195,234,0.16),transparent_55%)]" />

      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div data-reveal className="flex flex-col lg:col-span-5">
            <h2 id="contact-title" className="display text-[clamp(2.2rem,3vw,2.75rem)] text-white">
              Your paradise awaits
            </h2>
            <p className="tagline mt-1.5 text-[clamp(1.15rem,1.6vw,1.4rem)] text-gold">we reply within 24 hours</p>

            <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {channels.map(({ icon: Icon, label: text, href, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex min-h-11 items-center gap-3.5 py-1 text-[1rem] text-white/90 transition-colors hover:text-white"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 text-gold transition-colors group-hover:bg-gold group-hover:text-indigo-night">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    {text}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3 lg:mt-auto lg:pt-4">
              <Button href={bookingUrl()} external>
                Book online
              </Button>
              <Button href={contact.facebook} external variant="outline-light" icon={false}>
                <span className="inline-flex items-center gap-2">
                  <FacebookIcon className="size-4" /> Facebook
                </span>
              </Button>
            </div>
          </div>

          <form data-reveal onSubmit={onSubmit} className="rounded-card bg-ivory p-5 shadow-[0_30px_80px_rgba(0,0,0,0.3)] md:p-6 lg:col-span-7" aria-labelledby="enquiry-title">
            <h3 id="enquiry-title" className="display text-[clamp(1.5rem,2.2vw,1.9rem)] text-indigo">
              Plan your stay
            </h3>
            <div className="mt-3 grid grid-cols-6 gap-x-3 gap-y-3">
              <div className="col-span-6 sm:col-span-3 xl:col-span-2">
                <label htmlFor="enquiry-name" className={label}>
                  Name
                </label>
                <input id="enquiry-name" name="name" required autoComplete="name" placeholder="Your name…" className={field} />
              </div>
              <div className="col-span-6 sm:col-span-3 xl:col-span-2">
                <label htmlFor="enquiry-email" className={label}>
                  Email <span className="font-normal normal-case tracking-normal text-muted">(needed for email)</span>
                </label>
                <input
                  ref={emailInput}
                  id="enquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="you@example.com"
                  aria-invalid={emailError}
                  aria-describedby={emailError ? "enquiry-email-error" : undefined}
                  onChange={() => emailError && setEmailError(false)}
                  className={field}
                />
                {emailError && (
                  <p id="enquiry-email-error" className="mt-1.5 text-[0.95rem] text-red-700">
                    Add your email so we can reply, or send via WhatsApp instead.
                  </p>
                )}
              </div>
              <div className="col-span-3 sm:col-span-2 xl:order-1">
                <label htmlFor="enquiry-arrival" className={label}>
                  Arrival
                </label>
                <input id="enquiry-arrival" name="arrival" type="date" min={today} value={arrival} onChange={(e) => setArrival(e.target.value)} className={field} />
              </div>
              <div className="col-span-3 sm:col-span-2 xl:order-1">
                <label htmlFor="enquiry-departure" className={label}>
                  Departure
                </label>
                <input id="enquiry-departure" name="departure" type="date" min={arrival || today} className={field} />
              </div>
              <div className="col-span-6 sm:col-span-2">
                <label htmlFor="enquiry-guests" className={label}>
                  Guests
                </label>
                <select id="enquiry-guests" name="guests" defaultValue="2" className={field}>
                  {Array.from({ length: 20 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i === 0 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-6 xl:order-1 xl:col-span-2">
                <label htmlFor="enquiry-topic" className={label}>
                  Interested in
                </label>
                <input
                  id="enquiry-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Villa, package, activity…"
                  className={field}
                />
              </div>
              <div className="order-2 col-span-6">
                <label htmlFor="enquiry-message" className={label}>
                  Message
                </label>
                <textarea id="enquiry-message" name="message" rows={2} placeholder="Anything we should know…" className={`${field} py-2.5`} />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                value="whatsapp"
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-indigo px-6 font-bold tracking-wide text-white uppercase transition-colors hover:bg-indigo-deep"
              >
                <MessageCircle aria-hidden className="size-4" /> Send via WhatsApp
              </button>
              <button
                type="submit"
                value="email"
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-indigo/30 px-6 font-bold tracking-wide text-indigo uppercase transition-colors hover:bg-indigo hover:text-white"
              >
                <Mail aria-hidden className="size-4" /> Send via email
              </button>
            </div>
            <p aria-live="polite" className="mt-2 text-[0.98rem] text-indigo empty:mt-0">
              {status}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

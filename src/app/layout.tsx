import type { Metadata, Viewport } from "next";
import { Carlito } from "next/font/google";
import { contact } from "@/content/site";
import "./globals.css";

const carlito = Carlito({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-carlito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gunungparadis.com"),
  title: "Gunung Paradis — Authentic Bali Mountain Retreat between Munduk and Lovina",
  description:
    "A serene, authentic Bali mountain retreat between Munduk and Lovina, with lush gardens, a large swimming pool, healthy food and North Bali adventures.",
  // Favicon and share image come from app/icon.png and app/opengraph-image.jpg.
  openGraph: {
    title: "Gunung Paradis Retreat",
    description: "Authentic Bali mountain retreat between Munduk and Lovina.",
    url: "https://gunungparadis.com",
    siteName: "Gunung Paradis Retreat",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1b1257",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Gunung Paradis Retreat",
  description: "Authentic Bali mountain retreat between Munduk and Lovina.",
  telephone: contact.phone,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl Serma Nyoman Mangku, Ds Rangdu",
    addressRegion: "North Bali",
    addressCountry: "ID",
  },
  geo: { "@type": "GeoCoordinates", latitude: -8.2383948, longitude: 114.9549106 },
  url: "https://gunungparadis.com",
};

// Opt in to entrance animations before first paint so revealed content never flashes.
const motionScript = `try{if(matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.classList.add('motion')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={carlito.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

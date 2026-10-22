import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { EnquiryProvider } from "@/components/EnquiryContext";
import Hero from "@/components/sections/Hero";
import Panorama from "@/components/sections/Panorama";
import Marquee from "@/components/sections/Marquee";
import Stays from "@/components/sections/Stays";
import Essence from "@/components/sections/Essence";
import Wellness from "@/components/sections/Wellness";
import Activities from "@/components/sections/Activities";
import Offers from "@/components/sections/Offers";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <EnquiryProvider>
      <SmoothScroll />
      <a
        href="#main"
        data-skip-link
        className="fixed top-3 left-3 z-[70] -translate-y-24 rounded-full bg-gold px-5 py-3 font-bold text-indigo-night uppercase transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Panorama />
        <Marquee />
        <Stays />
        <Essence />
        <Wellness />
        <Activities />
        <Offers />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </EnquiryProvider>
  );
}

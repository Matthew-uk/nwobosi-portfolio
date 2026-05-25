import Navbar from "@/components/nav/Navbar";
import Hero from "@/components/hero/Hero";
import TechMarquee from "@/components/sections/TechMarquee";
import Work from "@/components/sections/Work";
import Stack from "@/components/sections/Stack";
import About from "@/components/sections/About";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <TechMarquee />
        <Work />
        <Stack />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

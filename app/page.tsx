import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { Features } from "@/components/sections/Features";
import { Stats } from "@/components/sections/Stats";
import { StoreTypes } from "@/components/sections/StoreTypes";
import { Testimonials } from "@/components/sections/Testimonials";
import { Onboarding } from "@/components/sections/Onboarding";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <Features />
        <Stats />
        <StoreTypes />
        <Testimonials />
        <Onboarding />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}

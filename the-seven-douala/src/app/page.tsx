import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ExperiencePillars } from "@/components/ExperiencePillars";
import { TheSevenExperienceClient } from "@/components/TheSevenExperienceClient";
import { PrivateEventsSection } from "@/components/PrivateEventsSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0A0E] text-[#FAF8F5]">
      <Navbar />
      <main>
        <Hero />
        <ExperiencePillars />
        <TheSevenExperienceClient />
        <PrivateEventsSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

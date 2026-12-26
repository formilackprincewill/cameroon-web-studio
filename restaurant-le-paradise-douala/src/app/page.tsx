import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ParadiseExperienceClient } from "@/components/ParadiseExperienceClient";
import { ReservationLookup } from "@/components/ReservationLookup";
import { PrivateDiningInquiry } from "@/components/PrivateDiningInquiry";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1F1D]">
      <Navbar />
      <main>
        <Hero />
        <ExperienceSection />
        <ParadiseExperienceClient />
        <ReservationLookup />
        <PrivateDiningInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
